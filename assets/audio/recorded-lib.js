/* Recorded read-aloud for the embedded library pages (Sermons, Heresy,
   Fathers, Heaven and Hell, and the Confessions library), shared so every
   library resolves recordings exactly the way the main page does.

   The recordings are Piper MP3s, one file per content unit per voice.
   They are not committed to the Pages site: every recording lives on
   the audio branch of the repo CalebWickert/learning-christian-doctrine
   and streams through jsDelivr, which serves the files as audio
   (GitHub release downloads are served as attachments, which phone
   browsers refuse to play in the page, so the releases are retired).
   LCD_AUDIO_CDN is the constant naming that base. These are the same
   constants the main page defines; change them in both places. Every
   recording resolves as LCD_AUDIO_CDN + the path
   the manifest (assets/audio/recorded.js, loaded before this file) gives
   for the unit and voice: window.LCD_RECORDED is
   { unitId: { voiceKey: "<voice>/<unit-id>.mp3" } }, with voice keys
   samuel, micah, spurgeon, miriam, ruth, esther.

   The reader's chosen voice governs here too: it is the voice the main
   page persists in localStorage under lcd-reader-v1 (the You, Profile
   picker), read fresh at every play, first from this page's own store
   and then, because the libraries run inside the main page's frame,
   from the parent page's store. Samuel is the default when no choice
   has been saved.

   No device or system voice stands in any playback path, here or in
   the library pages: LCDRec.start(unitIds, rate, { onEnd }) plays the
   units that carry a recording in the chosen voice, in order, and
   passes over the units that carry none, never speaking them; it
   returns false (and plays nothing) when no unit in the queue has a
   recording, and the caller passes over in silence. A file that fails
   mid playback advances to the next recording in the queue or
   finishes, never to a voice. Only one playback runs at a time in the
   page: start() while a session for the same units is paused resumes
   it where it stopped; pause() and resume() keep the place; stop()
   tears the session down. */
