    (() => {
      "use strict";

      const STORAGE_KEY = "study300l_v2";

      const COURSES = {
        "ELE 301": { code: "ELE 301", type: "ele", title: "Network Topology", examIso: "2027-01-13T14:00:00", examLabel: "Wed, 13th Jan 2027 · 2:00 PM – 5:00 PM", venue: "JAO 1" },
        "MCE 341": { code: "MCE 341", type: "mce", title: "Engineering Mathematics", examIso: "2027-01-20T14:00:00", examLabel: "Wed, 20th Jan 2027 · 2:00 PM – 5:00 PM", venue: "1000 CAP LT" },
        "MCE 321": { code: "MCE 321", type: "mce", title: "Mechanics and Machines", examIso: "2027-01-22T15:00:00", examLabel: "Fri, 22nd Jan 2027 · 3:00 PM – 6:00 PM", venue: "JAO 3" },
        "ELE 303": { code: "ELE 303", type: "ele", title: "Electric Field", examIso: "2027-01-25T14:00:00", examLabel: "Mon, 25th Jan 2027 · 2:00 PM – 5:00 PM", venue: "JAO 2" },
        "ELE 307": { code: "ELE 307", type: "ele", title: "Transistors", examIso: "2027-01-26T09:00:00", examLabel: "Tue, 26th Jan 2027 · 9:00 AM – 12:00 Noon", venue: "ENGR AUD / AUD I" },
        "MCE 325": { code: "MCE 325", type: "mce", title: "Applied Thermodynamics", examIso: "2027-01-28T14:00:00", examLabel: "Thu, 28th Jan 2027 · 2:00 PM – 5:00 PM", venue: "JAO 2" },
        "ELE 305": { code: "ELE 305", type: "ele", title: "Electromechanical Devices & Machines", examIso: "2027-02-02T09:00:00", examLabel: "Tue, 2nd Feb 2027 · 9:00 AM – 12:00 Noon", venue: "TETFUND PHS / BIO LAB" }
      };

      const SPRINT_DAYS = [
        { day: 1, date: "2026-12-21", short: "Mon, Dec 21", full: "Mon, Dec 21, 2026", c1: "ELE 301", c2: "ELE 307" },
        { day: 2, date: "2026-12-22", short: "Tue, Dec 22", full: "Tue, Dec 22, 2026", c1: "MCE 321", c2: "ELE 303" },
        { day: 3, date: "2026-12-23", short: "Wed, Dec 23", full: "Wed, Dec 23, 2026", c1: "MCE 325", c2: "ELE 305" },
        { day: 4, date: "2026-12-24", short: "Thu, Dec 24", full: "Thu, Dec 24, 2026", c1: "ELE 301", c2: "ELE 307" },
        { day: 5, date: "2026-12-25", short: "Fri, Dec 25", full: "Fri, Dec 25, 2026", c1: "MCE 321", c2: "ELE 303" },
        { day: 6, date: "2026-12-26", short: "Sat, Dec 26", full: "Sat, Dec 26, 2026", c1: "MCE 325", c2: "MCE 341" },
        { day: 7, date: "2026-12-27", short: "Sun, Dec 27", full: "Sun, Dec 27, 2026", c1: "ELE 301", c2: "ELE 307" },
        { day: 8, date: "2026-12-28", short: "Mon, Dec 28", full: "Mon, Dec 28, 2026", c1: "MCE 321", c2: "ELE 303" },
        { day: 9, date: "2026-12-29", short: "Tue, Dec 29", full: "Tue, Dec 29, 2026", c1: "MCE 325", c2: "ELE 305" },
        { day: 10, date: "2026-12-30", short: "Wed, Dec 30", full: "Wed, Dec 30, 2026", c1: "ELE 301", c2: "ELE 307" },
        { day: 11, date: "2026-12-31", short: "Thu, Dec 31", full: "Thu, Dec 31, 2026", c1: "MCE 321", c2: "ELE 303" },
        { day: 12, date: "2027-01-01", short: "Fri, Jan 1", full: "Fri, Jan 1, 2027", c1: "ELE 305", c2: "MCE 341" },
        { day: 13, date: "2027-01-02", short: "Sat, Jan 2", full: "Sat, Jan 2, 2027", c1: "ELE 301", c2: "ELE 307" },
        { day: 14, date: "2027-01-03", short: "Sun, Jan 3", full: "Sun, Jan 3, 2027", c1: "MCE 321", c2: "ELE 303" },
        { day: 15, date: "2027-01-04", short: "Mon, Jan 4", full: "Mon, Jan 4, 2027", c1: "MCE 325", c2: "ELE 305" },
        { day: 16, date: "2027-01-05", short: "Tue, Jan 5", full: "Tue, Jan 5, 2027", c1: "ELE 301", c2: "ELE 307" },
        { day: 17, date: "2027-01-06", short: "Wed, Jan 6", full: "Wed, Jan 6, 2027", c1: "MCE 321", c2: "ELE 303" },
        { day: 18, date: "2027-01-07", short: "Thu, Jan 7", full: "Thu, Jan 7, 2027", c1: "MCE 325", c2: "ELE 305" },
        { day: 19, date: "2027-01-08", short: "Fri, Jan 8", full: "Fri, Jan 8, 2027", c1: "ELE 301", c2: "ELE 307" },
        { day: 20, date: "2027-01-09", short: "Sat, Jan 9", full: "Sat, Jan 9, 2027", c1: "ELE 301", c2: "MCE 321" },
        { day: 21, date: "2027-01-10", short: "Sun, Jan 10", full: "Sun, Jan 10, 2027", c1: "ELE 301", c2: "ELE 303" },
        { day: 22, date: "2027-01-11", short: "Mon, Jan 11", full: "Mon, Jan 11, 2027", c1: "ELE 301", c2: "MCE 341" },
        { day: 23, date: "2027-01-12", short: "Tue, Jan 12", full: "Tue, Jan 12, 2027", c1: "ELE 301", c2: "ELE 307" },
        { day: 24, date: "2027-01-13", short: "Wed, Jan 13", full: "Wed, Jan 13, 2027", c1: "ELE 301", c2: "MCE 341", note: "ELE 301 Exam · 2:00 PM" }
      ];

      const DEFAULT_ROUTINE_BLOCKS = [
        { id: "b1", start: "06:00", end: "06:30", title: "Wake, Hydrate & Light Reset", cat: "Routine", course: "none", note: "" },
        { id: "b2", start: "06:30", end: "09:00", title: "Block 1: Course 1 (Pomodoro 50/10)", cat: "Study", course: "c1", note: "" },
        { id: "b3", start: "09:00", end: "09:45", title: "Breakfast & Short Decompress", cat: "Routine", course: "none", note: "" },
        { id: "b4", start: "09:45", end: "12:15", title: "Block 2: Course 1 Past Questions", cat: "Study", course: "c1", note: "" },
        { id: "b5", start: "12:15", end: "14:00", title: "Lunch, Walk & Midday Rest (No Screens)", cat: "Rest", course: "none", note: "" },
        { id: "b6", start: "14:00", end: "16:30", title: "Block 3: Course 2 (Pomodoro 50/10)", cat: "Study", course: "c2", note: "" },
        { id: "b7", start: "16:30", end: "17:15", title: "Light Movement / Errands / Reset", cat: "Break", course: "none", note: "" },
        { id: "b8", start: "17:15", end: "19:15", title: "Block 4: Course 2 Past Questions", cat: "Study", course: "c2", note: "" },
        { id: "b9", start: "19:15", end: "20:30", title: "Dinner & Free Time", cat: "Rest", course: "none", note: "" },
        { id: "b10", start: "20:30", end: "22:00", title: "Feynman & Past-Q Wrap-Up (Gemini)", cat: "Feynman", course: "both", note: "" },
        { id: "b11", start: "22:00", end: "23:15", title: "Wind-Down, Pack Desk, Prep Next Day", cat: "Routine", course: "none", note: "" },
        { id: "b12", start: "23:15", end: "00:00", title: "Zero-Screen Buffer & Ready for Sleep", cat: "Routine", course: "none", note: "" },
        { id: "b13", start: "00:00", end: "06:00", title: "Fixed Sleep Window (6 Hours)", cat: "Sleep", course: "none", note: "" }
      ];

      const PRESETS = {
        classic: { work: 25, break: 5 },
        deep: { work: 50, break: 10 },
        wrap: { work: 15, break: 0 }
      };

      const $ = (s) => document.querySelector(s);
      const $$ = (s) => Array.from(document.querySelectorAll(s));

      function todayIso() {
        const d = new Date();
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      }

      function defaultSelectedDate() {
        const t = todayIso();
        return SPRINT_DAYS.some((d) => d.date === t) ? t : SPRINT_DAYS[0].date;
      }

      function parseHHMM(str) {
        const [h, m] = (str || "00:00").split(":").map(Number);
        return ((isNaN(h) ? 0 : h) * 60 + (isNaN(m) ? 0 : m)) % 1440;
      }

      function fmtMMSS(sec) {
        const s = Math.max(0, Math.ceil(sec));
        return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
      }

      function escapeHtml(str) {
        return String(str || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function showToast(msg) {
        const el = $("#toast");
        el.textContent = msg;
        el.classList.add("show");
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => el.classList.remove("show"), 2400);
      }

      function createDefaultState() {
        const sel = defaultSelectedDate();
        const dayObj = SPRINT_DAYS.find((d) => d.date === sel) || SPRINT_DAYS[0];
        return {
          selectedDate: sel,
          activeTab: 0,
          calendarExpanded: false,
          notificationsEnabled: false,
          wakeTime: "06:00",
          sleepTime: "00:00",
          routineBlocks: DEFAULT_ROUTINE_BLOCKS.map((b) => ({ ...b })),
          routineChecks: {}, // { 'YYYY-MM-DD': { blockId: true } }
          dailyConclusion: {}, // { 'YYYY-MM-DD': { c1: '', c2: '', done: false } }
          dailySessions: {}, // { 'YYYY-MM-DD': { count: 0, minutes: 0 } }
          timer: {
            preset: "deep",
            workMin: 50,
            breakMin: 10,
            phase: "work", // 'work' | 'break'
            course: dayObj.c1,
            remainingMs: 50 * 60 * 1000,
            running: false,
            endAt: null
          }
        };
      }

      function loadState() {
        try {
          const raw = localStorage.getItem(STORAGE_KEY);
          if (!raw) return createDefaultState();
          const p = JSON.parse(raw);
          const def = createDefaultState();
          return {
            ...def,
            ...p,
            routineBlocks: Array.isArray(p.routineBlocks) && p.routineBlocks.length ? p.routineBlocks : def.routineBlocks,
            routineChecks: p.routineChecks || {},
            dailyConclusion: p.dailyConclusion || {},
            dailySessions: p.dailySessions || {},
            timer: { ...def.timer, ...(p.timer || {}) }
          };
        } catch {
          return createDefaultState();
        }
      }

      let state = loadState();
      let wakeLockSentinel = null;
      let exactTimeoutId = null;
      let editingBlockId = null;

      // Publish the sync adapter as soon as app state is available.
      window.studyAppSync = {
        save() {
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {}
        },
        render(scrollCal = false) {
          renderAll(scrollCal);
        },
        getPayload() {
          return {
            selectedDate: state.selectedDate,
            routineChecks: state.routineChecks,
            dailyConclusion: state.dailyConclusion,
            dailySessions: state.dailySessions,
            routineBlocks: state.routineBlocks,
            wakeTime: state.wakeTime,
            sleepTime: state.sleepTime,
            timerPreferences: {
              preset: state.timer.preset,
              workMin: state.timer.workMin,
              breakMin: state.timer.breakMin,
              course: state.timer.course
            },
            updatedAt: state.updatedAt || new Date(0).toISOString()
          };
        },
        applyPayload(payload) {
          const next = payload && typeof payload === "object" ? payload : {};
          const active = state.timer;
          state.selectedDate = next.selectedDate || state.selectedDate;
          state.routineChecks = next.routineChecks && typeof next.routineChecks === "object" ? next.routineChecks : {};
          state.dailyConclusion = next.dailyConclusion && typeof next.dailyConclusion === "object" ? next.dailyConclusion : {};
          state.dailySessions = next.dailySessions && typeof next.dailySessions === "object" ? next.dailySessions : {};
          state.routineBlocks = Array.isArray(next.routineBlocks) && next.routineBlocks.length ? next.routineBlocks : state.routineBlocks;
          state.wakeTime = next.wakeTime || state.wakeTime;
          state.sleepTime = next.sleepTime || state.sleepTime;
          if (next.timerPreferences && typeof next.timerPreferences === "object") {
            state.timer = { ...active, ...next.timerPreferences };
          }
          state.updatedAt = next.updatedAt || new Date().toISOString();
          this.save();
          this.render(false);
          if (state.timer.running) scheduleExactTimeout();
        }
      };

      function saveState() {
        try {
          state.updatedAt = new Date().toISOString();
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          window.dispatchEvent(new CustomEvent("studyapp:save", { detail: { updatedAt: state.updatedAt } }));
        } catch {}
      }

      function getSelectedDay() {
        return SPRINT_DAYS.find((d) => d.date === state.selectedDate) || SPRINT_DAYS[0];
      }

      function daysUntil(iso) {
        const now = new Date();
        const target = new Date(iso);
        return Math.max(0, Math.ceil((target - now) / (1000 * 60 * 60 * 24)));
      }

      /* ================= WEB AUDIO TRIPLE-CHIME ================= */
      function playAlarmChime() {
        try {
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return;
          const ctx = new AudioCtx();
          const now = ctx.currentTime;
          [523.25, 659.25, 783.99].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, now + i * 0.22);
            gain.gain.setValueAtTime(0.0001, now + i * 0.22);
            gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.22 + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.22 + 0.55);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now + i * 0.22);
            osc.stop(now + i * 0.22 + 0.6);
          });
        } catch {}
      }

      /* ================= SCREEN WAKE LOCK ================= */
      async function toggleWakeLock() {
        if (!("wakeLock" in navigator)) {
          showToast("Wake Lock not supported on this browser");
          return;
        }
        try {
          if (wakeLockSentinel) {
            await wakeLockSentinel.release();
            wakeLockSentinel = null;
          } else {
            wakeLockSentinel = await navigator.wakeLock.request("screen");
            wakeLockSentinel.addEventListener("release", () => {
              wakeLockSentinel = null;
              renderWakeLockBtn();
            });
          }
          renderWakeLockBtn();
        } catch {
          showToast("Could not acquire Wake Lock");
        }
      }

      function renderWakeLockBtn() {
        const btn = $("#wakeLockBtn");
        if (!("wakeLock" in navigator)) {
          btn.textContent = "Wake Lock: N/A";
          btn.classList.remove("toggled");
          return;
        }
        const on = Boolean(wakeLockSentinel);
        btn.textContent = on ? "Wake Lock: On" : "Wake Lock: Off";
        btn.classList.toggle("toggled", on);
      }

      /* ================= TOP COUNTDOWN ================= */
      function renderTopCountdown() {
        const dLeft = daysUntil("2027-01-13T14:00:00");
        $("#topCountdown").innerHTML = `${dLeft}d to <strong>ELE 301</strong>`;
      }

      /* ================= TAB SWITCHING & SAFE SWIPE ================= */
      const tabSwitcher = $("#tabSwitcher");
      const swipeTrack = $("#swipeTrack");
      const swipeViewport = $("#swipeViewport");
      const tabButtons = $$(".tab-btn");

      function setActiveTab(idx, scrollTop = false) {
        const clamped = idx === 1 ? 1 : 0;
        state.activeTab = clamped;
        tabSwitcher.dataset.active = String(clamped);
        tabButtons.forEach((b, i) => {
          b.classList.toggle("active", i === clamped);
          b.setAttribute("aria-selected", i === clamped ? "true" : "false");
        });
        swipeTrack.classList.remove("dragging");
        swipeTrack.style.transform = `translateX(${clamped === 0 ? "0%" : "-50%"})`;
        if (scrollTop) window.scrollTo({ top: 0, behavior: "smooth" });
        saveState();
      }

      tabButtons.forEach((b) => b.addEventListener("click", () => setActiveTab(Number(b.dataset.tab))));

      let sx = 0, sy = 0, st = 0, sLocked = false, sHoriz = false, sDx = 0;
      swipeViewport.addEventListener("touchstart", (e) => {
        if (e.target.closest("input, textarea, select, button, .tt-wrap, .calendar-viewport")) return;
        const t = e.touches[0];
        sx = t.clientX; sy = t.clientY; st = Date.now();
        sLocked = false; sHoriz = false; sDx = 0;
      }, { passive: true });

      swipeViewport.addEventListener("touchmove", (e) => {
        if (e.touches.length !== 1) return;
        const t = e.touches[0];
        const dx = t.clientX - sx, dy = t.clientY - sy;
        if (!sLocked && (Math.abs(dx) > 14 || Math.abs(dy) > 14)) {
          sLocked = true;
          sHoriz = Math.abs(dx) > Math.abs(dy);
          if (sHoriz) swipeTrack.classList.add("dragging");
        }
        if (sLocked && sHoriz) {
          sDx = dx;
          const base = state.activeTab === 0 ? 0 : -50;
          const delta = (dx / swipeViewport.offsetWidth) * 50;
          swipeTrack.style.transform = `translateX(${Math.max(-54, Math.min(4, base + delta))}%)`;
        }
      }, { passive: true });

      swipeViewport.addEventListener("touchend", () => {
        if (!sLocked || !sHoriz) return;
        swipeTrack.classList.remove("dragging");
        const w = swipeViewport.offsetWidth || 360;
        const vel = Math.abs(sDx) / Math.max(1, Date.now() - st);
        if (sDx < -w * 0.2 || (sDx < -35 && vel > 0.45)) setActiveTab(1);
        else if (sDx > w * 0.2 || (sDx > 35 && vel > 0.45)) setActiveTab(0);
        else setActiveTab(state.activeTab);
        sLocked = false; sHoriz = false;
      }, { passive: true });

      /* ================= TAB 1: CALENDAR & FOCUS PAIR ================= */
      function renderCalendar(scrollSelected = false) {
        const vp = $("#calendarViewport");
        vp.classList.toggle("expanded", Boolean(state.calendarExpanded));
        $("#toggleExpandCalBtn").textContent = state.calendarExpanded ? "Compact view" : "Expand all 24 days";

        $("#calendarGrid").innerHTML = SPRINT_DAYS.map((d) => {
          const sel = d.date === state.selectedDate;
          const c1 = COURSES[d.c1], c2 = COURSES[d.c2];
          const done = Boolean(state.routineChecks && state.dailyConclusion[d.date]?.done);
          return `
            <button class="day-card ${sel ? "selected" : ""}" data-date="${d.date}" type="button">
              <div class="day-card-top">
                <span class="day-card-id">
                  <span class="day-badge">D${d.day}</span>
                  <span class="day-date-str">${d.short}</span>
                </span>
                <span class="day-status-dot">
                  ${d.day === 24 ? `<span class="exam-tag">EXAM</span>` : ""}
                  ${done ? `<span class="done-dot" title="Day complete">✓</span>` : ""}
                </span>
              </div>
              <div class="day-pills">
                <span class="course-pill ${c1.type}">${c1.code}</span>
                <span class="course-pill ${c2.type}">${c2.code}</span>
              </div>
            </button>
          `;
        }).join("");

        $$(".day-card").forEach((btn) => {
          btn.addEventListener("click", () => selectDay(btn.dataset.date));
        });

        if (scrollSelected) {
          const activeEl = $("#calendarGrid .day-card.selected");
          if (activeEl) activeEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      }

      function selectDay(dateIso) {
        state.selectedDate = dateIso;
        const d = getSelectedDay();
        if (state.timer.course !== d.c1 && state.timer.course !== d.c2) {
          state.timer.course = d.c1;
        }
        saveState();
        renderAll(false);
      }

      $("#toggleExpandCalBtn").addEventListener("click", () => {
        state.calendarExpanded = !state.calendarExpanded;
        saveState();
        renderCalendar(false);
      });

      $("#jumpActiveBtn").addEventListener("click", () => {
        state.selectedDate = defaultSelectedDate();
        const d = getSelectedDay();
        if (state.timer.course !== d.c1 && state.timer.course !== d.c2) state.timer.course = d.c1;
        saveState();
        renderAll(true);
      });

      function renderFocusPair() {
        const d = getSelectedDay();
        const list = [
          { code: d.c1, label: "Course 1" },
          { code: d.c2, label: "Course 2" }
        ];
        $("#focusPairGrid").innerHTML = list.map((item) => {
          const c = COURSES[item.code];
          const left = daysUntil(c.examIso);
          return `
            <div class="focus-card">
              <div class="focus-card-top">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span class="mono" style="font-size:10.5px;color:var(--muted);">D${d.day} · ${item.label}</span>
                  <span class="course-pill ${c.type}">${c.code}</span>
                </div>
                <button class="btn btn-sm focus-load-btn" data-code="${c.code}" type="button">Focus</button>
              </div>
              <h3 class="focus-course-title">${c.title}</h3>
              <div class="focus-meta">
                <span>${c.examLabel}</span>
                <span>Venue: ${c.venue} · <strong class="mono" style="color:var(--text);">${left}d left</strong></span>
              </div>
            </div>
          `;
        }).join("");

        $$(".focus-load-btn").forEach((btn) => {
          btn.addEventListener("click", () => {
            state.timer.course = btn.dataset.code;
            saveState();
            renderTimer();
            $("#timerCard").scrollIntoView({ behavior: "smooth", block: "center" });
          });
        });
      }

      /* ================= POMODORO TIMER (WALL-CLOCK ENGINE) ================= */
      const RING_C = 2 * Math.PI * 80;
      const ringEl = $("#ringProgress");
      ringEl.style.strokeDasharray = `${RING_C}`;

      function syncTimerDropdown() {
        const d = getSelectedDay();
        const sel = $("#timerCourseSelect");
        if (state.timer.course !== d.c1 && state.timer.course !== d.c2) {
          state.timer.course = d.c1;
        }
        sel.innerHTML = `<option value="${d.c1}">${d.c1}</option><option value="${d.c2}">${d.c2}</option>`;
        sel.value = state.timer.course;
      }

      function getPhaseTotalMs() {
        const t = state.timer;
        return (t.phase === "work" ? t.workMin : t.breakMin) * 60 * 1000;
      }

      function scheduleExactTimeout() {
        if (exactTimeoutId) clearTimeout(exactTimeoutId);
        exactTimeoutId = null;
        if (!state.timer.running || !state.timer.endAt) return;
        const leftMs = state.timer.endAt - Date.now();
        if (leftMs <= 0) {
          completeTimerPhase();
          return;
        }
        exactTimeoutId = setTimeout(() => {
          completeTimerPhase();
        }, leftMs);
      }

      function completeTimerPhase() {
        const t = state.timer;
        if (exactTimeoutId) {
          clearTimeout(exactTimeoutId);
          exactTimeoutId = null;
        }
        if (t.phase === "work") {
          const dt = todayIso();
          if (!state.dailySessions[dt]) state.dailySessions[dt] = { count: 0, minutes: 0 };
          state.dailySessions[dt].count += 1;
          state.dailySessions[dt].minutes += t.workMin;
          showToast(`Logged ${t.workMin}m · ${t.course}`);
        } else {
          showToast("Break complete");
        }

        playAlarmChime();

        if (state.notificationsEnabled && typeof Notification !== "undefined" && Notification.permission === "granted") {
          new Notification("300L Study System", {
            body: t.phase === "work" ? `${t.course} focus session complete.` : "Break complete. Time to resume."
          });
        }

        if (t.phase === "work" && t.breakMin > 0) {
          t.phase = "break";
          t.remainingMs = t.breakMin * 60 * 1000;
        } else {
          t.phase = "work";
          t.remainingMs = t.workMin * 60 * 1000;
        }
        t.running = false;
        t.endAt = null;
        saveState();
        renderTimer();
      }

      function renderTimer() {
        syncTimerDropdown();
        const t = state.timer;
        if (t.running && t.endAt) {
          t.remainingMs = Math.max(0, t.endAt - Date.now());
        }
        const total = Math.max(1000, getPhaseTotalMs());
        const frac = Math.max(0, Math.min(1, t.remainingMs / total));
        ringEl.style.strokeDashoffset = `${RING_C * (1 - frac)}`;

        const cType = COURSES[t.course]?.type || "ele";
        ringEl.style.stroke = t.phase === "break" ? "var(--ok)" : (cType === "mce" ? "var(--mce)" : "var(--ele)");

        $("#timerPhaseLabel").textContent = t.phase === "work" ? "FOCUS" : "BREAK";
        $("#timerClock").textContent = fmtMMSS(t.remainingMs / 1000);
        $("#timerBoundLabel").textContent = t.course;
        $("#startPauseBtn").textContent = t.running ? "Pause" : "Start";

        $$(".preset-chip").forEach((ch) => ch.classList.toggle("active", ch.dataset.preset === t.preset));
        $("#customTimerRow").classList.toggle("open", t.preset === "custom");

        const s = state.dailySessions[todayIso()] || { count: 0, minutes: 0 };
        $("#sessionSummaryLine").textContent = `Today: ${s.count} session${s.count === 1 ? "" : "s"} · ${s.minutes} min`;

        const nBtn = $("#notifToggleBtn");
        nBtn.textContent = state.notificationsEnabled ? "Notifications: On" : "Notifications: Off";
        nBtn.classList.toggle("toggled", state.notificationsEnabled);

        document.title = t.running ? `${fmtMMSS(t.remainingMs / 1000)} · ${t.course}` : "300L Study System";
        renderWakeLockBtn();
      }

      $("#timerCourseSelect").addEventListener("change", (e) => {
        state.timer.course = e.target.value;
        saveState();
        renderTimer();
      });

      $("#startPauseBtn").addEventListener("click", () => {
        const t = state.timer;
        if (t.running) {
          t.remainingMs = Math.max(0, t.endAt - Date.now());
          t.running = false;
          t.endAt = null;
          if (exactTimeoutId) { clearTimeout(exactTimeoutId); exactTimeoutId = null; }
        } else {
          if (t.remainingMs <= 0) t.remainingMs = getPhaseTotalMs();
          t.running = true;
          t.endAt = Date.now() + t.remainingMs;
          scheduleExactTimeout();
        }
        saveState();
        renderTimer();
      });

      $("#resetTimerBtn").addEventListener("click", () => {
        const t = state.timer;
        t.running = false;
        t.endAt = null;
        if (exactTimeoutId) { clearTimeout(exactTimeoutId); exactTimeoutId = null; }
        t.remainingMs = getPhaseTotalMs();
        saveState();
        renderTimer();
      });

      $("#skipPhaseBtn").addEventListener("click", () => {
        const t = state.timer;
        t.running = false;
        t.endAt = null;
        if (exactTimeoutId) { clearTimeout(exactTimeoutId); exactTimeoutId = null; }
        if (t.phase === "work" && t.breakMin > 0) {
          t.phase = "break";
          t.remainingMs = t.breakMin * 60 * 1000;
        } else {
          t.phase = "work";
          t.remainingMs = t.workMin * 60 * 1000;
        }
        saveState();
        renderTimer();
      });

      $("#testAlarmBtn").addEventListener("click", () => {
        playAlarmChime();
        showToast("Alarm chime played");
      });

      $("#notifToggleBtn").addEventListener("click", async () => {
        if (!("Notification" in window)) {
          showToast("Notifications not supported");
          return;
        }
        if (state.notificationsEnabled) {
          state.notificationsEnabled = false;
        } else {
          const perm = await Notification.requestPermission();
          state.notificationsEnabled = perm === "granted";
          if (!state.notificationsEnabled) showToast("Notification permission denied");
        }
        saveState();
        renderTimer();
      });

      $("#wakeLockBtn").addEventListener("click", toggleWakeLock);

      $$(".preset-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const key = chip.dataset.preset;
          state.timer.preset = key;
          if (key === "custom") {
            saveState();
            renderTimer();
            return;
          }
          const p = PRESETS[key];
          state.timer.workMin = p.work;
          state.timer.breakMin = p.break;
          state.timer.phase = "work";
          state.timer.running = false;
          state.timer.endAt = null;
          state.timer.remainingMs = p.work * 60 * 1000;
          if (exactTimeoutId) { clearTimeout(exactTimeoutId); exactTimeoutId = null; }
          saveState();
          renderTimer();
        });
      });

      $("#applyCustomBtn").addEventListener("click", () => {
        const w = Math.max(1, Math.min(180, Number($("#customWorkInput").value) || 40));
        const b = Math.max(0, Math.min(60, Number($("#customBreakInput").value) || 10));
        state.timer.workMin = w;
        state.timer.breakMin = b;
        state.timer.phase = "work";
        state.timer.running = false;
        state.timer.endAt = null;
        state.timer.remainingMs = w * 60 * 1000;
        if (exactTimeoutId) { clearTimeout(exactTimeoutId); exactTimeoutId = null; }
        saveState();
        renderTimer();
        showToast(`Set ${w}m / ${b}m`);
      });

      /* ================= END-OF-DAY CONCLUSION ================= */
      function renderConclusion() {
        const d = getSelectedDay();
        const entry = state.dailyConclusion[d.date] || { c1: "", c2: "", done: false };
        $("#conclusionSub").textContent = `Past Questions + Feynman Teach-Back for Day ${d.day} (${d.short})`;
        $("#struggleLabelA").textContent = `${d.c1} — Topic/question struggled with (optional)`;
        $("#struggleLabelB").textContent = `${d.c2} — Topic/question struggled with (optional)`;
        $("#struggleInputA").value = entry.c1 || "";
        $("#struggleInputB").value = entry.c2 || "";
        $("#dayCompleteInput").checked = Boolean(entry.done);
        $("#dayCompleteBox").classList.toggle("checked", Boolean(entry.done));
      }

      $("#struggleInputA").addEventListener("input", (e) => {
        const dt = getSelectedDay().date;
        state.dailyConclusion[dt] = { ...(state.dailyConclusion[dt] || {}), c1: e.target.value };
        saveState();
      });

      $("#struggleInputB").addEventListener("input", (e) => {
        const dt = getSelectedDay().date;
        state.dailyConclusion[dt] = { ...(state.dailyConclusion[dt] || {}), c2: e.target.value };
        saveState();
      });

      $("#dayCompleteInput").addEventListener("change", (e) => {
        const dt = getSelectedDay().date;
        state.dailyConclusion[dt] = { ...(state.dailyConclusion[dt] || {}), done: e.target.checked };
        saveState();
        renderConclusion();
        renderCalendar(false);
      });

      $("#copyFeynmanBtn").addEventListener("click", () => {
        const d = getSelectedDay();
        const entry = state.dailyConclusion[d.date] || {};
        const prompt = `Act as a strict FUNAAB 300-level engineering tutor. Today is Day ${d.day} (${d.full}) and my two courses are ${d.c1} (${COURSES[d.c1].title}) and ${d.c2} (${COURSES[d.c2].title}).
${entry.c1 ? `- Struggle noted in ${d.c1}: ${entry.c1}\n` : ""}${entry.c2 ? `- Struggle noted in ${d.c2}: ${entry.c2}\n` : ""}
Run my end-of-day conclusion in two stages:
1. FEYNMAN TEACH-BACK: Ask me to explain the core concepts of each course plainly, one by one. Challenge any vague explanation, skipped assumption, or sign/formula mistake bluntly.
2. PAST-QUESTION DRILL: Throw 2 exam-style past questions for ${d.c1} and 2 for ${d.c2}. Wait for my cold attempt, then grade step-by-step.`;

        const fallback = () => {
          const ta = document.createElement("textarea");
          ta.value = prompt;
          ta.style.position = "fixed";
          ta.style.left = "-9999px";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); showToast("Prompt copied"); } catch { showToast("Copy failed"); }
          document.body.removeChild(ta);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(prompt).then(() => showToast("Prompt copied")).catch(fallback);
        } else fallback();
      });

      /* ================= EXAM TIMETABLE ACCORDION ================= */
      $("#ttToggleBtn").addEventListener("click", () => {
        const open = $("#ttBody").classList.toggle("open");
        $("#ttChevron").textContent = open ? "−" : "+";
      });

      /* ================= TAB 2: DAILY ROUTINE (MIDNIGHT-SAFE & EDITABLE) ================= */
      function normalizeBlock(b, wakeMin) {
        const sAbs = parseHHMM(b.start);
        const eAbs = parseHHMM(b.end);
        const sRel = (sAbs - wakeMin + 1440) % 1440;
        let dur = (eAbs - sAbs + 1440) % 1440;
        if (dur === 0) dur = 60;
        return { ...b, sRel, dur, eRel: sRel + dur };
      }

      function resolveBlockCourseCode(courseSlot, dayObj) {
        if (courseSlot === "c1") return dayObj.c1;
        if (courseSlot === "c2") return dayObj.c2;
        if (courseSlot === "both") return "both";
        return null;
      }

      function renderRoutine() {
        const wakeMin = parseHHMM(state.wakeTime);
        const sleepMin = parseHHMM(state.sleepTime);
        const sleepDurMin = (wakeMin - sleepMin + 1440) % 1440;
        const awakeDurMin = 1440 - sleepDurMin;

        $("#wakeTimeInput").value = state.wakeTime;
        $("#sleepTimeInput").value = state.sleepTime;
        $("#sleepCalcLabel").textContent = `${Math.floor(sleepDurMin / 60)}h ${String(sleepDurMin % 60).padStart(2, "0")}m sleep · ${Math.floor(awakeDurMin / 60)}h ${String(awakeDurMin % 60).padStart(2, "0")}m awake`;
        $("#sleepWarnBadge").style.display = sleepDurMin < 360 ? "inline-flex" : "none";

        const dayObj = getSelectedDay();
        const blocks = state.routineBlocks
          .map((b) => normalizeBlock(b, wakeMin))
          .sort((a, b) => a.sRel - b.sRel);

        // Totals & overlap check
        let studyMin = 0, feynMin = 0, slpMin = 0, hasOverlap = false;
        for (let i = 0; i < blocks.length; i++) {
          const b = blocks[i];
          if (b.cat === "Study") studyMin += b.dur;
          if (b.cat === "Feynman") feynMin += b.dur;
          if (b.cat === "Sleep") slpMin += b.dur;
          if (i > 0 && blocks[i].sRel < blocks[i - 1].eRel) hasOverlap = true;
          if (b.eRel > 1440) hasOverlap = true;
        }
        $("#routineTotalsText").textContent = `Study: ${(studyMin / 60).toFixed(1)}h · Feynman: ${(feynMin / 60).toFixed(1)}h · Sleep: ${(slpMin / 60).toFixed(1)}h`;
        $("#overlapWarnBadge").style.display = hasOverlap ? "inline-flex" : "none";

        // 24h stacked timeline bar
        const catClass = (c) => c.toLowerCase();
        $("#daybar").innerHTML = blocks.map((b) => `
          <div class="db-seg ${catClass(b.cat)}" style="width:${(b.dur / 1440) * 100}%;" title="${escapeHtml(b.title)} (${b.start}–${b.end})"></div>
        `).join("");

        const fmtClock = (m) => `${String(Math.floor(((m % 1440) + 1440) % 1440 / 60)).padStart(2, "0")}:${String(((m % 1440) + 1440) % 1440 % 60).padStart(2, "0")}`;
        $("#daybarLabels").innerHTML = `<span>${fmtClock(wakeMin)}</span><span>${fmtClock(wakeMin + 360)}</span><span>${fmtClock(wakeMin + 720)}</span><span>${fmtClock(wakeMin + 1080)}</span><span>${fmtClock(wakeMin)}</span>`;

        // Live needle
        const now = new Date();
        const nowRel = (now.getHours() * 60 + now.getMinutes() - wakeMin + 1440) % 1440;
        $("#daybarNeedle").style.left = `${(nowRel / 1440) * 100}%`;

        // Active block right now
        const activeBlk = blocks.find((b) => nowRel >= b.sRel && nowRel < b.eRel) || blocks[0];
        if (activeBlk) {
          const leftMin = Math.max(0, activeBlk.eRel - nowRel);
          const resolved = resolveBlockCourseCode(activeBlk.course, dayObj);
          const courseBadge = resolved === "both"
            ? `<span class="course-pill both">${dayObj.c1} + ${dayObj.c2}</span>`
            : resolved ? `<span class="course-pill ${COURSES[resolved].type}">${resolved}</span>` : "";

          $("#rnKicker").textContent = `RIGHT NOW · ${activeBlk.start} – ${activeBlk.end}`;
          $("#rnTitle").textContent = activeBlk.title;
          $("#rnMeta").innerHTML = `${courseBadge}<span>${Math.floor(leftMin / 60)}h ${leftMin % 60}m remaining</span>`;

          const btn = $("#rnOpenTimerBtn");
          if (activeBlk.cat === "Study" || activeBlk.cat === "Feynman") {
            btn.style.display = "inline-flex";
            btn.onclick = () => {
              if (resolved && resolved !== "both") state.timer.course = resolved;
              saveState();
              renderTimer();
              setActiveTab(0, true);
            };
          } else {
            btn.style.display = "none";
          }
        }

        // Editable list
        $("#routineDaySub").textContent = `Synced with Day ${dayObj.day} · ${dayObj.short} (${dayObj.c1} + ${dayObj.c2})`;
        const checks = state.routineChecks[dayObj.date] || {};

        $("#routineList").innerHTML = blocks.map((b) => {
          const isCur = activeBlk && b.id === activeBlk.id;
          const isDone = Boolean(checks[b.id]);
          const resolved = resolveBlockCourseCode(b.course, dayObj);
          const coursePill = resolved === "both"
            ? `<span class="course-pill both">Both</span>`
            : resolved ? `<span class="course-pill ${COURSES[resolved].type}">${resolved}</span>` : "";
          return `
            <div class="routine-row ${isCur ? "current" : ""} ${isDone ? "checked" : ""}">
              <button class="check-box ${isDone ? "checked" : ""}" data-chk="${b.id}" type="button" aria-label="Mark done">✓</button>
              <span class="r-time">${b.start} – ${b.end}</span>
              <div class="r-body">
                <strong>${escapeHtml(b.title)}</strong>
                ${b.note ? `<span>${escapeHtml(b.note)}</span>` : ""}
              </div>
              <div class="r-tags">
                ${coursePill}
                <span class="cat-tag ${catClass(b.cat)}">${b.cat}</span>
              </div>
              <button class="btn btn-sm btn-ghost" data-edit="${b.id}" type="button">Edit</button>
            </div>
          `;
        }).join("");

        $$("[data-chk]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.chk;
            const dt = dayObj.date;
            if (!state.routineChecks[dt]) state.routineChecks[dt] = {};
            state.routineChecks[dt][id] = !state.routineChecks[dt][id];
            saveState();
            renderRoutine();
          });
        });

        $$("[data-edit]").forEach((btn) => {
          btn.addEventListener("click", () => openBlockEditor(btn.dataset.edit));
        });

        // Consistency strip
        const totalBlocks = Math.max(1, blocks.length);
        $("#consistencyStrip").innerHTML = SPRINT_DAYS.map((sd) => {
          const doneCnt = Object.values(state.routineChecks[sd.date] || {}).filter(Boolean).length;
          const pct = doneCnt / totalBlocks;
          const lv = pct === 0 ? "" : pct < 0.3 ? "lv1" : pct < 0.65 ? "lv2" : pct < 0.9 ? "lv3" : "lv4";
          const sel = sd.date === state.selectedDate ? "selected" : "";
          return `<button class="c-sq ${lv} ${sel}" data-jump="${sd.date}" type="button" title="Day ${sd.day} (${sd.short}): ${doneCnt}/${totalBlocks}">${sd.day}</button>`;
        }).join("");

        $$("[data-jump]").forEach((btn) => {
          btn.addEventListener("click", () => selectDay(btn.dataset.jump));
        });
      }

      $("#wakeTimeInput").addEventListener("change", (e) => {
        if (!e.target.value) return;
        state.wakeTime = e.target.value;
        saveState();
        renderRoutine();
      });

      $("#sleepTimeInput").addEventListener("change", (e) => {
        if (!e.target.value) return;
        state.sleepTime = e.target.value;
        saveState();
        renderRoutine();
      });

      /* ================= BLOCK EDITOR MODAL ================= */
      const blockModal = $("#blockModal");

      function openBlockEditor(blockId) {
        editingBlockId = blockId;
        const isNew = !blockId;
        const blk = isNew
          ? { start: "12:00", end: "13:00", title: "", cat: "Study", course: "none", note: "" }
          : state.routineBlocks.find((b) => b.id === blockId);
        if (!blk) return;

        $("#blockModalTitle").textContent = isNew ? "Add Schedule Block" : "Edit Schedule Block";
        $("#blkStartInput").value = blk.start;
        $("#blkEndInput").value = blk.end;
        $("#blkTitleInput").value = blk.title;
        $("#blkCatSelect").value = blk.cat;
        $("#blkCourseSelect").value = blk.course || "none";
        $("#blkNoteInput").value = blk.note || "";
        $("#deleteBlockBtn").style.visibility = isNew ? "hidden" : "visible";
        blockModal.classList.add("open");
      }

      function closeBlockEditor() {
        blockModal.classList.remove("open");
        editingBlockId = null;
      }

      $("#addBlockBtn").addEventListener("click", () => openBlockEditor(null));
      $("#closeBlockModalBtn").addEventListener("click", closeBlockEditor);
      $("#cancelBlockBtn").addEventListener("click", closeBlockEditor);
      blockModal.addEventListener("click", (e) => { if (e.target === blockModal) closeBlockEditor(); });

      $("#saveBlockBtn").addEventListener("click", () => {
        const title = ($("#blkTitleInput").value || "").trim();
        if (!title) { showToast("Please enter a block title"); return; }
        const data = {
          start: $("#blkStartInput").value || "06:00",
          end: $("#blkEndInput").value || "07:00",
          title,
          cat: $("#blkCatSelect").value,
          course: $("#blkCourseSelect").value,
          note: ($("#blkNoteInput").value || "").trim()
        };
        if (editingBlockId) {
          const idx = state.routineBlocks.findIndex((b) => b.id === editingBlockId);
          if (idx >= 0) state.routineBlocks[idx] = { ...state.routineBlocks[idx], ...data };
        } else {
          state.routineBlocks.push({ id: `blk_${Date.now()}`, ...data });
        }
        saveState();
        closeBlockEditor();
        renderRoutine();
        showToast(editingBlockId ? "Block updated" : "Block added");
      });

      $("#deleteBlockBtn").addEventListener("click", () => {
        if (!editingBlockId) return;
        state.routineBlocks = state.routineBlocks.filter((b) => b.id !== editingBlockId);
        saveState();
        closeBlockEditor();
        renderRoutine();
        showToast("Block deleted");
      });

      /* ================= RESET DEFAULTS CONFIRM ================= */
      const confirmModal = $("#confirmModal");
      $("#resetRoutineBtn").addEventListener("click", () => confirmModal.classList.add("open"));
      $("#confirmCancelBtn").addEventListener("click", () => confirmModal.classList.remove("open"));
      confirmModal.addEventListener("click", (e) => { if (e.target === confirmModal) confirmModal.classList.remove("open"); });
      $("#confirmOkBtn").addEventListener("click", () => {
        state.wakeTime = "06:00";
        state.sleepTime = "00:00";
        state.routineBlocks = DEFAULT_ROUTINE_BLOCKS.map((b) => ({ ...b }));
        saveState();
        confirmModal.classList.remove("open");
        renderRoutine();
        showToast("Defaults restored");
      });

      /* ================= SETTINGS / BACKUP MODAL ================= */
      const settingsModal = $("#settingsModal");
      $("#openSettingsBtn").addEventListener("click", () => settingsModal.classList.add("open"));
      $("#closeSettingsBtn").addEventListener("click", () => settingsModal.classList.remove("open"));
      settingsModal.addEventListener("click", (e) => { if (e.target === settingsModal) settingsModal.classList.remove("open"); });

      $("#exportBtn").addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `300L-study-backup-${todayIso()}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Backup exported");
      });

      $("#importInput").addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(String(reader.result));
            if (!parsed || typeof parsed !== "object" || !parsed.selectedDate) throw new Error("Invalid");
            state = { ...createDefaultState(), ...parsed };
            saveState();
            renderAll(true);
            settingsModal.classList.remove("open");
            showToast("Backup imported");
          } catch {
            showToast("Invalid backup file");
          }
          e.target.value = "";
        };
        reader.readAsText(file);
      });

      /* ================= INIT & LIFECYCLE ================= */
      function renderAll(scrollCal = false) {
        renderTopCountdown();
        renderCalendar(scrollCal);
        renderFocusPair();
        renderTimer();
        renderConclusion();
        renderRoutine();
      }

      setActiveTab(state.activeTab);
      renderAll(true);
      if (state.timer.running) scheduleExactTimeout();

      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) {
          renderTimer();
          if (state.timer.running) scheduleExactTimeout();
        }
      });

      setInterval(() => {
        if (state.timer.running) renderTimer();
      }, 250);

      setInterval(() => {
        renderTopCountdown();
        renderRoutine();
      }, 60000);
    })();
