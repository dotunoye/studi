(() => {
  "use strict";

  const SUPABASE_URL = "https://mvprfwyjtfzrycpwsbfs.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_iqY_9OZ1FJXGaRR6Hot9Ag_vGgFpp9b";

  const LAST_SYNC_KEY = "study300l_sync_last_synced_at";
  const statusEl = document.getElementById("syncStatus");
  const metaEl = document.getElementById("syncMeta");
  const errorEl = document.getElementById("syncError");
  const form = document.getElementById("syncAuthForm");
  const emailInput = document.getElementById("syncEmail");
  const passwordInput = document.getElementById("syncPassword");
  const signInBtn = document.getElementById("syncSignInBtn");
  const signOutBtn = document.getElementById("syncSignOutBtn");
  const syncNowBtn = document.getElementById("syncNowBtn");

  let client = null;
  let user = null;
  let activeUserId = null;
  let sessionVersion = 0;
  let channel = null;
  let debounceId = null;
  let pollId = null;
  let syncing = false;
  let initialSyncComplete = false;
  let pendingPush = false;
  let syncAgainRequested = false;
  let isApplyingRemote = false;
  let deferredRemote = null;

  function setStatus(label, detail = "") {
    statusEl.textContent = label;
    metaEl.textContent = detail;
  }

  function showError(message = "") {
    errorEl.textContent = message;
    errorEl.hidden = !message;
  }

  function renderAuth() {
    const signedIn = Boolean(user);
    emailInput.disabled = signedIn;
    passwordInput.disabled = signedIn;
    signInBtn.hidden = signedIn;
    signOutBtn.hidden = !signedIn;
    syncNowBtn.hidden = !signedIn;
  }

  function configured() {
    return SUPABASE_URL !== "https://YOUR_PROJECT_REF.supabase.co" &&
      SUPABASE_PUBLISHABLE_KEY !== "YOUR_PUBLISHABLE_KEY";
  }

  function getAppBridge() {
    const bridge = window.studyAppSync;
    if (!bridge || typeof bridge.getPayload !== "function" || typeof bridge.applyPayload !== "function" ||
        typeof bridge.save !== "function" || typeof bridge.render !== "function") {
      throw new Error("Study app sync bridge is unavailable. Reload the page; local progress is still saved on this device.");
    }
    return bridge;
  }

  function localPayload() {
    return getAppBridge().getPayload();
  }

  function localUpdatedAtMs() {
    return Date.parse(localPayload().updatedAt || "") || 0;
  }

  function hasLocalData() {
    try { return Boolean(localStorage.getItem("study300l_v2")); } catch { return false; }
  }

  function isEditing() {
    const focused = document.activeElement;
    return Boolean(document.getElementById("blockModal")?.classList.contains("open")) ||
      Boolean(focused && focused.matches("input, textarea"));
  }

  function applyRemote(payload, remoteTime) {
    if (!payload || typeof payload !== "object") return;
    if (remoteTime <= localUpdatedAtMs()) return;
    if (isEditing()) {
      if (!deferredRemote || remoteTime > deferredRemote.remoteTime) {
        deferredRemote = { payload, remoteTime };
      }
      setStatus("Pending", "A cloud update will apply when editing ends.");
      return;
    }

    isApplyingRemote = true;
    try {
      getAppBridge().applyPayload({ ...payload, updatedAt: new Date(remoteTime).toISOString() });
      localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
      pendingPush = false;
      setStatus("Synced", "Updated from cloud.");
    } finally {
      isApplyingRemote = false;
    }
  }

  function flushDeferredRemote() {
    if (!deferredRemote || isEditing()) return;
    const pending = deferredRemote;
    deferredRemote = null;
    applyRemote(pending.payload, pending.remoteTime);
    if (!isEditing() && pendingPush) schedulePush();
  }

  document.addEventListener("focusout", () => setTimeout(flushDeferredRemote, 0));
  new MutationObserver(flushDeferredRemote).observe(document.getElementById("blockModal"), {
    attributes: true,
    attributeFilter: ["class"]
  });

  async function removeRealtimeChannel() {
    if (!channel || !client) return;
    const oldChannel = channel;
    channel = null;
    try { await client.removeChannel(oldChannel); } catch { /* Polling remains available. */ }
  }

  async function subscribeRealtime(userId) {
    await removeRealtimeChannel();
    if (!client || !userId || user?.id !== userId) return;
    try {
      channel = client
        .channel(`study-state-${userId}`)
        .on("postgres_changes", {
          event: "*",
          schema: "public",
          table: "study_state",
          filter: `user_id=eq.${userId}`
        }, (change) => {
          const row = change.new;
          if (!row || !row.updated_at || !row.payload) return;
          const remoteTime = Date.parse(row.updated_at);
          if (!Number.isFinite(remoteTime) || remoteTime <= localUpdatedAtMs()) return;
          try {
            applyRemote(row.payload, remoteTime);
            if (!isEditing()) setStatus("Synced", "Updated from another device.");
          } catch {
            // Realtime is best effort; focus and visibility pulls remain the fallback.
          }
        })
        .subscribe((state) => {
          // Socket errors are intentionally quiet; the polling fallback handles recovery.
          if (state === "CHANNEL_ERROR" || state === "TIMED_OUT" || state === "CLOSED") {
            // Keep the channel reference for cleanup; polling continues in the background.
          }
        });
    } catch {
      channel = null;
    }
  }

  function startPolling() {
    clearInterval(pollId);
    pollId = setInterval(() => {
      if (document.visibilityState === "visible" && navigator.onLine && user && !syncing) {
        void syncNow({ quiet: true });
      }
    }, 30000);
  }

  async function pushPayload(payload, userId) {
    const { error } = await client.from("study_state").upsert({
      user_id: userId,
      payload,
      updated_at: payload.updatedAt
    }, { onConflict: "user_id" });
    if (error) throw error;
    if (user?.id !== userId) return;
    localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
    pendingPush = localUpdatedAtMs() > (Date.parse(payload.updatedAt || "") || 0);
    setStatus(pendingPush ? "Pending" : "Synced", pendingPush ? "New local changes are waiting to sync." : `Last synced ${new Date().toLocaleString()}`);
  }

  async function syncNow({ quiet = false } = {}) {
    if (!client || !user) return;
    if (!navigator.onLine) {
      if (pendingPush) setStatus("Offline", "Local changes are saved and will sync when online.");
      return;
    }
    if (syncing) {
      syncAgainRequested = true;
      return;
    }

    clearTimeout(debounceId);
    syncing = true;
    const currentUserId = user.id;
    const currentSessionVersion = sessionVersion;
    setStatus("Syncing", quiet ? "Checking for updates…" : "Checking cloud progress…");
    showError();
    let succeeded = false;
    try {
      const { data: remote, error } = await client.from("study_state")
        .select("payload, updated_at")
        .eq("user_id", currentUserId)
        .maybeSingle();
      if (error) throw error;
      if (sessionVersion !== currentSessionVersion || user?.id !== currentUserId) return;

      if (remote?.payload) {
        const remoteTime = Date.parse(remote.updated_at || "") || 0;
        const local = localPayload();
        const localTime = Date.parse(local.updatedAt || "") || 0;
        if (remoteTime > localTime) {
          applyRemote(remote.payload, remoteTime);
        } else if (localTime > remoteTime) {
          pendingPush = true;
          await pushPayload(local, currentUserId);
        }
      } else if (hasLocalData()) {
        pendingPush = true;
        await pushPayload(localPayload(), currentUserId);
      }
      if (sessionVersion !== currentSessionVersion || user?.id !== currentUserId) return;
      succeeded = true;
      if (!pendingPush && !deferredRemote) {
        setStatus("Synced", `Last synced ${new Date().toLocaleString()}`);
      }
    } catch (error) {
      if (!navigator.onLine) setStatus("Offline", "Your progress is saved here and will sync when online.");
      else setStatus("Error", "Cloud sync failed.");
      showError(error?.message || "Could not sync with Supabase.");
    } finally {
      syncing = false;
      if (succeeded && sessionVersion === currentSessionVersion && user?.id === currentUserId) {
        initialSyncComplete = true;
        if (pendingPush) schedulePush();
      }
      if (syncAgainRequested) {
        syncAgainRequested = false;
        setTimeout(() => { void syncNow({ quiet: true }); }, 0);
      }
    }
  }

  function schedulePush() {
    if (isApplyingRemote) return;
    pendingPush = true;
    if (!user || !client) return;
    clearTimeout(debounceId);
    if (!navigator.onLine) {
      setStatus("Offline", "Local changes are saved and will sync when online.");
      return;
    }
    if (!initialSyncComplete || syncing) {
      setStatus("Pending", "Local changes are waiting for the current sync to finish.");
      return;
    }
    setStatus("Pending", "Local changes will sync shortly.");
    debounceId = setTimeout(() => {
      if (!user || !navigator.onLine || !initialSyncComplete) return;
      void syncNow({ quiet: true });
    }, 1500);
  }

  async function handleSession(session) {
    const nextUser = session?.user || null;
    const nextId = nextUser?.id || null;
    if (nextId === activeUserId) {
      user = nextUser;
      renderAuth();
      return;
    }

    user = nextUser;
    activeUserId = nextId;
    sessionVersion += 1;
    initialSyncComplete = false;
    clearTimeout(debounceId);
    renderAuth();
    showError();

    if (!user) {
      clearInterval(pollId);
      pollId = null;
      await removeRealtimeChannel();
      deferredRemote = null;
      pendingPush = false;
      setStatus("Local only", "Signed out. Progress remains saved on this device.");
      return;
    }

    setStatus("Syncing", "Checking saved cloud progress…");
    const currentUserId = user.id;
    await subscribeRealtime(currentUserId);
    if (user?.id !== currentUserId) return;
    startPolling();
    await syncNow({ quiet: true });
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!client) return;
    showError();
    setStatus("Syncing", "Signing in…");
    try {
      const { error } = await client.auth.signInWithPassword({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });
      if (error) throw error;
    } catch (error) {
      setStatus("Error", "Sign in failed.");
      showError(error?.message || "Could not sign in.");
    }
  });

  signOutBtn.addEventListener("click", async () => {
    try {
      const { error } = await client.auth.signOut();
      if (error) throw error;
    } catch (error) {
      setStatus("Error", "Sign out failed.");
      showError(error?.message || "Could not sign out.");
    }
  });

  syncNowBtn.addEventListener("click", () => { void syncNow(); });
  window.addEventListener("studyapp:save", schedulePush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && user) void syncNow({ quiet: true });
  });
  window.addEventListener("focus", () => { if (user) void syncNow({ quiet: true }); });
  window.addEventListener("pageshow", () => { if (user) void syncNow({ quiet: true }); });
  window.addEventListener("online", () => {
    if (user) {
      if (pendingPush) schedulePush();
      void syncNow({ quiet: true });
    }
  });
  window.addEventListener("offline", () => {
    if (user && pendingPush) setStatus("Offline", "Local changes are saved and will sync when online.");
  });

  renderAuth();
  if (!configured() || !window.supabase?.createClient) {
    setStatus("Local only", configured() ? "Supabase library did not load. Local progress is still available." : "Add your Supabase project URL and publishable key in supabase-sync.js to enable cloud sync.");
    return;
  }

  try {
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    client.auth.onAuthStateChange((_event, session) => { void handleSession(session); });
    client.auth.getSession().then(({ data, error }) => {
      if (error) throw error;
      return handleSession(data.session);
    }).catch((error) => {
      setStatus("Error", "Could not restore your sign-in session.");
      showError(error?.message || "Supabase session restore failed.");
    });
  } catch (error) {
    client = null;
    setStatus("Error", "Supabase could not start.");
    showError(error?.message || "Could not initialize Supabase.");
  }
})();
