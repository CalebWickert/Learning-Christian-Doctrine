
      /* ================= Follow-along reader: Heaven & Hell and The Confessions =================
         Ported from the Heaven and Hell Solo Study, where it stands proven,
         and built to the ten requirements of the Follow-Along Reader proof
         of concept. The voice file is the reference: every statement unit
         and every open verse in these two studies carries its time offset
         within its block's Samuel recording, built from the recording's
         real duration through the word-weight map (estimated syllables
         plus a small per-word constant, plus punctuation pause allowances:
         comma 0.9, semicolon or colon 1.3, sentence-ending 1.8). The word
         highlight, the selection seeks, and the bottom bar all read from
         that one map. Selecting never starts playback; play from a
         selection (the bottom bar, a Listen pill, the verses pill) calls
         the block's recording and seeks to the selected unit's offset.
         Selecting during playback stops the reading and parks at the
         selection. Re-pressing the Listen that started a reading pauses
         it in place; pressing again resumes at the same word. There is
         no system voice anywhere in these two studies' playback: a block
         or verse with no recording is passed over in the queue, never
         spoken, and a selection standing only on unrecorded content
         moves play to the next recorded block. The reader's own scroll
         disengages the follow for that playback. The other studies,
         Today, Bible, Plans, and You keep the playback they had. */
      var FA_VERSE_UNIT = {
 "Genesis 1:27": "verse-genesis-1-27",
 "Genesis 1:31": "verse-genesis-1-31",
 "Genesis 2:17": "verse-genesis-2-17",
 "Romans 5:12": "verse-romans-5-12",
 "Luke 23:43": "verse-luke-23-43",
 "Philippians 1:23": "verse-philippians-1-23",
 "2 Corinthians 5:8": "verse-2-corinthians-5-8",
 "Luke 16:22–23": "verse-luke-16-22-23",
 "Hebrews 9:27": "verse-hebrews-9-27",
 "Acts 1:11": "verse-acts-1-11",
 "1 Thessalonians 4:16–17": "verse-1-thessalonians-4-16-17",
 "1 Corinthians 15:42–44": "verse-1-corinthians-15-42-44",
 "John 5:28–29": "verse-john-5-28-29",
 "Philippians 3:21": "verse-philippians-3-21",
 "Revelation 20:11–12": "verse-revelation-20-11-12",
 "Matthew 25:31–32": "verse-matthew-25-31-32",
 "2 Corinthians 5:10": "verse-2-corinthians-5-10",
 "Romans 8:1": "verse-romans-8-1",
 "Ecclesiastes 12:14": "verse-ecclesiastes-12-14",
 "Matthew 25:41": "verse-matthew-25-41",
 "Matthew 25:46": "verse-matthew-25-46",
 "Mark 9:48": "verse-mark-9-48",
 "2 Thessalonians 1:9": "verse-2-thessalonians-1-9",
 "Revelation 20:14–15": "verse-revelation-20-14-15",
 "Ezekiel 33:11": "verse-ezekiel-33-11",
 "Isaiah 65:17": "verse-isaiah-65-17",
 "2 Peter 3:13": "verse-2-peter-3-13",
 "Revelation 21:1–4": "verse-revelation-21-1-4",
 "Revelation 21:5": "verse-revelation-21-5",
 "Romans 8:21": "verse-romans-8-21",
 "Revelation 22:3–5": "verse-revelation-22-3-5",
 "1 Corinthians 13:12": "verse-1-corinthians-13-12",
 "Psalm 16:11": "verse-psalms-16-11",
 "Matthew 8:11": "verse-matthew-8-11",
 "Colossians 3:1–2": "verse-colossians-3-1-2",
 "Genesis 2:7": "verse-genesis-2-7",
 "Genesis 3:19": "verse-genesis-3-19",
 "Romans 6:23": "verse-romans-6-23",
 "Genesis 3:15": "verse-genesis-3-15",
 "Ecclesiastes 12:7": "verse-ecclesiastes-12-7",
 "2 Corinthians 6:2": "verse-2-corinthians-6-2",
 "Daniel 12:2": "verse-daniel-12-2",
 "Acts 24:15": "verse-acts-24-15",
 "Acts 17:31": "verse-acts-17-31",
 "Matthew 12:36": "verse-matthew-12-36",
 "Revelation 14:11": "verse-revelation-14-11",
 "Revelation 20:10": "verse-revelation-20-10",
 "Isaiah 59:2": "verse-isaiah-59-2",
 "Acts 3:21": "verse-acts-3-21",
 "Isaiah 25:8": "verse-isaiah-25-8",
 "Luke 24:39": "verse-luke-24-39",
 "Job 19:26–27": "verse-job-19-26-27",
 "1 John 3:2": "verse-1-john-3-2",
 "1 Corinthians 15:22": "verse-1-corinthians-15-22",
 "Revelation 6:9–10": "verse-revelation-6-9-10",
 "Luke 16:26": "verse-luke-16-26",
 "John 14:3": "verse-john-14-3",
 "1 Corinthians 15:52–53": "verse-1-corinthians-15-52-53",
 "1 Corinthians 3:14–15": "verse-1-corinthians-3-14-15",
 "John 5:24": "verse-john-5-24",
 "Isaiah 65:21–22": "verse-isaiah-65-21-22",
 "2 Corinthians 4:17–18": "verse-2-corinthians-4-17-18",
 "Matthew 6:20": "verse-matthew-6-20"
};
      /* The nine Heaven & Hell verse recordings made on Dec 24, 2026 from
         the study's displayed text stand in the organized audio library
         (~/workspace/audio-library/catalog.json) under these unit ids and
         the standing samuel/<unit>.mp3 form. They are wired here so all
         63 verses resolve; until the files stand on the streaming branch
         with the new repository, a press on one of them is passed over
         by the player's error path, like any file that fails to load. */
      var FA_EXTRA = {
        "verse-luke-16-22-23": "samuel/verse-luke-16-22-23.mp3",
        "verse-1-thessalonians-4-16-17": "samuel/verse-1-thessalonians-4-16-17.mp3",
        "verse-revelation-20-11-12": "samuel/verse-revelation-20-11-12.mp3",
        "verse-revelation-21-1-4": "samuel/verse-revelation-21-1-4.mp3",
        "verse-1-corinthians-15-52-53": "samuel/verse-1-corinthians-15-52-53.mp3",
        "verse-1-corinthians-3-14-15": "samuel/verse-1-corinthians-3-14-15.mp3",
        "verse-isaiah-65-21-22": "samuel/verse-isaiah-65-21-22.mp3",
        "verse-2-corinthians-4-17-18": "samuel/verse-2-corinthians-4-17-18.mp3",
        "verse-matthew-6-20": "samuel/verse-matthew-6-20.mp3"
      };
      function faRecPath(unit) {
        if (!unit) return null;
        var rec = window.LCD_RECORDED || {};
        var e = rec[unit];
        if (e && e.samuel) return LCD_AUDIO_CDN + e.samuel;
        if (FA_EXTRA[unit]) return LCD_AUDIO_CDN + FA_EXTRA[unit];
        return null;
      }
      function faRecorded(unit) { return !!faRecPath(unit); }

      /* ---------- Word timing weight: syllables + punctuation pauses ---------- */
      function faSyllables(word) {
        var w = String(word).toLowerCase().replace(/[^a-z]/g, "");
        if (!w) return 1;
        if (w.length <= 3) return 1;
        var groups = w.match(/[aeiouy]+/g);
        var n = groups ? groups.length : 1;
        if (/[^aeiouy]e$/.test(w)) n--;
        if (/[^aeiouy]le$/.test(w) && w.length > 3) n++;
        if (n < 1) n = 1;
        return n;
      }
      function faPauseAllowance(word) {
        var w = String(word).replace(/["'\u2019\u201d)\]]+$/, "");
        var last = w.charAt(w.length - 1);
        if (last === ",") return 0.9;
        if (last === ";" || last === ":") return 1.3;
        if (last === "." || last === "!" || last === "?") return 1.8;
        return 0;
      }
      function faWordWeight(word) { return faSyllables(word) + 0.35 + faPauseAllowance(word); }

      /* ---------- Statement units: sentences grouped by meaning, one to
         three sentences, never more than four (the solo study's grouping,
         carried over unchanged) ---------- */
      var FA_OPEN_STRONG = { "and": 1, "but": 1, "for": 1, "nor": 1, "or": 1, "yet": 1, "so": 1 };
      var FA_OPEN_LINK = { "therefore": 1, "thus": 1, "hence": 1, "consequently": 1, "moreover": 1, "furthermore": 1, "however": 1, "nevertheless": 1, "nonetheless": 1, "still": 1, "indeed": 1, "instead": 1, "rather": 1, "meanwhile": 1, "finally": 1, "then": 1 };
      var FA_OPEN_REF = { "it": 1, "this": 1, "that": 1, "these": 1, "those": 1, "he": 1, "she": 1, "they": 1, "his": 1, "her": 1, "their": 1, "its": 1, "such": 1 };
      function faUnitJointCost(prev, next) {
        var cost = 0;
        var open = next.replace(/^[\u201C\u2018"'(]+/, "");
        var m = open.match(/^([A-Za-z]+)/);
        var w = m ? m[1].toLowerCase() : "";
        var m2 = open.match(/^[A-Za-z]+[\s,]+([A-Za-z]+)/);
        var w2 = m2 ? m2[1].toLowerCase() : "";
        if (FA_OPEN_STRONG[w]) cost += 8;
        else if (FA_OPEN_LINK[w]) cost += 6;
        else if (FA_OPEN_REF[w]) cost += 5;
        if ((w === "in" && (w2 === "fact" || w2 === "other" || w2 === "this")) ||
            (w === "that" && w2 === "is") ||
            (w === "for" && (w2 === "example" || w2 === "instance")) ||
            (w === "as" && w2 === "a") ||
            (w === "by" && w2 === "contrast") ||
            (w === "on" && w2 === "the") ||
            (w === "even" && w2 === "so") ||
            (w === "after" && w2 === "all")) cost += 6;
        if (/[:;]\s*$/.test(prev)) cost += 8;
        var words = open.split(/\s+/).filter(function (x) { return x.length; });
        if (words.length <= 6) cost += 3;
        return cost;
      }
      function faGroupStatements(sentences) {
        var n = sentences.length;
        if (n <= 1) return sentences.length ? [sentences.slice()] : [];
        var sizeCost = [0, 1.2, 0, 0, 2.5];
        var joint = [];
        for (var i = 0; i < n - 1; i++) joint.push(faUnitJointCost(sentences[i], sentences[i + 1]));
        var dp = [0], back = [-1];
        for (var end = 1; end <= n; end++) {
          dp[end] = Infinity; back[end] = -1;
          for (var size = 1; size <= 4 && size <= end; size++) {
            var start = end - size;
            var cost = dp[start] + sizeCost[size] + 0.15 + (start > 0 ? joint[start - 1] : 0);
            if (cost < dp[end]) { dp[end] = cost; back[end] = start; }
          }
        }
        var units = [], e = n;
        while (e > 0) { var s = back[e]; units.unshift(sentences.slice(s, e)); e = s; }
        return units;
      }

      /* ---------- Text preparation: statement units over the page's own
         sentence spans. Blocks already segmented by the page's selection
         layer keep their spans; a block the selection layer never reached
         (a study home dropdown, a Context pane, a Confession block, an
         opened verse, a part summary, the closing prayer) is segmented
         here through the same makeSelectable, so its statement units
         carry the page's own selection, with Copy and Note on the
         selection bar, in the same store as every other note. ---------- */
      function faSplitWords(span) {
        var existing = span.querySelectorAll(".fa-word");
        if (existing.length) return Array.prototype.slice.call(existing);
        var text = span.textContent;
        var words = text.split(/\s+/).filter(function (w) { return w.length; });
        if (!words.length) return [];
        span.innerHTML = "";
        var out = [];
        words.forEach(function (w, wi) {
          if (wi > 0) span.appendChild(document.createTextNode(" "));
          var wEl = document.createElement("span");
          wEl.className = "fa-word";
          wEl.textContent = w;
          span.appendChild(wEl);
          out.push(wEl);
        });
        return out;
      }
      function faPrepareRaw(root, meta) {
        if (!root) return;
        if (root.querySelector(".sent")) return;
        if (root.getAttribute("data-fa-raw") === "1") return;
        root.setAttribute("data-fa-raw", "1");
        makeSelectable(root, meta);
      }
      function faModel(spans, meta) {
        var m = {
          key: meta.key, unit: (meta.unit && faRecorded(meta.unit)) ? meta.unit : null,
          rawUnit: meta.unit || null, label: meta.label || "",
          pill: meta.pill || null, detailsEl: meta.detailsEl || null,
          kind: meta.kind || "", isVerse: !!meta.isVerse,
          secIdx: meta.secIdx != null ? meta.secIdx : -1,
          ref: meta.ref || null, el: meta.el || null,
          units: [], wordList: [], totalWords: 0
        };
        /* Group the spans' sentences into statement units, paragraph by paragraph. */
        var paras = [], curPara = null, curSpans = null;
        spans.forEach(function (span) {
          var p = span.closest("p") || span.parentElement;
          if (p !== curPara) { curPara = p; curSpans = []; paras.push(curSpans); }
          curSpans.push(span);
        });
        paras.forEach(function (pspans) {
          var texts = pspans.map(function (s) { return s.textContent; });
          var groups = faGroupStatements(texts);
          var at = 0;
          groups.forEach(function (g) {
            var els = pspans.slice(at, at + g.length); at += g.length;
            var rec = { els: els, wordEls: [], words: 0, wordStart: m.wordList.length, el: els[0] };
            els.forEach(function (span) {
              var wEls = faSplitWords(span);
              wEls.forEach(function (wEl) {
                rec.wordEls.push(wEl);
                m.wordList.push({ el: wEl, unitIdx: m.units.length, weight: faWordWeight(wEl.textContent), block: m });
              });
              rec.words += Math.max(1, wEls.length);
            });
            rec.wordCount = rec.wordEls.length;
            m.units.push(rec);
            m.totalWords += rec.words;
          });
        });
        if (!m.el && m.units.length) m.el = m.units[0].el;
        return m;
      }
      function faSpansIn(root, excludeVersePanels) {
        if (!root) return [];
        var out = [];
        Array.prototype.forEach.call(root.querySelectorAll(".sent"), function (s) {
          if (excludeVersePanels && s.closest(".inline-verse")) return;
          out.push(s);
        });
        return out;
      }

      /* ---------- The blocks of the page now showing ---------- */
      var faPage = null;
      var faSpanMap = new Map();
      function faRegisterPage(page) {
        faSpanMap = new Map();
        page.main.concat(page.verses).forEach(function (b) {
          b.units.forEach(function (u, ui) {
            u.els.forEach(function (span) { faSpanMap.set(span, { block: b, unitIdx: ui }); });
          });
        });
        faPage = page;
      }
      function faView() {
        var v = (typeof currentViewName !== "undefined") ? currentViewName : null;
        if (v === "heaven" || v === "heavenpart" || v === "doc" || v === "fec" || v === "gdoc" || v === "sermon" || v === "reading" || v === "docs") return v;
        return null;
      }
      function faActiveTab(viewEl, attr) {
        if (!viewEl) return "";
        var t = viewEl.querySelector("[" + attr + "].on");
        return t ? t.getAttribute(attr) : "";
      }
      function faHeavenNum() {
        var tag = el("heavenPartTag");
        var m = tag ? (tag.textContent || "").match(/Part (\d+)/) : null;
        return m ? parseInt(m[1], 10) : 1;
      }
      function faPageKey() {
        var v = faView();
        if (!v) return "";
        if (v === "heaven") return "heaven";
        if (v === "heavenpart") return "heavenpart:" + faHeavenNum();
        if (v === "doc") return "doc:" + currentChapter + ":" + currentDocTab;
        if (v === "fec") return "fec:" + faActiveTab(el("view-fec"), "data-ftab");
        if (v === "gdoc") return "gdoc:" + gdocCurrentId + ":" + faActiveTab(el("view-gdoc"), "data-gtab");
        if (v === "sermon") return "sermon:" + ((typeof sermonCurrentSlug !== "undefined" && sermonCurrentSlug) || "");
        if (v === "reading") return "reading:" + ((typeof currentReadingTitle !== "undefined" && currentReadingTitle) || "");
        if (v === "docs") return "docs";
        return v;
      }
      function faSignature() {
        var v = faView();
        if (!v) return "";
        var view = el("view-" + v);
        if (!view) return "";
        var refs = [];
        view.querySelectorAll("[data-hpanel-ref], [data-entry-ref], [data-fclose]").forEach(function (p) {
          refs.push(p.getAttribute("data-hpanel-ref") || p.getAttribute("data-entry-ref") || p.getAttribute("data-fclose"));
        });
        var active = view.querySelector(".doc-pane.active, .study-pane.active");
        return faPageKey() + "|" + refs.join(",") + "|" + (active ? active.querySelectorAll(".sent").length : view.querySelectorAll(".sent").length);
      }
      function faDefaultLabel() {
        var v = faView();
        if (v === "heaven") return "Heaven & Hell";
        if (v === "heavenpart") return "Heaven & Hell \u00B7 Part " + faHeavenNum();
        if (v === "doc") return currentChapter === 0 ? "Westminster Confession \u00B7 Introduction" : "Westminster Confession \u00B7 Chapter " + currentChapter;
        if (v === "fec") return "Statement of Faith";
        if (v === "gdoc") return (typeof gdocCurrentTitle !== "undefined" && gdocCurrentTitle) || "The Confessions";
        if (v === "sermon") return "Historical Preaching";
        if (v === "docs") return "Confessions";
        if (v === "reading") return (typeof currentReadingTitle !== "undefined" && currentReadingTitle) || "Reading";
        return "";
      }

      function faBuildHeaven() {
        var main = [];
        el("view-heaven").querySelectorAll("details.drop-sec").forEach(function (det) {
          var dTitle = det.querySelector(".d-title");
          var unit = dTitle && dTitle.textContent.trim() === "Introduction" ? "heaven-intro" : "heaven-context";
          var label = unit === "heaven-context" ? "Context" : "Introduction";
          var root = det.querySelector(".prose");
          faPrepareRaw(root, {
            key: "fa-" + unit, refLabel: "Heaven & Hell \u00B7 " + label,
            text: root ? root.textContent.replace(/\s+/g, " ").trim() : "",
            cite: "Heaven & Hell: " + label, source: "Heaven & Hell \u00B7 " + label,
            study: "Heaven & Hell", topics: []
          });
          main.push(faModel(faSpansIn(root, false), {
            key: "heaven-" + label, unit: unit, label: label, pill: null,
            detailsEl: det, kind: unit === "heaven-context" ? "context" : "intro", el: det
          }));
        });
        return { main: main, verses: [] };
      }
      function faBuildHeavenPart() {
        var num = faHeavenNum();
        var part = HEAVEN[num - 1];
        var main = [], verses = [];
        if (!part) return { main: main, verses: verses };
        var topics = (HEAVEN_TOPICS[part.id] || []).slice();
        var sumRoot = el("heavenPartSummary");
        faPrepareRaw(sumRoot, {
          key: "fa-hh-sum-" + part.id, refLabel: "Heaven & Hell, Part " + num + " \u00B7 " + part.title,
          text: part.summary, cite: "Heaven & Hell: Part " + num,
          source: "Heaven & Hell \u00B7 Part " + num + " \u00B7 " + part.title,
          study: "Heaven & Hell", topics: topics
        });
        main.push(faModel(faSpansIn(sumRoot, false), {
          key: "hh-summary-" + num, unit: null, label: "Part " + num + " \u00B7 Summary",
          kind: "summary", el: sumRoot
        }));
        var secs = el("heavenSections").querySelectorAll(".heaven-sec");
        Array.prototype.forEach.call(secs, function (sec, i) {
          var t = part.teaching[i];
          if (!t) return;
          var body = sec.querySelector(".teach-body");
          var teachSpans = [];
          if (body) Array.prototype.forEach.call(body.children, function (ch) {
            if (ch.tagName === "P") teachSpans = teachSpans.concat(faSpansIn(ch, false));
          });
          main.push(faModel(teachSpans, {
            key: "heaven-" + num + "-" + (i + 1), unit: "heaven-" + num + "-" + (i + 1),
            label: "Section " + (i + 1) + " \u00B7 " + t.h, pill: null,
            detailsEl: sec, kind: "teach", secIdx: i, el: sec
          }));
          var refsBlock = sec.querySelector(".refs-block");
          if (refsBlock) {
            var vpill = refsBlock.querySelector(".verses-play-all");
            refsBlock.querySelectorAll("[data-hpanel-ref]").forEach(function (panel) {
              var ref = panel.getAttribute("data-hpanel-ref");
              var vtext = panel.querySelector(".v-text");
              faPrepareRaw(vtext, {
                key: "fa-hv-" + ref, refLabel: ref,
                text: vtext ? vtext.textContent.replace(/\s+/g, " ").trim() : "",
                cite: shortRef(ref), source: "Bible \u00B7 " + ref + " \u00B7 World English Bible",
                study: "Heaven & Hell", topics: topics
              });
              var vu = FA_VERSE_UNIT[ref] || null;
              verses.push(faModel(faSpansIn(vtext, false), {
                key: "hv-" + ref, unit: vu, label: "Section " + (i + 1) + " \u00B7 " + shortRef(ref),
                pill: vpill, detailsEl: sec, kind: "verse", isVerse: true, secIdx: i, ref: ref, el: panel
              }));
            });
          }
          var conf = HEAVEN_CONF[part.id + "-" + (i + 1)];
          var cblock = sec.querySelector(".conf-block");
          if (conf && cblock) {
            var ctext = cblock.querySelector(".conf-text");
            faPrepareRaw(ctext, {
              key: "fa-hh-conf-" + part.id + "-" + (i + 1),
              refLabel: "Heaven & Hell, Part " + num + " \u00B7 " + t.h + " \u00B7 The Confession",
              text: conf.text, cite: conf.cite,
              source: "Heaven & Hell \u00B7 Part " + num + " \u00B7 " + t.h + " \u00B7 The Confession",
              study: "Heaven & Hell", topics: topics
            });
            var cpill = cblock.querySelector(".conf-play");
            main.push(faModel(faSpansIn(ctext, false), {
              key: "hh-conf-" + num + "-" + (i + 1),
              unit: cpill ? cpill.getAttribute("data-unit") : (HEAVEN_CONF_AUDIO[part.id + "-" + (i + 1)] || null),
              label: "Section " + (i + 1) + " \u00B7 The Confession", pill: cpill,
              detailsEl: sec, kind: "conf", secIdx: i, el: cblock
            }));
          }
        });
        var prayer = el("heavenPrayer");
        faPrepareRaw(prayer, {
          key: "fa-hh-prayer-" + part.id, refLabel: "Heaven & Hell, Part " + num + " \u00B7 Closing prayer",
          text: part.prayer, cite: "Heaven & Hell: Part " + num,
          source: "Heaven & Hell \u00B7 Part " + num + " \u00B7 Closing prayer",
          study: "Heaven & Hell", topics: topics
        });
        main.push(faModel(faSpansIn(prayer, false), {
          key: "hh-prayer-" + num, unit: null, label: "Closing Prayer", kind: "prayer",
          el: prayer ? (prayer.closest(".card") || prayer) : null
        }));
        return { main: main, verses: verses };
      }
      function faVerseBlock(panel, ref, secIdx, pill, studyName) {
        var vtext = panel.querySelector(".v-text");
        faPrepareRaw(vtext, {
          key: "fa-v-" + studyName + "-" + ref, refLabel: ref,
          text: vtext ? vtext.textContent.replace(/\s+/g, " ").trim() : "",
          cite: shortRef(ref), source: "Bible \u00B7 " + ref + " \u00B7 World English Bible",
          study: studyName, topics: []
        });
        var unit = verseUnitId(ref);
        return faModel(faSpansIn(vtext, false), {
          key: "v-" + ref, unit: unit, label: shortRef(ref), pill: pill,
          kind: "verse", isVerse: true, secIdx: secIdx, ref: ref, el: panel
        });
      }
      function faBuildDoc() {
        var main = [], verses = [];
        var view = el("view-doc");
        var pane = view.querySelector(".doc-pane.active");
        if (!pane || currentDocTab === "resources") return { main: main, verses: verses };
        var ch = currentChapter;
        if (currentDocTab === "context") {
          var unit = ch === 0 ? "wcf-intro-context" : "wcf-context-" + pad2(ch);
          faPrepareRaw(pane, {
            key: "fa-wcf-ctx-" + ch, refLabel: ch === 0 ? "Introduction \u00B7 Context" : "Westminster Confession, Chapter " + ch + " \u00B7 Context",
            text: pane.textContent.replace(/\s+/g, " ").trim(),
            cite: ch === 0 ? "Westminster Confession: Introduction" : "Westminster Confession: Ch. " + ch,
            source: ch === 0 ? "Westminster Confession of Faith \u00B7 Introduction by John Macpherson \u00B7 Context" : "Westminster Confession of Faith \u00B7 Chapter " + ch + " \u00B7 Context",
            study: "Westminster Confession", topics: []
          });
          main.push(faModel(faSpansIn(pane, true), {
            key: "wcf-context-" + ch, unit: unit, label: "Context", kind: "context", el: pane
          }));
          return { main: main, verses: verses };
        }
        if (currentDocTab === "reading") {
          if (ch > 0) {
            main.push(faModel(faSpansIn(pane, true), {
              key: "wcf-reading-" + ch, unit: "wcf-reading-" + pad2(ch),
              label: "Chapter " + ch, kind: "reading", el: pane
            }));
          } else {
            pane.querySelectorAll('section[id^="fr-sec-"]').forEach(function (sEl, idx) {
              var part = WCF_INTRO[idx];
              if (!part) return;
              main.push(faModel(faSpansIn(sEl, true), {
                key: "intro-reading-" + part.id, unit: "intro-reading-" + part.id,
                label: "Introduction \u00B7 Chapter " + part.ch + ", Part " + part.n, kind: "reading", el: sEl
              }));
            });
          }
          return { main: main, verses: verses };
        }
        if (currentDocTab === "breakdown") {
          if (ch > 0) {
            var spans = [];
            pane.querySelectorAll(".point").forEach(function (pt) { spans = spans.concat(faSpansIn(pt, true)); });
            main.push(faModel(spans, {
              key: "wcf-breakdown-" + ch, unit: "wcf-breakdown-" + pad2(ch),
              label: "Chapter " + ch + " \u00B7 Breakdown", kind: "breakdown", el: pane
            }));
          } else {
            pane.querySelectorAll(".point").forEach(function (pt, idx) {
              var part = WCF_INTRO[idx];
              if (!part) return;
              main.push(faModel(faSpansIn(pt, true), {
                key: "intro-breakdown-" + part.id,
                unit: INTRO_BD_POINTS[part.id] ? "intro-breakdown-" + part.id : null,
                label: "Introduction \u00B7 Chapter " + part.ch + ", Part " + part.n + " \u00B7 Breakdown",
                kind: "breakdown", el: pt
              }));
            });
          }
          pane.querySelectorAll("[data-entry-ref]").forEach(function (entry) {
            var ref = entry.getAttribute("data-entry-ref");
            var wrap = entry.closest(".inline-verse");
            var pt = entry.closest(".point");
            var sec = pt ? Array.prototype.indexOf.call(pane.querySelectorAll(".point"), pt) : -1;
            verses.push(faVerseBlock(entry, ref, sec, wrap ? wrap.querySelector(".verses-play-all") : null, "Westminster Confession"));
          });
          return { main: main, verses: verses };
        }
        return { main: main, verses: verses };
      }
      function faBuildFec() {
        var main = [], verses = [];
        var view = el("view-fec");
        var pane = view.querySelector(".doc-pane.active");
        if (!pane) return { main: main, verses: verses };
        if (pane.id === "fec-pane-context") {
          faPrepareRaw(pane, {
            key: "fa-fec-ctx", refLabel: "FEC Articles of Faith \u00B7 Context",
            text: pane.textContent.replace(/\s+/g, " ").trim(),
            cite: "FEC Articles of Faith", source: "FEC Articles of Faith \u00B7 Context",
            study: "FEC Statement of Faith", topics: []
          });
          main.push(faModel(faSpansIn(pane, true), {
            key: "fec-context", unit: "fec-context", label: "Context", kind: "context", el: pane
          }));
          return { main: main, verses: verses };
        }
        if (pane.id === "fec-pane-resources") return { main: main, verses: verses };
        var isReading = pane.id === "fec-pane-reading";
        var groups = {}, order = [];
        var children = Array.prototype.slice.call(pane.children);
        var curAi = -1;
        children.forEach(function (chEl) {
          var hm = (chEl.id || "").match(/^fec-(?:rd|bd)-art-(\d+)$/);
          if (hm) { curAi = parseInt(hm[1], 10); return; }
          if (curAi < 0) return;
          var spans = [];
          if (isReading && chEl.classList.contains("fec-read-unit")) spans = faSpansIn(chEl, true);
          else if (!isReading && chEl.classList.contains("bd-point")) spans = faSpansIn(chEl, true);
          if (spans.length) {
            if (!groups[curAi]) { groups[curAi] = []; order.push(curAi); }
            groups[curAi] = groups[curAi].concat(spans);
          }
        });
        order.forEach(function (ai) {
          main.push(faModel(groups[ai], {
            key: (isReading ? "fec-reading-" : "fec-breakdown-") + (ai + 1),
            unit: (isReading ? "fec-reading-" : "fec-breakdown-") + pad2(ai + 1),
            label: FEC_ARTICLES[ai] ? FEC_ARTICLES[ai].a : "Article " + (ai + 1),
            kind: isReading ? "reading" : "breakdown", el: pane
          }));
        });
        if (!isReading) {
          pane.querySelectorAll("[data-fclose]").forEach(function (xb) {
            var panel = xb.closest(".inline-verse");
            if (!panel) return;
            var ref = xb.getAttribute("data-fclose");
            var card = xb.closest(".bd-point");
            var sec = card ? Array.prototype.indexOf.call(pane.querySelectorAll(".bd-point"), card) : -1;
            var slot = panel.parentElement;
            var vb = faVerseBlock(panel, ref, sec, slot ? slot.querySelector(".verses-play-all") : null, "FEC Statement of Faith");
            if (typeof FEC_QUOTES !== "undefined" && FEC_QUOTES[ref]) vb.unit = null;
            verses.push(vb);
          });
        }
        return { main: main, verses: verses };
      }
      function faBuildGdoc() {
        var main = [], verses = [];
        var id = gdocCurrentId;
        if (!id || typeof GDOC_DATA === "undefined" || !GDOC_DATA.meta[id]) return { main: main, verses: verses };
        var meta = GDOC_DATA.meta[id];
        var view = el("view-gdoc");
        var pane = view.querySelector(".doc-pane.active");
        if (!pane) return { main: main, verses: verses };
        if (pane.id === "gdoc-pane-context") {
          faPrepareRaw(pane, {
            key: "fa-gdoc-ctx-" + id, refLabel: meta.title + " \u00B7 Context",
            text: pane.textContent.replace(/\s+/g, " ").trim(),
            cite: meta.cite || meta.title, source: meta.title + " \u00B7 Context",
            study: gdocStudyName(id), topics: []
          });
          main.push(faModel(faSpansIn(pane, true), {
            key: "gdoc-context-" + id, unit: "gdoc-" + id + "-context",
            label: meta.title + " \u00B7 Context", kind: "context", el: pane
          }));
          return { main: main, verses: verses };
        }
        if (pane.id === "gdoc-pane-resources") return { main: main, verses: verses };
        var unitsCache = (typeof gdocUnitsCache !== "undefined" && gdocUnitsCache[id]) || [];
        if (pane.id === "gdoc-pane-reading") {
          var special = meta.mode === "chalcedon" || meta.mode === "creed-apostles" || meta.mode === "creed-nicene" || meta.mode === "creed-athanasian";
          if (special) {
            var ids = (typeof gdocUnitIds === "function") ? gdocUnitIds() : null;
            main.push(faModel(faSpansIn(pane, true), {
              key: "gdoc-reading-" + id, unit: ids && ids.length ? ids[0] : null,
              label: meta.title, kind: "reading", el: pane
            }));
          } else {
            pane.querySelectorAll('section[id^="gdoc-unit-"]').forEach(function (sEl, ui) {
              var u = unitsCache[ui];
              main.push(faModel(faSpansIn(sEl, true), {
                key: "gdoc-reading-" + id + "-" + (ui + 1), unit: "gdoc-" + id + "-reading-" + pad3(ui + 1),
                label: meta.title + (u && u.heading ? " \u00B7 " + u.heading : ""), kind: "reading", el: sEl
              }));
            });
          }
          return { main: main, verses: verses };
        }
        if (pane.id === "gdoc-pane-breakdown") {
          pane.querySelectorAll(".point").forEach(function (pt, ui) {
            main.push(faModel(faSpansIn(pt, true), {
              key: "gdoc-breakdown-" + id + "-" + (ui + 1), unit: "gdoc-" + id + "-breakdown-" + pad3(ui + 1),
              label: meta.title + " \u00B7 Breakdown " + (ui + 1), kind: "breakdown", el: pt
            }));
            pt.querySelectorAll("[data-entry-ref]").forEach(function (entry) {
              var ref = entry.getAttribute("data-entry-ref");
              var wrap = entry.closest(".inline-verse");
              verses.push(faVerseBlock(entry, ref, ui, wrap ? wrap.querySelector(".verses-play-all") : null, "The Confessions"));
            });
          });
          return { main: main, verses: verses };
        }
        return { main: main, verses: verses };
      }
      function faBuildPage() {
        var v = faView();
        if (v === "heaven") return faBuildHeaven();
        if (v === "heavenpart") return faBuildHeavenPart();
        if (v === "doc") return faBuildDoc();
        if (v === "fec") return faBuildFec();
        if (v === "gdoc") return faBuildGdoc();
        if (v === "sermon") return faBuildSermon();
        if (v === "reading") return faBuildReading();
        if (v === "docs") return faBuildDocsHome();
        return { main: [], verses: [] };
      }

      /* ---------- The timing map and the bottom bar ---------- */
      var FA_WPS = 2.55;
      var faPlayer = {
        audio: new Audio(), steps: [], si: -1, state: "idle", session: 0,
        durations: {}, progressTimer: null, wordPollTimer: null,
        curUnit: -1, curBlock: null, curWord: -1, curWordBlock: null,
        parkedBlock: null, parkedUnit: -1,
        followEnabled: true, _progScroll: false, _progTimer: null, _frozenElapsed: 0,
        originBlock: null, originKey: null, queueStartBlock: null
      };
      faPlayer.audio.setAttribute("preload", "auto");
      function faBlockDuration(b) {
        if (b.unit && faPlayer.durations[b.unit]) return faPlayer.durations[b.unit];
        return Math.max(1, (b.totalWords || 0) / FA_WPS);
      }
      function faWordStartIndex(block, unitIdx) {
        if (!block.units[unitIdx]) return 0;
        return block.units[unitIdx].wordStart || 0;
      }
      function faTotalWeight(block, fromUnit) {
        var start = fromUnit ? faWordStartIndex(block, fromUnit) : 0, tot = 0;
        for (var i = start; i < (block.wordList || []).length; i++) tot += block.wordList[i].weight;
        return tot || 1;
      }
      function faUnitStartTime(block, unitIdx) {
        if (!block || !block.wordList || !block.wordList.length || !unitIdx) return 0;
        var dur = block.unit ? faPlayer.durations[block.unit] : null;
        if (!dur || !isFinite(dur)) dur = faBlockDuration(block);
        var total = faTotalWeight(block, 0);
        var start = faWordStartIndex(block, unitIdx), before = 0;
        for (var i = 0; i < start && i < block.wordList.length; i++) before += block.wordList[i].weight;
        return (before / total) * dur;
      }
      function faSeekOffset(step) { return step.fromUnit ? faUnitStartTime(step.block, step.fromUnit) : 0; }
      function faStepWords(step) {
        var w = 0;
        for (var i = step.fromUnit; i < step.block.units.length; i++) w += step.block.units[i].words;
        return w;
      }
      function faStepDuration(step) {
        if (step.mode === "audio" && faPlayer.durations[step.block.unit]) {
          return Math.max(0.1, faPlayer.durations[step.block.unit] - faSeekOffset(step));
        }
        return Math.max(1, faStepWords(step) / FA_WPS);
      }
      function faConfBlockFor(secIdx) {
        if (!faPage) return null;
        var found = null;
        faPage.main.forEach(function (b) { if (b.kind === "conf" && b.secIdx === secIdx) found = b; });
        return found;
      }
      function faPageTotal() {
        if (!faPage) return 0;
        var t = 0;
        faPage.main.forEach(function (b) { t += faBlockDuration(b); });
        return t;
      }
      function faPageOffsetForBlock(block) {
        if (!faPage || !block) return 0;
        if (block.isVerse) {
          var conf = faConfBlockFor(block.secIdx);
          if (conf && conf !== block) block = conf;
          else {
            /* In a Breakdown pane the verses hold no span of the bar of
               their own; their place reads as the pane block's offset. */
            var host = faPage.main[faPage.main.length - 1];
            if (host) block = host;
          }
        }
        var t = 0;
        for (var i = 0; i < faPage.main.length; i++) { if (faPage.main[i] === block) break; t += faBlockDuration(faPage.main[i]); }
        return t;
      }
      function faBlockWordsBefore(block, fromUnit) {
        var w = 0;
        for (var i = 0; i < fromUnit && i < block.units.length; i++) w += block.units[i].words;
        return w;
      }
      function faPageOffsetForUnit(block, unitIdx) {
        if (!block) return 0;
        if (block.isVerse) return faPageOffsetForBlock(block);
        var base = faPageOffsetForBlock(block);
        if (!unitIdx || unitIdx < 0) return base;
        var totalW = block.totalWords || 0;
        if (!totalW) return base;
        return base + (faBlockWordsBefore(block, unitIdx) / totalW) * faBlockDuration(block);
      }
      function faPageOffsetForStep(step) {
        var base = faPageOffsetForBlock(step.block);
        if (!step.fromUnit || step.block.isVerse) return base;
        var totalW = step.block.totalWords || 0;
        if (!totalW) return base;
        return base + (faBlockWordsBefore(step.block, step.fromUnit) / totalW) * faBlockDuration(step.block);
      }
      function faStepElapsed(step) {
        if (faPlayer.state === "idle" || faPlayer.steps[faPlayer.si] !== step) return faStepDuration(step);
        return Math.max(0, Math.min((faPlayer.audio.currentTime || 0) - faSeekOffset(step), faStepDuration(step)));
      }
      function faPageElapsed() {
        if (!faPlayer.steps.length || faPlayer.si < 0 || !faPlayer.steps[faPlayer.si]) return 0;
        var step = faPlayer.steps[faPlayer.si];
        return faPageOffsetForStep(step) + faStepElapsed(step);
      }
      function faFmtTime(s) {
        s = Math.max(0, Math.round(s));
        return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
      }
      function faSetBtnIcon(btn, playing) {
        if (!btn) return;
        var p = btn.querySelector(".ic-play"), q = btn.querySelector(".ic-pause");
        if (p) p.style.display = playing ? "none" : "";
        if (q) q.style.display = playing ? "" : "none";
        btn.setAttribute("aria-label", playing ? "Pause" : (btn.getAttribute("data-play-label") || "Play"));
      }
      function faSetPillState(block, playing) {
        if (!block || !block.pill) return;
        faSetBtnIcon(block.pill, playing);
        block.pill.classList.toggle("playing", !!playing);
      }
      function faLayout() {
        var bar = el("faBar");
        if (!bar) return;
        var nav = document.querySelector(".bottomnav");
        var base = nav ? nav.offsetHeight : 64;
        var dl = el("docListen");
        if (dl && dl.classList.contains("show") && dl.offsetHeight > 0) base = Math.max(base, dl.offsetHeight);
        bar.style.bottom = base + "px";
        /* Consistency sweep, Dec 29, 2026: in the bottom stack the
           selection bar stands above the play bar (the rule's form:
           a solid full-width strip above the play bar, same color).
           The total stack height is unchanged: the play bar no
           longer rises by the selection bar's height; instead the
           selection bar rises by the play bar's. */
        var sb = el("selBar");
        if (sb) sb.style.bottom = ((nav ? nav.offsetHeight : 64) + (bar.classList.contains("show") ? bar.offsetHeight : 0)) + "px";
      }
      function faPaint() {
        var bar = el("faBar");
        if (!bar || !faPage) return;
        var total = faPageTotal(), elapsed;
        elapsed = (faPlayer.steps.length && faPlayer.si >= 0) ? faPageElapsed() : 0;
        if (faPlayer.state === "idle") {
          if (faPlayer.parkedBlock) { elapsed = (typeof faPlayer._savedElapsed === "number") ? faPlayer._savedElapsed : faPageOffsetForUnit(faPlayer.parkedBlock, faPlayer.parkedUnit); faPlayer._frozenElapsed = elapsed; }
          else { elapsed = 0; faPlayer._frozenElapsed = 0; }
        } else if (faPlayer.state === "paused" && typeof faPlayer._frozenElapsed === "number") elapsed = faPlayer._frozenElapsed;
        else faPlayer._frozenElapsed = elapsed;
        el("faFill").style.width = total > 0 ? Math.min(100, Math.max(0, (elapsed / total) * 100)) + "%" : "0%";
        el("faElapsed").textContent = faFmtTime(elapsed);
        el("faTotal").textContent = faFmtTime(total);
        bar.setAttribute("data-elapsed", Math.round(elapsed));
        bar.setAttribute("data-total", Math.round(total));
        bar.setAttribute("data-state", faPlayer.state);
        bar.setAttribute("data-follow-enabled", faPlayer.followEnabled ? "1" : "0");
        bar.setAttribute("data-parked", faPlayer.parkedBlock ? ((faPlayer.parkedBlock.unit || faPlayer.parkedBlock.kind || "") + ":" + faPlayer.parkedUnit) : "");
        bar.setAttribute("data-origin", faPlayer.originKey || (faPlayer.originBlock ? (faPlayer.originBlock.unit || faPlayer.originBlock.kind || "") : ""));
        bar.setAttribute("data-current-word", faPlayer.curWord);
        bar.setAttribute("data-audio-time", faPlayer.audio && isFinite(faPlayer.audio.currentTime) ? String(Math.round(faPlayer.audio.currentTime * 100) / 100) : "");
        var step = faPlayer.steps[faPlayer.si];
        el("faLabel").textContent = step ? step.block.label : (faPlayer.state === "idle" && faPlayer.parkedBlock ? faPlayer.parkedBlock.label : faDefaultLabel());
        var playing = faPlayer.state === "playing";
        faSetBtnIcon(el("faToggle"), playing);
        var dlBtn = el("docListen") ? el("docListen").querySelector(".play-btn") : null;
        if (dlBtn && faView() && faView() !== "heaven" && faView() !== "heavenpart") faSetBtnIcon(dlBtn, playing);
        faLayout();
      }

      /* ---------- Follow-along light and scroll ---------- */
      function faClearWordTimers() {
        if (faPlayer.wordPollTimer) { clearInterval(faPlayer.wordPollTimer); faPlayer.wordPollTimer = null; }
      }
      function faClearFollow() {
        faClearWordTimers();
        if (!faPage) return;
        faPage.main.concat(faPage.verses).forEach(function (b) {
          b.units.forEach(function (u) { u.els.forEach(function (s) { s.classList.remove("fa-now", "fa-read"); }); });
          if (b.wordList) b.wordList.forEach(function (w) { w.el.classList.remove("fa-word-now", "fa-word-read"); });
        });
        faPlayer.curUnit = -1; faPlayer.curBlock = null; faPlayer.curWord = -1; faPlayer.curWordBlock = null;
      }
      function faMarkProgScroll() {
        faPlayer._progScroll = true;
        if (faPlayer._progTimer) clearTimeout(faPlayer._progTimer);
        faPlayer._progTimer = setTimeout(function () { faPlayer._progScroll = false; faPlayer._progTimer = null; }, 900);
      }
      function faProgScrollTo(y) {
        faMarkProgScroll();
        var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" });
        faMarkProgScroll();
      }
      function faScrollToUnit(unitEl) {
        if (!faPlayer.followEnabled && (faPlayer.state === "playing" || faPlayer.state === "paused")) return;
        if (!unitEl) return;
        var r = unitEl.getBoundingClientRect();
        faProgScrollTo(window.scrollY + r.top - window.innerHeight * 0.40);
      }
      function faScrollToUnitForced(unitEl) {
        if (!unitEl) return;
        var r = unitEl.getBoundingClientRect();
        faProgScrollTo(window.scrollY + r.top - window.innerHeight * 0.40);
      }
      function faScrollToWord(wordEl) {
        if (!wordEl) return;
        if (!faPlayer.followEnabled && (faPlayer.state === "playing" || faPlayer.state === "paused")) return;
        var r = wordEl.getBoundingClientRect();
        if (r.top >= window.innerHeight * 0.18 && r.bottom <= window.innerHeight * 0.68) return;
        faProgScrollTo(window.scrollY + r.top - window.innerHeight * 0.40);
      }
      function faUserScrollTakeover() {
        if (faPlayer.state === "playing" && faPlayer.followEnabled) {
          faPlayer.followEnabled = false;
          faPlayer._progScroll = false;
          if (faPlayer._progTimer) { clearTimeout(faPlayer._progTimer); faPlayer._progTimer = null; }
        }
      }
      window.addEventListener("wheel", faUserScrollTakeover, { passive: true });
      window.addEventListener("touchmove", faUserScrollTakeover, { passive: true });
      window.addEventListener("scroll", function () {
        if (faPlayer.state !== "playing" || !faPlayer.followEnabled) return;
        if (faPlayer._progScroll) {
          if (faPlayer._progTimer) clearTimeout(faPlayer._progTimer);
          faPlayer._progTimer = setTimeout(function () { faPlayer._progScroll = false; faPlayer._progTimer = null; }, 300);
          return;
        }
        faPlayer.followEnabled = false;
      }, { passive: true });
      function faSetCurrentUnit(block, idx, scroll) {
        if (faPlayer.curBlock && faPlayer.curBlock !== block) {
          faPlayer.curBlock.units.forEach(function (u) { u.els.forEach(function (s) { s.classList.remove("fa-now"); s.classList.add("fa-read"); }); });
          if (faPlayer.curBlock.wordList) faPlayer.curBlock.wordList.forEach(function (w) { w.el.classList.remove("fa-word-now"); w.el.classList.add("fa-word-read"); });
        }
        faPlayer.curBlock = block;
        block.units.forEach(function (u, i) {
          u.els.forEach(function (s) {
            s.classList.toggle("fa-now", i === idx);
            if (i < idx) s.classList.add("fa-read"); else if (i > idx) s.classList.remove("fa-read");
          });
        });
        faPlayer.curUnit = idx;
        if (scroll && block.units[idx]) faScrollToUnit(block.units[idx].el);
      }
      function faSetCurrentWord(block, globalIdx, scroll) {
        if (!block.wordList || !block.wordList.length) {
          if (block.units.length) faSetCurrentUnit(block, Math.min(globalIdx, block.units.length - 1), scroll);
          return;
        }
        if (globalIdx < 0) globalIdx = 0;
        if (globalIdx >= block.wordList.length) globalIdx = block.wordList.length - 1;
        var entry = block.wordList[globalIdx];
        faSetCurrentUnit(block, entry.unitIdx, false);
        if (faPlayer.curWordBlock && faPlayer.curWordBlock !== block) {
          faPlayer.curWordBlock.wordList.forEach(function (w) { w.el.classList.remove("fa-word-now"); w.el.classList.add("fa-word-read"); });
        }
        faPlayer.curWordBlock = block; faPlayer.curWord = globalIdx;
        block.wordList.forEach(function (w, i) {
          if (i < globalIdx) { w.el.classList.add("fa-word-read"); w.el.classList.remove("fa-word-now"); }
          else if (i === globalIdx) { w.el.classList.add("fa-word-now"); w.el.classList.remove("fa-word-read"); }
          else { w.el.classList.remove("fa-word-now"); w.el.classList.remove("fa-word-read"); }
        });
        if (scroll) faScrollToWord(entry.el);
      }
      function faWordAtTime(block, t, dur) {
        if (!block.wordList || !block.wordList.length) return 0;
        if (!dur || !isFinite(dur) || dur <= 0) return 0;
        var total = faTotalWeight(block, 0);
        var target = (t / dur) * total, acc = 0;
        for (var i = 0; i < block.wordList.length; i++) {
          acc += block.wordList[i].weight;
          if (target < acc) return i;
        }
        return block.wordList.length - 1;
      }

      /* ---------- The playback engine: recordings only, no other voice ---------- */
      function faStopAll(clearHL) {
        try { faListenCapture(); } catch (e) {}
        faPlayer.session++;
        faPlayer.state = "idle"; faPlayer.si = -1; faPlayer.steps = [];
        faPlayer.originBlock = null; faPlayer.originKey = null; faPlayer.queueStartBlock = null;
        faPlayer.parkedBlock = null; faPlayer.parkedUnit = -1; faPlayer._savedElapsed = null;
        try { faPlayer.audio.pause(); } catch (e) {}
        faPlayer.audio.onended = null; faPlayer.audio.onerror = null; faPlayer.audio.ontimeupdate = null; faPlayer.audio.onloadedmetadata = null;
        faClearWordTimers();
        if (faPlayer.progressTimer) { clearInterval(faPlayer.progressTimer); faPlayer.progressTimer = null; }
        if (faPage) faPage.main.concat(faPage.verses).forEach(function (b) { faSetPillState(b, false); });
        if (clearHL) faClearFollow();
        faPaint();
      }
      function faBuildMainQueue(fromBlock, fromUnit) {
        if (!faPage) return [];
        var steps = [];
        var ix = faPage.main.indexOf(fromBlock);
        if (ix < 0) ix = 0;
        var applied = false;
        for (var i = ix; i < faPage.main.length; i++) {
          var b = faPage.main[i];
          if (b.unit) {
            steps.push({ block: b, mode: "audio", fromUnit: (!applied && b === fromBlock) ? fromUnit : 0 });
            applied = true;
          }
          if (b.kind === "teach") {
            faPage.verses.forEach(function (v) {
              if (v.secIdx === b.secIdx && v.unit) steps.push({ block: v, mode: "audio", fromUnit: 0 });
            });
          }
        }
        return steps;
      }
      function faBuildVerseQueue(vblock, fromUnit) {
        if (!faPage) return [];
        var steps = [];
        var seen = false;
        faPage.verses.forEach(function (other) {
          if (other.secIdx !== vblock.secIdx) return;
          if (other === vblock) {
            seen = true;
            if (other.unit) steps.push({ block: other, mode: "audio", fromUnit: fromUnit });
            return;
          }
          if (seen && other.unit) steps.push({ block: other, mode: "audio", fromUnit: 0 });
        });
        if (faView() === "heavenpart") {
          var conf = faConfBlockFor(vblock.secIdx);
          if (conf) steps = steps.concat(faBuildMainQueue(conf, 0));
        } else {
          /* A Breakdown pane: the reading carries on through the open
             verses of the points that follow, in page order. */
          faPage.verses.forEach(function (other) {
            if (other.secIdx > vblock.secIdx && other.unit) steps.push({ block: other, mode: "audio", fromUnit: 0 });
          });
        }
        return steps;
      }
      function faStartQueue(steps, originBlock, originKey) {
        if (typeof stopSpeaking === "function") stopSpeaking();
        faStopAll(true);
        if (!steps.length) { faPaint(); return; }
        var session = ++faPlayer.session;
        faPlayer.followEnabled = true; faPlayer._progScroll = false;
        faPlayer.parkedBlock = null; faPlayer.parkedUnit = -1;
        faPlayer.steps = steps; faPlayer.si = 0; faPlayer.state = "playing";
        faPlayer.queueStartBlock = steps[0].block;
        faPlayer.originBlock = originBlock || steps[0].block;
        faPlayer.originKey = originKey || (faPlayer.originBlock ? (faPlayer.originBlock.unit || faPlayer.originBlock.kind || null) : null);
        faPlayer.progressTimer = setInterval(function () { if (session === faPlayer.session) faPaint(); }, 250);
        faPlayStep(session);
        faPaint();
      }
      function faNextStep(session) {
        if (session !== faPlayer.session) return;
        faClearWordTimers();
        faPlayer.si++;
        if (faPlayer.si >= faPlayer.steps.length) { faListenClear(); faStopAll(true); return; }
        faPlayStep(session);
      }
      function faPlayStep(session) {
        var step = faPlayer.steps[faPlayer.si];
        var block = step.block;
        if (block.detailsEl && !block.detailsEl.open) block.detailsEl.open = true;
        if (faPage) faPage.main.concat(faPage.verses).forEach(function (b) { if (b.pill && b.pill !== block.pill) faSetPillState(b, false); });
        faSetPillState(block, true);
        faClearWordTimers();
        var startWord = faWordStartIndex(block, step.fromUnit);
        faSetCurrentWord(block, startWord, true);
        faPaint();
        if (!block.unit) { faNextStep(session); return; }
        var updateWord = function () {
          if (session !== faPlayer.session || faPlayer.state !== "playing") return;
          var dur = faPlayer.audio.duration;
          if ((!dur || !isFinite(dur)) && faPlayer.durations[block.unit]) dur = faPlayer.durations[block.unit];
          var wIdx = faWordAtTime(block, faPlayer.audio.currentTime, dur);
          if (wIdx < startWord) wIdx = startWord;
          if (wIdx !== faPlayer.curWord) faSetCurrentWord(block, wIdx, true);
          faPaint();
        };
        faPlayer.audio.ontimeupdate = updateWord;
        faPlayer.wordPollTimer = setInterval(updateWord, 120);
        faPlayer.audio.onended = function () { if (session === faPlayer.session) { faClearWordTimers(); faNextStep(session); } };
        faPlayer.audio.onerror = function () { if (session === faPlayer.session) { faClearWordTimers(); faNextStep(session); } };
        var begun = false;
        var beginAudio = function () {
          if (begun || session !== faPlayer.session || faPlayer.state !== "playing") return;
          begun = true;
          var off = (typeof step.seekSec === "number" && step.seekSec > 0) ? step.seekSec : faSeekOffset(step);
          if (off > 0) { try { faPlayer.audio.currentTime = off; } catch (e) {} }
          var pr = faPlayer.audio.play();
          if (pr && pr.catch) pr.catch(function () { if (session === faPlayer.session) { faClearWordTimers(); faNextStep(session); } });
        };
        faPlayer.audio.onloadedmetadata = function () {
          if (session !== faPlayer.session) return;
          if (isFinite(faPlayer.audio.duration)) faPlayer.durations[block.unit] = faPlayer.audio.duration;
          beginAudio();
        };
        faPlayer.audio.src = faRecPath(block.unit);
        if (!step.fromUnit) beginAudio();
        else if (faPlayer.audio.readyState >= 1) beginAudio();
        else setTimeout(function () { beginAudio(); }, 1500);
      }
      function faPausePlayback() {
        if (faPlayer.state !== "playing") return;
        faPlayer.state = "paused";
        var step = faPlayer.steps[faPlayer.si];
        if (step) {
          try { faPlayer.audio.pause(); } catch (e) {}
          if (faPlayer.wordPollTimer) { clearInterval(faPlayer.wordPollTimer); faPlayer.wordPollTimer = null; }
          faSetPillState(step.block, false);
        }
        faPaint();
      }
      function faResumePlayback() {
        if (faPlayer.state !== "paused") return;
        faPlayer.state = "playing";
        var session = faPlayer.session;
        var step = faPlayer.steps[faPlayer.si];
        if (!step) return;
        faSetPillState(step.block, true);
        var block = step.block;
        var startWord = faWordStartIndex(block, step.fromUnit);
        var updateWord = function () {
          if (session !== faPlayer.session || faPlayer.state !== "playing") return;
          var dur = faPlayer.audio.duration;
          if ((!dur || !isFinite(dur)) && faPlayer.durations[block.unit]) dur = faPlayer.durations[block.unit];
          var wIdx = faWordAtTime(block, faPlayer.audio.currentTime, dur);
          if (wIdx < startWord) wIdx = startWord;
          if (wIdx !== faPlayer.curWord) faSetCurrentWord(block, wIdx, true);
          faPaint();
        };
        faPlayer.audio.ontimeupdate = updateWord;
        if (faPlayer.wordPollTimer) clearInterval(faPlayer.wordPollTimer);
        faPlayer.wordPollTimer = setInterval(updateWord, 120);
        var off = faSeekOffset(step);
        if (off > 0 && (faPlayer.audio.currentTime || 0) < off - 0.25) { try { faPlayer.audio.currentTime = off; } catch (e) {} }
        var pr = faPlayer.audio.play();
        if (pr && pr.catch) pr.catch(function () {});
        faPaint();
      }

      /* ---------- Presses: Listen pills, the verses pill, the bottom bar ---------- */
      function faSelectionStart() {
        if (typeof currentSel === "undefined" || !currentSel) return null;
        if (typeof selEntries === "undefined" || !selEntries.length) return null;
        var first = null;
        selEntries.forEach(function (en) {
          if (first) return;
          var group = SEL_GROUPS[en.groupId];
          if (!group || !group.sentences || !group.sentences.length) return;
          var s = Math.min(en.anchor, en.end);
          var rec = group.sentences[s];
          if (rec && rec.el) first = rec.el;
        });
        if (!first) return null;
        var loc = faSpanMap.get(first);
        if (loc) return { block: loc.block, idx: loc.unitIdx };
        /* A selection standing in a block with no playback of its own
           moves play to the next recorded block after it on the page. */
        if (!faPage) return null;
        var best = null;
        faPage.main.forEach(function (b) {
          if (!b.unit || !b.el || best) return;
          if (first.compareDocumentPosition(b.el) & Node.DOCUMENT_POSITION_FOLLOWING) best = b;
        });
        return best ? { block: best, idx: 0 } : null;
      }
      function faPressBlock(block) {
        if (!block) return;
        if ((faPlayer.state === "playing" || faPlayer.state === "paused") && (faPlayer.originBlock === block || faPlayer.queueStartBlock === block)) {
          if (faPlayer.state === "playing") faPausePlayback(); else faResumePlayback();
          faSetPillState(block, faPlayer.state === "playing");
          faPaint();
          return;
        }
        var sel = faSelectionStart();
        if (sel) {
          var steps = sel.block.isVerse ? faBuildVerseQueue(sel.block, sel.idx) : faBuildMainQueue(sel.block, sel.idx);
          if (typeof hideSelBar === "function") hideSelBar();
          faStartQueue(steps, block, block.unit || block.kind);
          return;
        }
        faStartQueue(faBuildMainQueue(block, 0), block, block.unit || block.kind);
      }
      function faPressVerses(secIdx) {
        if (!faPage) return;
        var key = "verses-" + secIdx;
        var inPanels = function (b) { return !!b && b.isVerse && b.secIdx === secIdx; };
        if ((faPlayer.state === "playing" || faPlayer.state === "paused") && (faPlayer.originKey === key || inPanels(faPlayer.originBlock) || inPanels(faPlayer.queueStartBlock))) {
          if (faPlayer.state === "playing") faPausePlayback(); else faResumePlayback();
          faPaint();
          return;
        }
        var sel = faSelectionStart();
        if (sel) {
          var selSteps = sel.block.isVerse ? faBuildVerseQueue(sel.block, sel.idx) : faBuildMainQueue(sel.block, sel.idx);
          if (typeof hideSelBar === "function") hideSelBar();
          faStartQueue(selSteps, null, key);
          return;
        }
        var steps = [];
        faPage.verses.forEach(function (v) { if (v.secIdx === secIdx && v.unit) steps.push({ block: v, mode: "audio", fromUnit: 0 }); });
        if (!steps.length) return;
        if (faView() === "heavenpart") {
          var conf = faConfBlockFor(secIdx);
          if (conf) steps = steps.concat(faBuildMainQueue(conf, 0));
        } else {
          faPage.verses.forEach(function (v) { if (v.secIdx > secIdx && v.unit) steps.push({ block: v, mode: "audio", fromUnit: 0 }); });
        }
        faStartQueue(steps, steps[0].block, key);
      }
      function faPressBar() {
        if (faPlayer.state === "playing") { faPausePlayback(); return; }
        if (faPlayer.state === "paused") { faResumePlayback(); return; }
        var sel = faSelectionStart();
        if (sel) {
          var steps = sel.block.isVerse ? faBuildVerseQueue(sel.block, sel.idx) : faBuildMainQueue(sel.block, sel.idx);
          if (typeof hideSelBar === "function") hideSelBar();
          faStartQueue(steps, steps.length ? steps[0].block : null, "bar");
          return;
        }
        if (!faPage) return;
        var first = null;
        faPage.main.forEach(function (b) { if (!first && b.unit) first = b; });
        if (first) faStartQueue(faBuildMainQueue(first, 0), first, "bar");
      }
      el("faToggle").addEventListener("click", function () { faPressBar(); });
      (function () {
        var track = el("faTrack");
        if (!track) return;
        track.addEventListener("click", function (event) {
          var rect = track.getBoundingClientRect();
          if (!rect.width || !faPage) return;
          var ratio = (event.clientX - rect.left) / rect.width;
          if (ratio < 0) ratio = 0; if (ratio > 1) ratio = 1;
          var total = faPageTotal();
          if (!total) return;
          var target = ratio * total;
          var best = null, bestDist = Infinity, acc = 0;
          faPage.main.forEach(function (b) {
            if (b.unit) { var dist = Math.abs(acc - target); if (dist < bestDist) { bestDist = dist; best = b; } }
            acc += faBlockDuration(b);
          });
          if (!best) return;
          if (typeof hideSelBar === "function") hideSelBar();
          faStartQueue(faBuildMainQueue(best, 0), best, "bar");
        });
      })();

      /* ---------- Selection: selecting never plays; selecting during a
         reading stops it and parks at the selection ---------- */
      function faHandleSelect(loc) {
        if (!loc || !loc.block) return;
        faPlayer._savedElapsed = null;
        var wasActive = (faPlayer.state === "playing" || faPlayer.state === "paused");
        if (wasActive) {
          faStopAll(true);
          faPlayer.followEnabled = true;
          faPlayer.parkedBlock = loc.block; faPlayer.parkedUnit = loc.unitIdx;
          if (loc.block.units[loc.unitIdx]) faScrollToUnitForced(loc.block.units[loc.unitIdx].el);
          faPaint();
          return;
        }
        faPlayer.parkedBlock = loc.block; faPlayer.parkedUnit = loc.unitIdx;
        faPaint();
      }
      var faLastSelTap = 0;
      function faSelTapCheck(event) {
        if (!faPage || !event.target || !event.target.closest) return;
        var s = event.target.closest(".sent");
        if (!s) return;
        var now = Date.now();
        if (now - faLastSelTap < 80) return;
        faLastSelTap = now;
        var loc = faSpanMap.get(s);
        if (!loc) return;
        setTimeout(function () { faHandleSelect(loc); }, 0);
      }
      document.addEventListener("pointerup", faSelTapCheck, { capture: true, passive: true });
      document.addEventListener("click", function (event) {
        if (Date.now() - faLastSelTap < 700) return;
        faSelTapCheck(event);
      }, true);

      /* ---------- Intercepting the two studies' own play controls, in the
         capture phase, so no press in them can reach the device voice.
         Every other view keeps the handlers it had. ---------- */
      document.addEventListener("click", function (event) {
        var v = faView();
        if (!v || !faPage) return;
        var t = event.target;
        if (!t || !t.closest) return;
        if (t.closest("#faBar")) return;
        var viewEl = el("view-" + v);
        var inView = function (node) { return !!(node && viewEl && viewEl.contains(node)); };
        if ((v === "doc" || v === "fec" || v === "gdoc") && t.closest("#docListen .play-btn")) {
          event.preventDefault(); event.stopPropagation();
          faPressBar();
          return;
        }
        if (v === "doc" && t.closest("#studyPanel .play-btn")) {
          event.preventDefault(); event.stopPropagation();
          toast("No recording stands for this control.");
          return;
        }
        var hh = t.closest(".hh-play");
        if (hh && v === "heaven" && inView(hh)) {
          event.preventDefault(); event.stopPropagation();
          var hb = null;
          faPage.main.forEach(function (b) { if (b.pill === hh) hb = b; });
          if (hb) faPressBlock(hb);
          return;
        }
        var cp = t.closest("#confCtxPlay, #confIntroPlay");
        if (cp && v === "docs" && inView(cp)) {
          event.preventDefault(); event.stopPropagation();
          var cb = null;
          faPage.main.forEach(function (b) { if (b.pill === cp) cb = b; });
          if (cb) faPressBlock(cb);
          return;
        }
        var tp = t.closest(".teach-play, .conf-play");
        if (tp && v === "heavenpart" && inView(tp)) {
          event.preventDefault(); event.stopPropagation();
          var tb = null;
          faPage.main.forEach(function (b) { if (b.pill === tp) tb = b; });
          if (tb) faPressBlock(tb);
          return;
        }
        var vp = t.closest(".verse-play");
        if (vp && inView(vp)) {
          event.preventDefault(); event.stopPropagation();
          var secIdx = -1;
          if (v === "heavenpart") {
            var rb = vp.closest(".refs-block");
            if (rb) secIdx = Array.prototype.indexOf.call(viewEl.querySelectorAll(".refs-block"), rb);
          } else {
            var vb = null;
            faPage.verses.forEach(function (b) { if (b.pill === vp && !vb) vb = b; });
            if (vb) secIdx = vb.secIdx;
          }
          if (secIdx >= 0) faPressVerses(secIdx);
          return;
        }
      }, true);

      /* Playback belongs to the screen it started on: closing the dropdown
         that holds the sounding block stops it, and leaving the tab or
         the page does the same. */
      document.addEventListener("toggle", function (event) {
        var d = event.target;
        if (!d || d.tagName !== "DETAILS" || d.open) return;
        var step = faPlayer.steps[faPlayer.si];
        if (step && step.block.detailsEl === d) faStopAll(true);
      }, true);
      document.addEventListener("visibilitychange", function () { if (document.hidden) { faListenCapture(); faStopAll(true); } });
      window.addEventListener("pagehide", function () { faListenCapture(); faStopAll(true); });

      /* ---------- Page sync: rebuild the page's blocks when the view, the
         tab, the document, or the open verses change under the reader ---------- */
      function faPreloadDurations() {
        if (!faPage) return;
        var seen = {};
        faPage.main.concat(faPage.verses).forEach(function (b) { if (b.unit) seen[b.unit] = true; });
        Object.keys(seen).forEach(function (unit) {
          if (faPlayer.durations[unit]) return;
          var a = new Audio();
          a.preload = "metadata";
          a.addEventListener("loadedmetadata", function () {
            if (isFinite(a.duration)) { faPlayer.durations[unit] = a.duration; faPaint(); }
          });
          a.src = faRecPath(unit);
        });
      }
      function faDropStaleSteps() {
        if (!faPage || !faPlayer.steps.length) return;
        var live = {};
        faPage.main.concat(faPage.verses).forEach(function (b) { live[b.key] = true; });
        var cur = faPlayer.steps[faPlayer.si];
        var curGone = cur && !live[cur.block.key];
        var kept = faPlayer.steps.filter(function (s) { return live[s.block.key]; });
        if (kept.length === faPlayer.steps.length) return;
        if (!kept.length) { faStopAll(true); return; }
        var newSi = cur ? kept.indexOf(cur) : -1;
        if (curGone) {
          var session = ++faPlayer.session;
          faPlayer.steps = kept;
          faPlayer.si = Math.min(faPlayer.si, kept.length - 1);
          faPlayer.state = "playing";
          try { faPlayer.audio.pause(); } catch (e) {}
          faPlayer.audio.onended = null; faPlayer.audio.onerror = null; faPlayer.audio.ontimeupdate = null; faPlayer.audio.onloadedmetadata = null;
          faClearWordTimers();
          faPlayStep(session);
        } else {
          faPlayer.steps = kept;
          faPlayer.si = newSi >= 0 ? newSi : 0;
        }
        faPaint();
      }
      var faLastKey = "", faLastSig = "";
      function faSync() {
        var v = faView();
        var bar = el("faBar");
        var mainEl = el("mainEl");
        if (!v) {
          if (faPlayer.state !== "idle") faStopAll(true);
          faPage = null; faLastKey = ""; faLastSig = "";
          if (bar) bar.classList.remove("show");
          if (mainEl) mainEl.classList.remove("fa-pad");
          document.body.classList.remove("fa-active");
          return;
        }
        var key = faPageKey(), sig = faSignature();
        if (faPage && key === faLastKey && sig === faLastSig) { faLayout(); return; }
        var keyChanged = key !== faLastKey;
        if (keyChanged && faPlayer.state !== "idle") faStopAll(true);
        var built = faBuildPage();
        built.key = key; built.sig = sig;
        faRegisterPage(built);
        faLastKey = key; faLastSig = sig;
        if (!keyChanged && faPlayer.state !== "idle") faDropStaleSteps();
        var hasBlocks = built.main.length > 0 || built.verses.length > 0;
        if (bar) bar.classList.toggle("show", hasBlocks);
        if (mainEl) mainEl.classList.toggle("fa-pad", hasBlocks);
        document.body.classList.toggle("fa-active", hasBlocks);
        faPreloadDurations();
        if (faPlayer.state === "idle") faInitSavedPlace(built, key);
        faPaint();
      }

      /* ---------- Follow-along for sermons, the reading view, and the
         Confessions opening (December 24, 2026) ---------- */
      function faBuildSermon() {
        var main = [];
        var slug = (typeof sermonCurrentSlug !== "undefined" && sermonCurrentSlug) ? sermonCurrentSlug : "";
        var title = (typeof sermonCurrentTitle !== "undefined" && sermonCurrentTitle) ? sermonCurrentTitle : "Sermon";
        var defs = [
          { pane: "serm-pane-reading", unit: slug ? "sermon-" + slug : null, label: "Reading", kind: "reading" },
          { pane: "serm-pane-breakdown", unit: slug ? "sermon-" + slug + "-breakdown" : null, label: "Breakdown", kind: "breakdown" },
          { pane: "serm-pane-context", unit: slug ? "sermon-" + slug + "-context" : null, label: "Context", kind: "context" }
        ];
        defs.forEach(function (d) {
          var pane = el(d.pane);
          if (!pane) return;
          var unit = d.unit && faRecorded(d.unit) ? d.unit : null;
          faPrepareRaw(pane, {
            key: "fa-sermon-" + slug + "-" + d.kind, refLabel: "Historical Preaching \u00B7 " + title + " \u00B7 " + d.label,
            text: pane.textContent.replace(/\s+/g, " ").trim(),
            cite: title + ": " + d.label, source: "Historical Preaching \u00B7 " + title,
            study: "Historical Preaching", topics: []
          });
          main.push(faModel(faSpansIn(pane, false), {
            key: "sermon-" + slug + "-" + d.kind, unit: unit, label: d.label, pill: null, kind: d.kind, el: pane
          }));
        });
        return { main: main, verses: [] };
      }
      function faBuildReading() {
        var main = [];
        var body = el("readingBody");
        if (!body) return { main: main, verses: [] };
        var title = (typeof currentReadingTitle !== "undefined" && currentReadingTitle) ? currentReadingTitle : "Reading";
        var u = (typeof window.__lcdReadingUnit === "string" && window.__lcdReadingUnit) ? window.__lcdReadingUnit : null;
        var unit = u && faRecorded(u) ? u : null;
        faPrepareRaw(body, {
          key: "fa-reading-" + title, refLabel: title,
          text: body.textContent.replace(/\s+/g, " ").trim(),
          cite: title, source: title,
          study: (typeof window.__lcdReadingStudy === "string" && window.__lcdReadingStudy) || "Study", topics: []
        });
        main.push(faModel(faSpansIn(body, false), {
          key: "reading-main", unit: unit, label: title, pill: null, kind: "reading", el: body
        }));
        return { main: main, verses: [] };
      }
      function faBuildDocsHome() {
        var main = [];
        var defs = [
          { unit: "solo-study-context", label: "Context" },
          { unit: "solo-study-intro", label: "Introduction" }
        ];
        defs.forEach(function (d) {
          var det = null;
          el("view-docs").querySelectorAll("details.drop-sec").forEach(function (cand) {
            var t = cand.querySelector(".d-title");
            if (!det && t && t.textContent.trim() === d.label) det = cand;
          });
          var root = det ? det.querySelector(".prose") : null;
          if (!root) return;
          var unit = faRecorded(d.unit) ? d.unit : null;
          faPrepareRaw(root, {
            key: "fa-docs-" + d.unit, refLabel: "Confessions \u00B7 " + d.label,
            text: root.textContent.replace(/\s+/g, " ").trim(),
            cite: "The Confessions: " + d.label, source: "Confessions \u00B7 " + d.label,
            study: "Confessions", topics: []
          });
          main.push(faModel(faSpansIn(root, false), {
            key: "docs-" + d.unit, unit: unit, label: d.label, pill: null,
            detailsEl: det, kind: d.label.toLowerCase(), el: det
          }));
        });
        return { main: main, verses: [] };
      }

      /* ---------- Continue listening: the reader's places, saved in the
         reader's own store, shown on return, resumed where they stopped.
         Every reading or listening in progress keeps its own place,
         keyed by its page key (study, part or document, and tab), so
         beginning a place in another study never overwrites an earlier
         one. The set stands under lcd-listen-places-v2, most recent
         first. The most recent place is also mirrored under the legacy
         single-place keys (lcd-listen-v1 and "listen" inside the
         standing reader store lcd-reader-v1), and a place saved by the
         earlier single-slot build is read from those keys on first
         load and carried into the set, never wiped. ----- */
      var FA_LISTEN_KEY = "lcd-listen-v1";
      var FA_PLACES_KEY = "lcd-listen-places-v2";
      var faListenPlace = null;
      var faListenPlaces = null;
      var faContRenderedSig = "__none__";
      function faListenStoreRead() {
        try { var raw = localStorage.getItem("lcd-reader-v1"); if (raw) { var o = JSON.parse(raw); if (o && o.listen && o.listen.blockKey) return o.listen; } } catch (e) {}
        try { var raw2 = localStorage.getItem(FA_LISTEN_KEY); if (raw2) { var p = JSON.parse(raw2); if (p && p.blockKey) return p; } } catch (e) {}
        return null;
      }
      function faPlacesRead() {
        if (faListenPlaces) return faListenPlaces;
        var list = [];
        try { var raw = localStorage.getItem(FA_PLACES_KEY); if (raw) { var a = JSON.parse(raw); if (Array.isArray(a)) list = a.filter(function (p) { return p && p.blockKey && p.pageKey; }); } } catch (e) {}
        if (!list.length) {
          var legacy = faListenStoreRead();
          if (legacy && legacy.pageKey) list = [legacy];
        }
        faListenPlaces = list;
        return list;
      }
      function faPlacesWrite() {
        var list = faPlacesRead();
        try { localStorage.setItem(FA_PLACES_KEY, JSON.stringify(list)); } catch (e) {}
        var latest = list.length ? list[0] : null;
        if (latest) {
          try { localStorage.setItem(FA_LISTEN_KEY, JSON.stringify(latest)); } catch (e) {}
          try { var raw = localStorage.getItem("lcd-reader-v1"); var o = raw ? JSON.parse(raw) : null; if (o && typeof o === "object") { o.listen = latest; localStorage.setItem("lcd-reader-v1", JSON.stringify(o)); } } catch (e) {}
        } else {
          try { localStorage.removeItem(FA_LISTEN_KEY); } catch (e) {}
          try { var raw2 = localStorage.getItem("lcd-reader-v1"); if (raw2) { var o2 = JSON.parse(raw2); if (o2 && o2.listen) { delete o2.listen; localStorage.setItem("lcd-reader-v1", JSON.stringify(o2)); } } } catch (e) {}
        }
      }
      function faPlaceByKey(key) {
        var list = faPlacesRead();
        for (var i = 0; i < list.length; i++) { if (list[i].pageKey === key) return list[i]; }
        return null;
      }
      function faPlaceUpsert(place) {
        var list = faPlacesRead();
        var out = [place];
        for (var i = 0; i < list.length; i++) { if (list[i].pageKey !== place.pageKey) out.push(list[i]); }
        faListenPlaces = out;
        faListenPlace = place;
        faPlacesWrite();
      }
      function faListenStoreWrite(place) { faPlaceUpsert(place); }
      function faListenClear(key) {
        var list = faPlacesRead();
        var target = key || null;
        if (!target) { try { target = faPageKey(); } catch (e) {} }
        var kept = target ? list.filter(function (p) { return p.pageKey !== target; }) : [];
        faListenPlaces = kept;
        faListenPlace = kept.length ? kept[0] : null;
        faPlacesWrite();
        faRenderContinue();
      }
      function faListenLocator() {
        var v = faView();
        var loc = { view: v };
        if (v === "heavenpart") { var n = faHeavenNum(); var p = HEAVEN[n - 1]; loc.partId = p ? p.id : null; loc.partNum = n; }
        if (v === "doc") { loc.chapter = (typeof currentChapter !== "undefined") ? currentChapter : null; loc.tab = (typeof currentDocTab !== "undefined") ? currentDocTab : null; }
        if (v === "gdoc") { loc.gdocId = (typeof gdocCurrentId !== "undefined") ? gdocCurrentId : null; loc.tab = faActiveTab(el("view-gdoc"), "data-gtab"); }
        if (v === "fec") { loc.tab = faActiveTab(el("view-fec"), "data-ftab"); }
        if (v === "sermon") { loc.sermon = (typeof sermonCurrentSlug !== "undefined") ? sermonCurrentSlug : null; }
        if (v === "reading") { loc.readingTitle = (typeof currentReadingTitle !== "undefined") ? currentReadingTitle : null; }
        return loc;
      }
      function faListenStudyName(v) {
        if (v === "gdoc" && typeof gdocCurrentId !== "undefined" && typeof CREED_IDS !== "undefined" && CREED_IDS[gdocCurrentId]) return "The Creeds";
        var map = { heaven: "Heaven & Hell", heavenpart: "Heaven & Hell", doc: "Confessions", fec: "Confessions", gdoc: "Confessions", docs: "Confessions", sermon: "Historical Preaching", reading: "Study" };
        return map[v] || "Study";
      }
      function faListenDocName(loc, block) {
        var v = loc.view;
        if (v === "heaven") return "Heaven & Hell";
        if (v === "heavenpart") { var p = (loc.partNum && HEAVEN[loc.partNum - 1]) ? HEAVEN[loc.partNum - 1] : null; return p ? ("Part " + loc.partNum + " \u00B7 " + p.title) : "Heaven & Hell"; }
        if (v === "doc") return (loc.chapter === 0) ? "Westminster Confession \u00B7 Introduction" : ("Westminster Confession \u00B7 Chapter " + loc.chapter);
        if (v === "fec") return "FEC Articles of Faith";
        if (v === "gdoc") return (typeof gdocCurrentTitle !== "undefined" && gdocCurrentTitle) ? gdocCurrentTitle : "The Confessions";
        if (v === "docs") return "The Confessions";
        if (v === "sermon") return (typeof sermonCurrentTitle !== "undefined" && sermonCurrentTitle) ? sermonCurrentTitle : "Sermon";
        if (v === "reading") return loc.readingTitle || "Reading";
        return (block && block.label) || "Study";
      }
      function faListenCapture() {
        if (!faPage || (faPlayer.state !== "playing" && faPlayer.state !== "paused")) return;
        var step = faPlayer.steps[faPlayer.si];
        if (!step || !step.block) return;
        var block = step.block;
        var unitIdx = step.fromUnit || 0;
        if (block.units && block.units.length && faPlayer.curWord >= 0) {
          for (var i = 0; i < block.units.length; i++) { if ((block.units[i].wordStart || 0) <= faPlayer.curWord) unitIdx = i; }
        }
        var loc = faListenLocator();
        var place = {
          v: 1, view: loc.view, loc: loc,
          study: faListenStudyName(loc.view), doc: faListenDocName(loc, block),
          blockKey: block.key || "", blockLabel: block.label || "", unit: block.unit || null,
          unitIdx: unitIdx,
          offsetSec: (faPlayer.audio && isFinite(faPlayer.audio.currentTime)) ? Math.round(faPlayer.audio.currentTime * 10) / 10 : 0,
          barElapsed: Math.round(faPageElapsed()), barTotal: Math.round(faPageTotal()),
          pageKey: faPageKey(), ts: Date.now()
        };
        var sig = place.pageKey + "|" + place.blockKey + "|" + place.unitIdx + "|" + Math.round(place.offsetSec / 2);
        var existing = faPlaceByKey(place.pageKey);
        if (existing && existing._sig === sig) { faListenPlace = existing; return; }
        place._sig = sig;
        faListenPlace = place;
        faListenStoreWrite(place);
        faRenderContinue();
      }
      function faEsc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
      function faListenSectionLine(place) {
        var sub = place.blockLabel || place.doc || "";
        if (!sub || sub === place.study) sub = place.doc || "";
        if (sub === place.study) sub = "";
        return sub;
      }
      function faListenCardHTML(place) {
        var sub = faListenSectionLine(place);
        return '<div class="fa-cont-card" data-placekey="' + faEsc(place.pageKey) + '">' +
          '<div class="fa-cont-title">' + faEsc(place.study) + '</div>' +
          (sub ? '<div class="fa-cont-sub">' + faEsc(sub) + '</div>' : '') +
          '<div class="fa-cont-actions"><button type="button" class="fa-cont-resume">Resume</button><button type="button" class="fa-cont-dismiss">Dismiss</button></div></div>';
      }
      /* Continue Listening stands on the navigation side only (the
         Navigate pane's Continue reading section, #faContinueHome).
         Inside a study, the saved place instead initializes the bottom
         player on load, so the bar shows the saved position. */
      function faInitSavedPlace(built, key) {
        var place = faPlaceByKey(key) || ((faListenPlace && faListenPlace.pageKey === key) ? faListenPlace : null);
        if (!place || place.pageKey !== key) return;
        var all = built.main.concat(built.verses);
        for (var i = 0; i < all.length; i++) {
          if (all[i].key === place.blockKey) {
            faPlayer.parkedBlock = all[i];
            faPlayer.parkedUnit = place.unitIdx || 0;
            faPlayer._savedElapsed = (typeof place.barElapsed === "number" && place.barElapsed > 0) ? place.barElapsed : null;
            return;
          }
        }
      }
      function faRenderContinue() {
        var list = faPlacesRead();
        var sig = list.map(function (p) { return p.pageKey + "|" + p.blockKey + "|" + p.unitIdx + "|" + Math.round(p.barElapsed); }).join(";");
        if (sig === faContRenderedSig) return;
        faContRenderedSig = sig;
        var home = el("faContinueHome");
        if (home) home.innerHTML = list.map(function (p) { return faListenCardHTML(p); }).join("");
        if (typeof window.__lcdRenderContinue === "function") { try { window.__lcdRenderContinue(); } catch (e) {} }
      }
      function faResumePlace(place) {
        place = place || faListenPlace || (faPlacesRead().length ? faPlacesRead()[0] : null) || faListenStoreRead();
        if (!place) return;
        faListenPlace = place;
        var loc = place.loc || {};
        try {
          if (place.view === "heaven") openStudy("heaven");
          else if (place.view === "heavenpart" && loc.partId) openHeavenPart(loc.partId);
          else if (place.view === "doc" && loc.chapter !== null && loc.chapter !== undefined) openWcfChapter(loc.chapter, loc.tab || "reading");
          else if (place.view === "fec") openFec();
          else if (place.view === "gdoc" && loc.gdocId) openGDoc(loc.gdocId);
          else if (place.view === "sermon" && loc.sermon) openSermonDoc(loc.sermon);
          else if (place.view === "docs") openStudy("confessions");
          else if (place.view === "reading" && loc.readingTitle) {
            var found = null;
            FINDER_ITEMS.forEach(function (it) { if (!found && it.title === loc.readingTitle) found = it; });
            if (found) openFinderItem(found);
          }
        } catch (e) {}
        var tries = 0;
        var iv = setInterval(function () {
          tries++;
          if (tries > 25) { clearInterval(iv); return; }
          if (!faPage) return;
          var all = faPage.main.concat(faPage.verses);
          var block = null;
          for (var i = 0; i < all.length; i++) { if (all[i].key === place.blockKey) { block = all[i]; break; } }
          if (!block) return;
          clearInterval(iv);
          var steps = block.isVerse ? faBuildVerseQueue(block, place.unitIdx || 0) : faBuildMainQueue(block, place.unitIdx || 0);
          if (!steps.length) return;
          if (typeof place.offsetSec === "number" && place.offsetSec > 0) steps[0].seekSec = place.offsetSec;
          faStartQueue(steps, block, block.unit || block.kind);
          if (block.el && block.el.scrollIntoView) { try { block.el.scrollIntoView({ block: "center" }); } catch (e) {} }
        }, 200);
      }
      document.addEventListener("click", function (event) {
        var tg = event.target;
        if (!tg || !tg.closest) return;
        var resumeBtn = tg.closest(".fa-cont-resume");
        var dismissBtn = tg.closest(".fa-cont-dismiss");
        if (resumeBtn || dismissBtn) {
          var card = tg.closest(".fa-cont-card");
          var key = card ? card.getAttribute("data-placekey") : null;
          var place = key ? faPlaceByKey(key) : null;
          if (resumeBtn) { faResumePlace(place || undefined); return; }
          faListenClear(key || undefined);
          return;
        }
      });
      window.addEventListener("pagehide", function () { faListenCapture(); });
      document.addEventListener("visibilitychange", function () { if (document.hidden) faListenCapture(); });
      faListenPlaces = null;
      faListenPlace = faPlacesRead().length ? faPlacesRead()[0] : faListenStoreRead();
      if (faListenPlaces && faListenPlaces.length) faPlacesWrite();
      faRenderContinue();
      setInterval(function () { faListenCapture(); }, 1000);

      window.__FA = {
        player: faPlayer, page: function () { return faPage; },
        resumePlace: faResumePlace, clearPlace: faListenClear, places: faPlacesRead,
        pressBar: faPressBar, pressBlock: faPressBlock, pressVerses: faPressVerses,
        stop: function () { faStopAll(true); },
        selectionStart: faSelectionStart, mainQueue: faBuildMainQueue, verseQueue: faBuildVerseQueue,
        unitStartTime: faUnitStartTime, seekOffset: faSeekOffset, recPath: faRecPath,
        sync: faSync, version: 1
      };
      faSync();
      setInterval(faSync, 300);
    