(function () {
  "use strict";
  var LCD_AUDIO_CDN = "https://cdn.jsdelivr.net/gh/CalebWickert/Learning-Christian-Doctrine@audio/";
  window.LCD_AUDIO_CDN = LCD_AUDIO_CDN;
  window.LCD_AUDIO_BASE = LCD_AUDIO_CDN;
  /* Four sermons were too large for jsDelivr to serve from
     the audio branch (it refuses GitHub files over 20 MB), so
     each was split into two halves on the branch; the queue
     for one of them plays part 1 then part 2 as one
     continuous unit. Every other recording is a single file
     at LCD_AUDIO_CDN + its manifest path. */
  var LCD_AUDIO_OVERSIZE = {
    "sermon-edwards-farewell-sermon": true,
    "sermon-tennent-danger-of-unconverted-ministry": true,
    "sermon-moody-overcoming-life": true,
    "sermon-drummond-greatest-thing-in-the-world": true
  };
  function lcdAudioUrlsFor(rel) {
    var unit = rel.slice(rel.indexOf("/") + 1).replace(/\.mp3$/, "");
    if (LCD_AUDIO_OVERSIZE[unit]) {
      var stem = LCD_AUDIO_CDN + rel.replace(/\.mp3$/, "");
      return [stem + "-part1.mp3", stem + "-part2.mp3"];
    }
    return [LCD_AUDIO_CDN + rel];
  }
  var VOICE_KEYS = ["samuel", "micah", "spurgeon", "miriam", "ruth", "esther"];

  function savedVoice() {
    var raw = null;
    try { raw = window.localStorage.getItem("lcd-reader-v1"); } catch (e) {}
    if (!raw) {
      try {
        if (window.parent && window.parent !== window) {
          raw = window.parent.localStorage.getItem("lcd-reader-v1");
        }
      } catch (e) {}
    }
    if (raw) {
      try {
        var v = JSON.parse(raw).voice;
        if (v) {
          var k = String(v).toLowerCase();
          if (VOICE_KEYS.indexOf(k) !== -1) return k;
        }
      } catch (e) {}
    }
    return "samuel";
  }
  function voiceName() {
    var k = savedVoice();
    return k.charAt(0).toUpperCase() + k.slice(1);
  }
  function pathsFor(unitIds) {
    var rec = window.LCD_RECORDED || {};
    var key = savedVoice();
    var paths = [];
    for (var i = 0; i < unitIds.length; i++) {
      var entry = rec[unitIds[i]];
      var rel = entry && entry[key];
      if (!rel) continue;
      var urls = lcdAudioUrlsFor(rel);
      for (var ui = 0; ui < urls.length; ui++) paths.push(urls[ui]);
    }
    return paths.length ? paths : null;
  }

  var session = null;
  function teardown() {
    if (!session) return;
    var s = session;
    session = null;
    if (s.audio) {
      s.audio.onended = null;
      s.audio.onerror = null;
      try { s.audio.pause(); } catch (e) {}
    }
  }
  function playAt(idx) {
    var s = session;
    if (!s) return;
    s.idx = idx;
    var a = new Audio();
    s.audio = a;
    a.preload = "auto";
    a.src = s.paths[idx];
    try { a.playbackRate = s.rate || 1; } catch (e) {}
    a.onended = function () {
      if (session !== s) return;
      if (s.idx + 1 < s.paths.length) { playAt(s.idx + 1); return; }
      var onEnd = s.onEnd;
      teardown();
      if (onEnd) onEnd();
    };
    a.onerror = function () {
      if (session !== s) return;
      if (s.idx + 1 < s.paths.length) { playAt(s.idx + 1); return; }
      var onEnd = s.onEnd;
      teardown();
      if (onEnd) onEnd();
    };
    var pr = a.play();
    if (pr && pr.catch) pr.catch(function () { if (a.onerror) a.onerror(); });
  }

  window.LCDRec = {
    base: LCD_AUDIO_CDN,
    voiceKey: savedVoice,
    voiceName: voiceName,
    has: function (unitIds) {
      return !!(unitIds && unitIds.length && pathsFor(unitIds));
    },
    active: function () { return !!session; },
    paused: function () { return !!(session && session.paused); },
    start: function (unitIds, rate, opts) {
      opts = opts || {};
      if (!unitIds || !unitIds.length) return false;
      var sig = unitIds.join("|");
      if (session && session.paused && session.sig === sig
          && session.voiceKey === savedVoice()) {
        session.paused = false;
        session.rate = rate || 1;
        if (opts.onEnd) session.onEnd = opts.onEnd;
        if (session.audio) {
          try { session.audio.playbackRate = session.rate; } catch (e) {}
          var pr = session.audio.play();
          if (pr && pr.catch) pr.catch(function () {});
        } else {
          playAt(session.idx || 0);
        }
        return true;
      }
      var paths = pathsFor(unitIds);
      if (!paths) return false;
      teardown();
      session = {
        sig: sig, voiceKey: savedVoice(), paths: paths,
        rate: rate || 1, idx: 0, paused: false,
        audio: null, onEnd: opts.onEnd || null
      };
      playAt(0);
      return true;
    },
    pause: function () {
      if (!session || session.paused) return;
      if (session.audio) { try { session.audio.pause(); } catch (e) {} }
      session.paused = true;
    },
    resume: function () {
      if (!session || !session.paused) return;
      session.paused = false;
      if (session.audio) {
        var pr = session.audio.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else {
        playAt(session.idx || 0);
      }
    },
    stop: teardown,
    setRate: function (rate) {
      if (!session) return;
      session.rate = rate || 1;
      if (session.audio) {
        try { session.audio.playbackRate = session.rate; } catch (e) {}
      }
    }
  };
})();

/* ================= Follow-along reading (opt-in) =================
   A second, separate player in this same shared file, standing
   beside the sequential LCDRec player above and changing nothing
   in it: a library page that never calls LCDRecFollow plays
   exactly as it always has. LCDRecFollow serves the Confessions
   and Creeds library surfaces (assets/confessions/index.html,
   opened from both the Confessions and the Creeds resources),
   on the model of the embedded Heaven and Hell page's reader.

   Word spans: splitWords divides one statement span's text into
   per-word spans (class "fa-word", the Heaven and Hell reader's
   span approach), changing nothing in the visible text: the same
   words, in the same order, joined by single spaces.

   Timing map: for a step (one recording and the words it reads),
   the map is built at playback time from the recording's REAL
   duration, read from the audio element's metadata once loaded
   (and cached by URL from that same metadata, never written into
   this file or any page). Each word's weight is its character
   length with a floor of 2. A word's boundary is the cumulative
   weight standing before it, scaled to the duration:
   boundary[i] = (weight before word i / total weight) * duration.
   The highlight word at any moment is the last word whose
   boundary is at or before the audio's currentTime. No fixed
   per-unit or per-word timing constant stands anywhere in this
   map: when a recording is generated or regenerated later, the
   step built from it at the next press derives its timing from
   the finished recording with no code change.

   Behaviour, the settled rules: play with no selection starts at
   the top (callers build the steps; a step's startWord is 0);
   selecting only selects and never starts playback (this player
   starts only from play()); play with a selection standing seeks
   the recording to the selected word's boundary (the caller sets
   the first step's startWord to the selected word's index in its
   step); reselecting mid-read parks the read (the caller calls
   pause(); the highlight stays and the audio holds its place);
   the reader's own scroll disengages following (while following,
   the view keeps the current word visible; a wheel, touch, or
   scroll that the follow itself did not cause ends the following
   for the rest of the session); pause and resume continue from
   the same word and position (the element holds its currentTime
   across a pause). A step with no URL is passed over in silence,
   a file that fails advances to the next step or finishes, and
   no device or system voice stands in any path here.

   Steps are plain objects: { unit, url, ref, words: [wordEls],
   startWord: n }. The caller resolves each unit's URL from its
   own manifest at play time (urlFor below resolves through the
   standard LCD_RECORDED manifest for pages that carry it), so a
   recording wired later is followed from its own file at once.
   opts: { rate, barEl, reserveBottom: fn()->px, onEnd, onProgress,
   onStep }. When barEl is given, the session mirrors its state
   onto it as data attributes (data-state, data-current-word,
   data-audio-time, data-follow-enabled, data-parked), as the
   Heaven and Hell bar does. */
(function () {
  "use strict";

  function faWeight(word) {
    var n = String(word == null ? "" : word).length;
    return n < 2 ? 2 : n;
  }
  function faSplitWords(sentEl) {
    if (!sentEl) return [];
    var existing = sentEl.querySelectorAll(".fa-word");
    if (existing.length) return Array.prototype.slice.call(existing);
    var words = String(sentEl.textContent || "").split(/\s+/).filter(function (w) { return w.length; });
    if (!words.length) return [];
    sentEl.innerHTML = "";
    var out = [];
    words.forEach(function (w, wi) {
      if (wi > 0) sentEl.appendChild(document.createTextNode(" "));
      var wEl = document.createElement("span");
      wEl.className = "fa-word";
      wEl.textContent = w;
      sentEl.appendChild(wEl);
      out.push(wEl);
    });
    return out;
  }
  function faBuildMap(words, duration) {
    var weights = [], total = 0, i;
    for (i = 0; i < words.length; i++) { var w = faWeight(words[i].textContent); weights.push(w); total += w; }
    var boundaries = [], acc = 0;
    for (i = 0; i < words.length; i++) {
      boundaries.push(total > 0 ? (acc / total) * duration : 0);
      acc += weights[i];
    }
    return { duration: duration, totalWeight: total, weights: weights, boundaries: boundaries };
  }
  function faWordAt(map, t) {
    if (!map || !map.boundaries.length) return -1;
    var idx = 0;
    for (var i = 0; i < map.boundaries.length; i++) {
      if (map.boundaries[i] <= t) idx = i; else break;
    }
    return idx;
  }
  function faUrlFor(unit) {
    var rec = window.LCD_RECORDED || {};
    var e = rec[unit];
    if (!e) return null;
    var key = window.LCDRec ? LCDRec.voiceKey() : "samuel";
    var rel = e[key] || e.samuel;
    return rel ? (window.LCD_AUDIO_CDN || "") + rel : null;
  }

  var faDurations = {}; /* url -> real seconds, from loaded metadata */
  var faSession = null;

  function faPaintBar(s) {
    if (s.barEl) {
      s.barEl.setAttribute("data-state", s.state);
      s.barEl.setAttribute("data-current-word", s.curWord);
      s.barEl.setAttribute("data-audio-time", s.audio && isFinite(s.audio.currentTime) ? String(Math.round(s.audio.currentTime * 100) / 100) : "");
      s.barEl.setAttribute("data-follow-enabled", s.followEnabled ? "1" : "0");
      s.barEl.setAttribute("data-parked", s.parked ? "1" : "");
      s.barEl.setAttribute("data-step", s.idx);
    }
    if (s.onProgress) {
      s.onProgress(s.audio ? (s.audio.currentTime || 0) : 0, s.audio ? (s.audio.duration || 0) : 0);
    }
  }
  function faClearHighlight(s) {
    s.steps.forEach(function (st) {
      (st.words || []).forEach(function (w) { w.classList.remove("fa-word-now", "fa-word-read"); });
    });
    s.curWord = -1;
  }
  function faMarkProgScroll(s) {
    s._progScroll = true;
    if (s._progTimer) clearTimeout(s._progTimer);
    s._progTimer = setTimeout(function () { s._progScroll = false; s._progTimer = null; }, 900);
  }
  function faProgScrollTo(s, y) {
    faMarkProgScroll(s);
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
    faMarkProgScroll(s);
  }
  function faScrollToWord(s, wordEl) {
    if (!wordEl || !s.followEnabled) return;
    var r = wordEl.getBoundingClientRect();
    var reserve = 0;
    try { reserve = s.reserveBottom ? (s.reserveBottom() || 0) : 0; } catch (e) {}
    if (r.top >= window.innerHeight * 0.18 && r.bottom <= window.innerHeight - reserve - 16) return;
    faProgScrollTo(s, window.scrollY + r.top - window.innerHeight * 0.40);
  }
  /* The reader's own scroll wins: any scroll the follow did not
     cause disengages it for the rest of the session. These
     listeners stand idle on every page that loads this file;
     they act only while a follow session is playing. */
  function faUserScroll() {
    if (faSession && faSession.state === "playing" && faSession.followEnabled) {
      faSession.followEnabled = false;
      faPaintBar(faSession);
    }
  }
  window.addEventListener("wheel", faUserScroll, { passive: true });
  window.addEventListener("touchmove", faUserScroll, { passive: true });
  window.addEventListener("scroll", function () {
    if (!faSession || faSession.state !== "playing" || !faSession.followEnabled) return;
    if (faSession._progScroll) {
      if (faSession._progTimer) clearTimeout(faSession._progTimer);
      faSession._progTimer = setTimeout(function () { if (faSession) { faSession._progScroll = false; faSession._progTimer = null; } }, 300);
      return;
    }
    faSession.followEnabled = false;
    faPaintBar(faSession);
  }, { passive: true });

  function faSetCurrentWord(s, step, idx, scroll) {
    if (!step.words || !step.words.length) return;
    if (idx < 0) idx = 0;
    if (idx >= step.words.length) idx = step.words.length - 1;
    s.steps.forEach(function (other, oi) {
      if (other === step) return;
      (other.words || []).forEach(function (w) {
        w.classList.remove("fa-word-now");
        if (oi < s.idx) w.classList.add("fa-word-read"); else w.classList.remove("fa-word-read");
      });
    });
    s.curWord = idx;
    step.words.forEach(function (w, i) {
      if (i < idx) { w.classList.add("fa-word-read"); w.classList.remove("fa-word-now"); }
      else if (i === idx) { w.classList.add("fa-word-now"); w.classList.remove("fa-word-read"); }
      else { w.classList.remove("fa-word-now"); w.classList.remove("fa-word-read"); }
    });
    if (scroll) faScrollToWord(s, step.words[idx]);
    faPaintBar(s);
  }
  function faTeardown(s, clearHL) {
    if (faSession === s) faSession = null;
    s.state = "idle";
    if (s.poll) { clearInterval(s.poll); s.poll = null; }
    if (s._progTimer) { clearTimeout(s._progTimer); s._progTimer = null; }
    if (s.audio) {
      s.audio.onended = null; s.audio.onerror = null;
      s.audio.ontimeupdate = null; s.audio.onloadedmetadata = null;
      try { s.audio.pause(); } catch (e) {}
    }
    if (clearHL) faClearHighlight(s);
    faPaintBar(s);
  }
  function faFinish(s) {
    var onEnd = s.onEnd;
    faTeardown(s, false);
    if (onEnd) onEnd();
  }
  function faAdvance(s) {
    if (faSession !== s) return;
    if (s.poll) { clearInterval(s.poll); s.poll = null; }
    if (s.idx + 1 < s.steps.length) { faPlayStep(s, s.idx + 1); return; }
    faFinish(s);
  }
  function faPlayStep(s, idx) {
    s.idx = idx;
    s.curWord = -1;
    s.parked = false;
    var step = s.steps[idx];
    if (!step || !step.url) { faAdvance(s); return; }
    if (s.onStep) s.onStep(idx);
    if (faDurations[step.url] && step.words && step.words.length && !step._map) {
      step._map = faBuildMap(step.words, faDurations[step.url]);
    }
    var startWord = step.startWord || 0;
    if (step.words && step.words.length) faSetCurrentWord(s, step, startWord, true);
    var audio = s.audio;
    var update = function () {
      if (faSession !== s || s.state !== "playing") return;
      var map = step._map;
      var dur = audio.duration;
      if ((!dur || !isFinite(dur)) && map) dur = map.duration;
      if (map && dur && isFinite(dur)) {
        var wi = faWordAt(map, audio.currentTime || 0);
        if (wi >= 0) {
          if (wi < startWord) wi = startWord;
          if (wi !== s.curWord) faSetCurrentWord(s, step, wi, true);
        }
      }
      faPaintBar(s);
    };
    s.updateFn = update;
    audio.ontimeupdate = update;
    if (s.poll) clearInterval(s.poll);
    s.poll = setInterval(update, 120);
    audio.onended = function () { if (faSession === s) faAdvance(s); };
    audio.onerror = function () { if (faSession === s) faAdvance(s); };
    var begun = false;
    var begin = function () {
      if (begun || faSession !== s || s.state !== "playing") return;
      begun = true;
      var map = step._map;
      if (map && startWord > 0) {
        var off = map.boundaries[startWord] || 0;
        if (off > 0) { try { audio.currentTime = off; } catch (e) {} }
      }
      try { audio.playbackRate = s.rate; } catch (e) {}
      var pr = audio.play();
      if (pr && pr.catch) pr.catch(function () { if (faSession === s) faAdvance(s); });
      faPaintBar(s);
    };
    audio.onloadedmetadata = function () {
      if (faSession !== s) return;
      if (isFinite(audio.duration) && audio.duration > 0) {
        faDurations[step.url] = audio.duration;
        if (step.words && step.words.length) step._map = faBuildMap(step.words, audio.duration);
      }
      begin();
    };
    audio.src = step.url;
    if (!startWord) begin();
    else if (step._map || audio.readyState >= 1) begin();
    else setTimeout(begin, 1500);
    faPaintBar(s);
  }

  window.LCDRecFollow = {
    splitWords: faSplitWords,
    weight: faWeight,
    buildMap: faBuildMap,
    wordAt: faWordAt,
    urlFor: faUrlFor,
    active: function () { return !!faSession; },
    playing: function () { return !!(faSession && faSession.state === "playing"); },
    paused: function () { return !!(faSession && faSession.state === "paused"); },
    followEnabled: function () { return faSession ? faSession.followEnabled : true; },
    stepIndex: function () { return faSession ? faSession.idx : -1; },
    currentTime: function () { return faSession && faSession.audio ? (faSession.audio.currentTime || 0) : 0; },
    duration: function () { return faSession && faSession.audio ? (faSession.audio.duration || 0) : 0; },
    play: function (steps, opts) {
      opts = opts || {};
      var playable = (steps || []).filter(function (st) { return st && st.url; });
      if (!playable.length) return false;
      if (faSession) faTeardown(faSession, true);
      var audio = new Audio();
      audio.preload = "auto";
      faSession = {
        steps: steps, idx: 0, state: "playing", audio: audio,
        rate: opts.rate || 1, followEnabled: true, _progScroll: false,
        _progTimer: null, poll: null, curWord: -1, parked: false,
        barEl: opts.barEl || null, reserveBottom: opts.reserveBottom || null,
        onEnd: opts.onEnd || null, onProgress: opts.onProgress || null,
        onStep: opts.onStep || null, updateFn: null
      };
      faPlayStep(faSession, 0);
      return true;
    },
    pause: function () {
      if (!faSession || faSession.state !== "playing") return;
      faSession.state = "paused";
      try { faSession.audio.pause(); } catch (e) {}
      if (faSession.poll) { clearInterval(faSession.poll); faSession.poll = null; }
      faPaintBar(faSession);
    },
    park: function () {
      if (!faSession) return;
      faSession.parked = true;
      this.pause();
      faPaintBar(faSession);
    },
    resume: function () {
      if (!faSession || faSession.state !== "paused") return;
      var s = faSession;
      s.state = "playing";
      s.parked = false;
      var step = s.steps[s.idx];
      if (step && step._map && (step.startWord || 0) > 0) {
        var off = step._map.boundaries[step.startWord] || 0;
        if (off > 0 && (s.audio.currentTime || 0) < off - 0.25) {
          try { s.audio.currentTime = off; } catch (e) {}
        }
      }
      if (s.updateFn) {
        s.audio.ontimeupdate = s.updateFn;
        if (s.poll) clearInterval(s.poll);
        s.poll = setInterval(s.updateFn, 120);
      }
      try { s.audio.playbackRate = s.rate; } catch (e) {}
      var pr = s.audio.play();
      if (pr && pr.catch) pr.catch(function () {});
      faPaintBar(s);
    },
    stop: function () {
      if (!faSession) return;
      faTeardown(faSession, true);
    },
    setRate: function (rate) {
      if (!faSession) return;
      faSession.rate = rate || 1;
      if (faSession.audio) {
        try { faSession.audio.playbackRate = faSession.rate; } catch (e) {}
      }
    },
    /* Cut steps matching pred out of the steps still to come
       (never the step now sounding); the steps array is the
       caller's own, spliced in place, so the caller's queue
       mirror stays true. */
    removeSteps: function (pred) {
      if (!faSession) return;
      for (var i = faSession.steps.length - 1; i > faSession.idx; i--) {
        if (pred(faSession.steps[i], i)) faSession.steps.splice(i, 1);
      }
    },
    skipCurrent: function () {
      if (!faSession) return false;
      if (faSession.idx + 1 < faSession.steps.length) { faAdvance(faSession); return true; }
      faFinish(faSession);
      return false;
    },
    /* Convenience for pages on the standard manifest: build
       wordless steps from unit ids and play them in order,
       passing over units with no wired recording in silence. */
    playUnits: function (unitIds, opts) {
      var steps = [];
      (unitIds || []).forEach(function (u) {
        var url = faUrlFor(u);
        if (url) steps.push({ unit: u, url: url, words: [], startWord: 0 });
      });
      if (!steps.length) return false;
      return this.play(steps, opts);
    }
  };
})();
