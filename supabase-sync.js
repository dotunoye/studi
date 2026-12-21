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
  let debounceId = null;
  let syncing = false;
  let deferredPayload = null;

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

  function hasLocalData() {
    try { return Boolean(localStorage.getItem("study300l_v2")); } catch { return false; }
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

  function isEditing() {
    const focused = document.activeElement;
    return Boolean(document.getElementById("blockModal")?.classList.contains("open")) ||
      Boolean(focused && focused.matches("input, textarea, select"));
  }

  function applyRemote(payload) {
    if (isEditing()) {
      deferredPayload = payload;
      return;
    }
    getAppBridge().applyPayload(payload);
  }

  function flushDeferred() {
    if (deferredPayload && !isEditing()) {
      const payload = deferredPayload;
      deferredPayload = null;
      applyRemote(payload);
    }
  }

  document.addEventListener("focusout", () => setTimeout(flushDeferred, 0));
  new MutationObserver(flushDeferred).observe(document.getElementById("blockModal"), { attributes: true, attributeFilter: ["class"] });

  async function push(payload = localPayload()) {
    if (!client || !user) return;
    const { error } = await client.from("study_state").upsert({
      user_id: user.id,
      payload,
      updated_at: payload.updatedAt
    }, { onConflict: "user_id" });
    if (error) throw error;
    const stamp = new Date().toISOString();
    localStorage.setItem(LAST_SYNC_KEY, stamp);
    setStatus("Synced", `Last synced ${new Date(stamp).toLocaleString()}`);
  }

  async function syncNow() {
    if (!client || !user || syncing) return;
    syncing = true;
    setStatus("Syncing", "Checking cloud progress…");
    showError();
    try {
      const { data: remote, error } = await client.from("study_state")
        .select("payload, updated_at")
        .eq("user_id", user.id)
        .maybeSingle();
      if (error) throw error;

      const local = localPayload();
      const localTime = Date.parse(local.updatedAt || 0) || 0;
      const remotePayload = remote?.payload;
      const remoteTime = Date.parse(remotePayload?.updatedAt || remote?.updated_at || 0) || 0;

      if (!remote) {
        if (hasLocalData()) await push(local);
        else setStatus("Synced", "No cloud progress exists yet.");
        return;
      }

      const hasSyncedBefore = Boolean(localStorage.getItem(LAST_SYNC_KEY));
      if (!hasSyncedBefore && hasLocalData() && JSON.stringify(local) !== JSON.stringify(remotePayload)) {
        const useRemote = window.confirm("This device has local study progress and Supabase has different progress. Choose OK to use the cloud copy on this device, or Cancel to keep this device's copy and upload it.");
        if (useRemote) {
          applyRemote(remotePayload);
          localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
          setStatus("Synced", "Cloud progress applied to this device.");
        } else {
          await push(local);
        }
        return;
      }

      if (remoteTime > localTime) {
        applyRemote(remotePayload);
        localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
        setStatus("Synced", "Updated from cloud just now.");
      } else if (localTime > remoteTime) {
        await push(local);
      } else {
        localStorage.setItem(LAST_SYNC_KEY, new Date().toISOString());
        setStatus("Synced", `Last synced ${new Date().toLocaleString()}`);
      }
    } catch (error) {
      if (!navigator.onLine) setStatus("Offline", "Your progress is saved on this device and will sync when online.");
      else setStatus("Error", "Cloud sync failed.");
      showError(error?.message || "Could not sync with Supabase.");
    } finally {
      syncing = false;
    }
  }

  function schedulePush() {
    if (!user || !client) return;
    setStatus("Pending", "Local changes will sync shortly.");
    clearTimeout(debounceId);
    debounceId = setTimeout(async () => {
      try {
        setStatus("Syncing", "Uploading local changes…");
        await push();
      } catch (error) {
        if (!navigator.onLine) setStatus("Offline", "Your progress is saved on this device and will sync when online.");
        else setStatus("Error", "Cloud sync failed.");
        showError(error?.message || "Could not sync with Supabase.");
      }
    }, 1500);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!client) return;
    showError();
    setStatus("Syncing", "Signing in…");
    const { error } = await client.auth.signInWithPassword({
      email: emailInput.value.trim(),
      password: passwordInput.value
    });
    if (error) {
      setStatus("Error", "Sign in failed.");
      showError(error.message);
    }
  });

  signOutBtn.addEventListener("click", async () => {
    const { error } = await client.auth.signOut();
    if (error) {
      setStatus("Error", "Sign out failed.");
      showError(error.message);
    }
  });
  syncNowBtn.addEventListener("click", syncNow);
  window.addEventListener("studyapp:save", schedulePush);
  document.addEventListener("visibilitychange", () => { if (!document.hidden && user) syncNow(); });
  window.addEventListener("online", () => { if (user) syncNow(); });

  renderAuth();
  if (!configured() || !window.supabase?.createClient) {
    setStatus("Local only", configured() ? "Supabase library did not load. Local progress is still available." : "Add your Supabase project URL and publishable key in supabase-sync.js to enable cloud sync.");
    return;
  }

  client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  client.auth.onAuthStateChange((event, session) => {
    user = session?.user || null;
    renderAuth();
    showError();
    if (user) {
      setStatus("Syncing", "Checking saved cloud progress…");
      setTimeout(syncNow, 0);
    } else {
      setStatus("Local only", "Signed out. Progress remains saved on this device.");
    }
  });
  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      setStatus("Error", "Could not restore your sign-in session.");
      showError(error.message);
      return;
    }
    user = data.session?.user || null;
    renderAuth();
    if (user) syncNow();
    else setStatus("Local only", "Sign in to sync progress across devices.");
  }).catch((error) => {
    setStatus("Error", "Could not restore your sign-in session.");
    showError(error?.message || "Supabase session restore failed.");
  });
})();
