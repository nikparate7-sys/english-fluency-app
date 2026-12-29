(function () {
  "use strict";
  var TOTAL = window.CURRICULUM.length;
  var KEY = "englishFluencyApp.v1";
  var AI_KEY = "englishFluencyApp.ai.v1";
  var VOICE_KEY = "englishFluencyApp.voice.v1";
  var HINDI_VOICE_KEY = "englishFluencyApp.hindiVoice.v1";
  var FRIENDLY_INTRO = "Heyy! It's me, Mia. I missed you so much! Don't worry about mistakes at all, okay? We'll just talk like friends and learn together.";
  var ICON_PLAY = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var ICON_MIC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v5a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z"/></svg>';
  var ICON_PHONE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';

  var MONTH_NAMES = {
    1: "Mahina 1 - Foundation (Day 1-30)",
    2: "Mahina 2 - Daily Conversation (Day 31-60)",
    3: "Mahina 3 - Intermediate (Day 61-90)",
    4: "Mahina 4 - Advanced Speaking (Day 91-120)",
    5: "Mahina 5 - Fluency Speed (Day 121-150)",
    6: "Mahina 6 - Final Fluent (Day 151-180)"
  };
  var VIDEO_WEEK = {
    1: { learn: "Daily use English sentences Hindi meaning for beginners spoken English", listen: "English listening practice for beginners easy story with subtitles" },
    2: { learn: "Spoken English daily conversation practice in Hindi beginners", listen: "English conversation listening practice subtitles at shop and office" },
    3: { learn: "Past tense and future tense English speaking practice Hindi", listen: "English story listening practice yesterday and tomorrow subtitles" },
    4: { learn: "Fluent English conversation shadowing practice with subtitles", listen: "Job interview and daily conversation English listening subtitles" }
  };
  var VIDEO_PHASE = {
    2: { learn: "Daily conversation English roleplay practice Hindi subtitles", listen: "English conversation listening practice subtitles real life" },
    3: { learn: "English past tense storytelling speaking practice Hindi intermediate", listen: "English story listening practice subtitles intermediate" },
    4: { learn: "Job interview English speaking practice Hindi", listen: "English meeting and interview conversation subtitles" },
    5: { learn: "Fluent English speaking shadowing one minute topic practice", listen: "English listening practice without subtitles intermediate story" },
    6: { learn: "English fluency final conversation practice interview mock test", listen: "Advanced English conversation listening no subtitles practice" }
  };
  var WEEK_SPEAK_TASKS = {
    1: { hi: "Bina dekhe apna introduction bolo: tumhara naam, tum kahan se ho, kahan rehte ho, English kyun seekhna hai.", en: "Introduce yourself without looking: your name, where you are from, where you live, why you want to learn English.", keywords: ["my name", "i am from", "i live"], sample: "My name is Rahul. I am from India and I live in Delhi.", sampleHi: "Mera naam Rahul hai. Main Bharat se hu aur Delhi mein rehta hu." },
    2: { hi: "Bina dekhe dukaan ya office ki baat bolo: tumhe kya chahiye, daam kitna hai, kripya madad karo.", en: "Speak about a shop or office situation without looking.", keywords: ["i want", "how much", "please", "i need"], sample: "I want this shirt. How much is this?", sampleHi: "Mujhe ye shirt chahiye. Ye kitne ka hai?" },
    3: { hi: "Bina dekhe bolo: kal tumne kya kiya, aur kal tum kya karoge.", en: "Speak without looking: what you did yesterday and what you will do tomorrow.", keywords: ["yesterday", "tomorrow", "i will"], sample: "Yesterday I went to work. Tomorrow I will practice English.", sampleHi: "Kal main kaam par gaya. Kal main English practice karunga." },
    4: { hi: "Bina dekhe poori baat bolo: apna introduction do, roz English practice karte ho, aur dhanyavaad bolo.", en: "Speak a full conversation without looking: introduce yourself, mention daily practice, say thank you.", keywords: ["i am", "every day", "practice", "english"], sample: "I am fine. I practice English every day.", sampleHi: "Main theek hu. Main roz English ki practice karta hu." }
  };
  var PHASE_SPEAK_TASKS = {
    2: { hi: "Bina dekhe aaj kahan ja rahe ho, kiske saath ja rahe ho, aur wahan kya karoge - bolo.", en: "Speak without looking: where you are going today, with whom, and what you will do there.", keywords: ["i am going", "with", "please"], sample: "I am going to the market with my friend.", sampleHi: "Main apne dost ke saath bazaar ja raha hu." },
    3: { hi: "Bina dekhe bolo: kal tumne kya kiya, kal kya karoge, aur English kyun zaroori hai.", en: "Speak without looking: what you did yesterday, what you will do tomorrow, and why English is important.", keywords: ["yesterday", "tomorrow", "because"], sample: "Yesterday I went to the market. Tomorrow I will learn English because it is important.", sampleHi: "Kal main bazaar gaya. Kal main English sikhunga kyunki ye zaroori hai." },
    4: { hi: "Bina dekhe interview wala introduction do: naam, shahar, naukri aur tajurba.", en: "Give a job interview introduction without looking: name, city, job and experience.", keywords: ["my name", "i am from", "experience"], sample: "My name is Rahul. I am from Delhi and I have experience.", sampleHi: "Mera naam Rahul hai. Main Delhi se hu aur mere paas tajurba hai." },
    5: { hi: "Bina dekhe ek minute bolo: subah se raat tak tumhara din kaisa hota hai. Pehle, phir, uske baad, aakhir mein - ye sab use karo.", en: "Speak for one minute without looking about your full day. Use firstly, then, after that, finally.", keywords: ["every morning", "then", "after that", "finally"], sample: "Every morning I wake up early. Then I go to the market. After that I work. Finally I practice English.", sampleHi: "Roz subah main jaldi uthta hu. Phir main bazaar jata hu. Uske baad main kaam karta hu. Aakhir mein English practice karta hu." },
    6: { hi: "Bina dekhe final introduction do aur apna sapna bolo: naam, shahar, kaam, aur agle saal ka plan.", en: "Give your final introduction and dream without looking: name, city, work, and next year plan.", keywords: ["my name", "next year", "dream", "fluent"], sample: "My name is Rahul. Next year I will get a good job and my dream is to speak English fluently.", sampleHi: "Mera naam Rahul hai. Agle saal mujhe achhi naukri milegi aur mera sapna fluently English bolna hai." }
  };

  var CATEGORY_LABELS = {
    tense: "Tense (Past / Future)",
    article: "Article (a / an / the)",
    subjectverb: "Subject-Verb (He goes)",
    auxiliary: "Helping Verb (am/is/are/do/will)",
    question: "Question Banana",
    preposition: "Preposition (in / on / at)",
    plural: "Plural (two books)",
    wordorder: "Word Order",
    vocab: "Words / Spelling"
  };
  var MAJOR_CATS = { tense: 1, subjectverb: 1, auxiliary: 1, question: 1, wordorder: 1 };
  var ADAPTIVE_PLANS = {
    tense: "Kal pehle 'kal gaya tha' (went, ate) aur 'kal karunga' (will go) wali practice hogi.",
    article: "Kal pehle a/an wale chhote sentence ki practice hogi, jaise 'a student', 'an apple'.",
    subjectverb: "Kal pehle 'He goes', 'She plays' wali practice hogi - He/She ke saath verb mein s lagta hai.",
    auxiliary: "Kal pehle am/is/are wale sentence ki practice hogi, jaise 'I am happy', 'He is a teacher'.",
    question: "Kal pehle sawaal banana seekhoge, jaise 'Where do you live?' aur 'What is your name?'",
    preposition: "Kal pehle in/on/at wali practice hogi, jaise 'in the morning', 'at night', 'at 7 o'clock'.",
    plural: "Kal pehle number ke saath zyada wale words ki practice hogi, jaise 'two books', 'three days'.",
    wordorder: "Kal pehle sahi order mein sentence bolne ki practice hogi - pehle suno, phir bina dekhe bolo.",
    vocab: "Kal pehle naye words yaad karne ki practice hogi - suno, bolo aur likho."
  };

  // ---------- Fine grammar checker dictionaries ----------
  var PAST_BASE = { went: "go", ate: "eat", watched: "watch", played: "play", visited: "visit", bought: "buy", met: "meet", helped: "help", travelled: "travel", traveled: "travel", saw: "see", got: "get", gave: "give", took: "take", came: "come", spoke: "speak", told: "tell", learned: "learn", learnt: "learn" };
  var BASE_PAST = {};
  Object.keys(PAST_BASE).forEach(function (k) { if (!BASE_PAST[PAST_BASE[k]]) BASE_PAST[PAST_BASE[k]] = k; });
  var PRESENT_VERBS = ["go", "eat", "watch", "play", "visit", "buy", "meet", "help", "travel", "see", "get", "give", "take", "come", "speak", "tell", "learn", "work", "live", "like", "want", "need", "know", "say", "make", "drink", "cook", "walk", "study", "finish", "start", "call", "send", "talk", "sit", "sleep", "rest", "read", "do", "have"];
  var PRESENT_SET = {};
  PRESENT_VERBS.forEach(function (v) { PRESENT_SET[v] = 1; });
  function thirdForm(v) {
    if (v === "have") return "has";
    if (/(s|x|z|ch|sh)$/.test(v)) return v + "es";
    if (/[^aeiou]y$/.test(v)) return v.slice(0, -1) + "ies";
    return v + "s";
  }
  var THIRD_REVERSE = {};
  PRESENT_VERBS.forEach(function (v) { THIRD_REVERSE[thirdForm(v)] = v; });
  function ingForm(v) {
    if (/ie$/.test(v)) return v.slice(0, -2) + "ying";
    if (/e$/.test(v) && !/ee$/.test(v)) return v.slice(0, -1) + "ing";
    return v + "ing";
  }
  var ING_REVERSE = {};
  PRESENT_VERBS.forEach(function (v) { ING_REVERSE[ingForm(v)] = v; });
  var JOB_WORDS = ["student", "teacher", "doctor", "farmer", "driver", "engineer", "worker", "shopkeeper"];
  var ADJ_WORDS = ["happy", "sad", "tired", "busy", "ready", "fine", "good", "well", "hungry", "thirsty", "hot", "cold", "sick", "free", "angry"];
  var SINGULAR_PLURAL = { day: "days", book: "books", friend: "friends", brother: "brothers", sister: "sisters", car: "cars", room: "rooms", ticket: "tickets", minute: "minutes", hour: "hours", student: "students", teacher: "teachers", shirt: "shirts", apple: "apples", egg: "eggs", box: "boxes", glass: "glasses", boy: "boys", girl: "girls", word: "words", phone: "phones" };
  var NUMBER_WORDS = { two: 1, three: 1, four: 1, five: 1, six: 1, seven: 1, eight: 1, nine: 1, ten: 1 };
  var BE_WORDS = { am: 1, is: 1, are: 1 };
  var CORRECT_BE = { i: "am", he: "is", she: "is", it: "is", you: "are", we: "are", they: "are" };
  var VOWEL_EXCEPTIONS = { university: 1, one: 1, useful: 1, user: 1, european: 1 };
  var COMPARATIVE_FIX = { "more better": "better", "more easier": "easier", "more faster": "faster", "more happier": "happier", "more bigger": "bigger", "more easy": "easier", "more big": "bigger", "more good": "better", "more happy": "happier" };

  var state = loadState();
  var selectedDay = Math.min(state.currentDay, TOTAL);
  var speakResults = {}, speakTranscripts = {}, typeResults = {}, typeAttempts = {}, quizResults = {}, quizAnswered = {};
  var finalSpeakPct = null, finalTranscript = "";
  var adaptiveCat = null, adaptiveItems = [], adaptiveFlash = "";
  var callState = null;
  var aiFlash = "";

  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recognizer = null;

  function defaultState() {
    return { currentDay: 1, completed: {}, completedOn: {}, attempts: {}, mistakes: [], xp: 0, practiceDates: [], callScores: {} };
  }
  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return defaultState();
      var s = JSON.parse(raw), d = defaultState();
      for (var k in d) if (s[k] !== undefined) d[k] = s[k];
      d.currentDay = Math.max(1, Math.min(TOTAL, d.currentDay || 1));
      if (!d.callScores) d.callScores = {};
      if (!d.mistakes) d.mistakes = [];
      d.mistakes.forEach(function (m) { if (!m.cat || !CATEGORY_LABELS[m.cat]) m.cat = "vocab"; });
      return d;
    } catch (e) { return defaultState(); }
  }
  function saveState() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  function lesson(day) {
    for (var i = 0; i < window.CURRICULUM.length; i++) if (window.CURRICULUM[i].day === day) return window.CURRICULUM[i];
    return window.CURRICULUM[0];
  }
  function phaseOf(dayObj) { return dayObj.month || Math.ceil(dayObj.day / 30); }
  function getVideoPlan(dayObj) {
    if (dayObj.day <= 30) return VIDEO_WEEK[dayObj.week] || VIDEO_WEEK[1];
    return VIDEO_PHASE[phaseOf(dayObj)] || VIDEO_PHASE[2];
  }
  function getSpeakTask(dayObj) {
    if (dayObj.day <= 30) return WEEK_SPEAK_TASKS[dayObj.week] || WEEK_SPEAK_TASKS[1];
    return PHASE_SPEAK_TASKS[phaseOf(dayObj)] || PHASE_SPEAK_TASKS[2];
  }
  function todayStr() { return new Date().toISOString().slice(0, 10); }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  // ---------- Baarik galti checker (Deep Check - rules) ----------
  function normalize(s) {
    return String(s || "").toLowerCase().replace(/['’]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }
  function tokens(s) { var n = normalize(s); return n ? n.split(" ") : []; }
  function wordOverlap(target, transcript) {
    var t = tokens(target), h = tokens(transcript);
    if (!t.length) return 0;
    var pool = {};
    h.forEach(function (w) { pool[w] = (pool[w] || 0) + 1; });
    var hit = 0;
    t.forEach(function (w) { if (pool[w] > 0) { hit++; pool[w]--; } });
    return Math.round((hit / t.length) * 100);
  }
  function levenshtein(a2, b2) {
    var m = a2.length, n = b2.length;
    if (!m) return n;
    if (!n) return m;
    var prev = [], cur = [], i2, j2;
    for (j2 = 0; j2 <= n; j2++) prev[j2] = j2;
    for (i2 = 1; i2 <= m; i2++) {
      cur[0] = i2;
      for (j2 = 1; j2 <= n; j2++) {
        var cost = a2.charAt(i2 - 1) === b2.charAt(j2 - 1) ? 0 : 1;
        cur[j2] = Math.min(prev[j2] + 1, cur[j2 - 1] + 1, prev[j2 - 1] + cost);
      }
      prev = cur.slice();
    }
    return prev[n];
  }
  function analyzeFine(expected, attempt, exact) {
    var issues = [];
    var seen = {};
    function push(cat, wrong, correct, explain) {
      var key2 = cat + "|" + wrong + "|" + correct;
      if (seen[key2]) return;
      seen[key2] = 1;
      issues.push({ cat: cat, wrong: wrong, correct: correct, explain: explain });
    }
    var tk = tokens(attempt);
    var joined = " " + tk.join(" ") + " ";
    var expTk = tokens(expected || "");
    if (!tk.length) {
      push("vocab", "(kuchh nahi bola/likha)", expected || "", "Kuchh bola hi nahi gaya. Pehle sahi sentence suno, phir dobara bolo.");
      return issues;
    }
    // repeated word
    for (var i = 1; i < tk.length; i++) {
      if (tk[i] === tk[i - 1] && tk[i] !== "very") {
        push("wordorder", tk[i - 1] + " " + tk[i], tk[i], "Ek hi word dobara aa gaya hai. Ek baar hi bolo.");
        break;
      }
    }
    // comparative double
    Object.keys(COMPARATIVE_FIX).forEach(function (ph) {
      if (joined.indexOf(" " + ph + " ") !== -1) {
        push("vocab", ph, COMPARATIVE_FIX[ph], "'" + ph.split(" ")[1] + "' khud hi comparative hai, iske pehle 'more' nahi lagta.");
      }
    });
    // did + past verb ; will + to ; will + past
    for (var j = 0; j < tk.length; j++) {
      if ((tk[j] === "did" || tk[j] === "didnt") && PAST_BASE[tk[j + 1]]) {
        push("auxiliary", tk[j] + " " + tk[j + 1], (tk[j] === "did" ? "did " : "didnt ") + PAST_BASE[tk[j + 1]], "'did' ke baad hamesha base verb aata hai (go, eat), past form nahi (went, ate).");
      }
      if (tk[j] === "will" && tk[j + 1] === "to") {
        push("auxiliary", "will to " + (tk[j + 2] || ""), "will " + (tk[j + 2] || ""), "'will' ke baad seedha base verb aata hai, beech mein 'to' nahi lagta.");
      }
      if (tk[j] === "will" && PAST_BASE[tk[j + 1]]) {
        push("tense", "will " + tk[j + 1], "will " + PAST_BASE[tk[j + 1]], "'will' future ke liye hai, iske baad base verb aata hai: will go, will eat.");
      }
      var MODAL = { can: 1, could: 1, will: 1, should: 1, must: 1 };
      if (MODAL[tk[j]]) {
        if (tk[j + 1] === "to") {
          push("auxiliary", tk[j] + " to " + (tk[j + 2] || ""), tk[j] + " " + (tk[j + 2] || ""), "'" + tk[j] + "' ke baad seedha base verb aata hai, beech mein 'to' nahi lagta.");
        }
        if (PAST_BASE[tk[j + 1]]) {
          push("tense", tk[j] + " " + tk[j + 1], tk[j] + " " + PAST_BASE[tk[j + 1]], "'" + tk[j] + "' ke baad base verb aata hai (can go, will eat), past form nahi.");
        }
        if (THIRD_REVERSE[tk[j + 1]]) {
          push("auxiliary", tk[j] + " " + tk[j + 1], tk[j] + " " + THIRD_REVERSE[tk[j + 1]], "'" + tk[j] + "' ke baad base verb aata hai, usmein s wala form nahi lagta: " + tk[j] + " " + THIRD_REVERSE[tk[j + 1]] + ".");
        }
        if (ING_REVERSE[tk[j + 1]]) {
          push("auxiliary", tk[j] + " " + tk[j + 1], tk[j] + " " + ING_REVERSE[tk[j + 1]], "'" + tk[j] + "' ke baad -ing wala form nahi aata, seedha base verb bolo: " + tk[j] + " " + ING_REVERSE[tk[j + 1]] + ".");
        }
      }
    }
    // subject + be agreement, missing be, third person, reverse third, be + base verb
    var subjects = { i: 1, you: 1, he: 1, she: 1, it: 1, we: 1, they: 1 };
    for (var k = 0; k < tk.length - 1; k++) {
      var subj = tk[k], nxt = tk[k + 1];
      if (CORRECT_BE[subj] && BE_WORDS[nxt] && nxt !== CORRECT_BE[subj]) {
        push("auxiliary", subj + " " + nxt, subj + " " + CORRECT_BE[subj], "'" + cap(subj) + "' ke saath '" + CORRECT_BE[subj] + "' aata hai.");
      }
      if (subjects[subj] && (ADJ_WORDS.indexOf(nxt) !== -1 || JOB_WORDS.indexOf(nxt) !== -1) && !BE_WORDS[tk[k + 2]]) {
        var be = CORRECT_BE[subj] || "am";
        var corr = subj + " " + be + (JOB_WORDS.indexOf(nxt) !== -1 ? " " + (/^[aeiou]/.test(nxt) ? "an " : "a ") + nxt : " " + nxt);
        push("auxiliary", subj + " " + nxt, corr, "'" + cap(subj) + "' ke baad '" + be + "' lagana zaroori hai: " + corr + ".");
      }
      if ((subj === "he" || subj === "she" || subj === "it") && PRESENT_SET[nxt]) {
        push("subjectverb", subj + " " + nxt, subj + " " + thirdForm(nxt), "He/She/It ke saath verb mein 's/es' lagta hai: " + subj + " " + thirdForm(nxt) + ".");
      }
      if ((subj === "i" || subj === "you" || subj === "we" || subj === "they") && THIRD_REVERSE[nxt]) {
        push("subjectverb", subj + " " + nxt, subj + " " + THIRD_REVERSE[nxt], "'" + cap(subj) + "' ke saath verb ka base form aata hai: " + subj + " " + THIRD_REVERSE[nxt] + " (s wala form nahi).");
      }
      if ((subj === "he" || subj === "she" || subj === "it") && nxt === "dont") {
        push("auxiliary", subj + " dont", subj + " doesnt", "'" + cap(subj) + "' ke saath 'dont' nahi, 'doesnt' aata hai: " + subj + " doesnt.");
      }
      if ((subj === "i" || subj === "you" || subj === "we" || subj === "they") && nxt === "doesnt") {
        push("auxiliary", subj + " doesnt", subj + " dont", "'" + cap(subj) + "' ke saath 'doesnt' nahi, 'dont' aata hai: " + subj + " dont.");
      }
    }
    for (var b = 0; b < tk.length - 1; b++) {
      if (BE_WORDS[tk[b]] && PRESENT_SET[tk[b + 1]]) {
        push("auxiliary", tk[b] + " " + tk[b + 1], tk[b] + " " + ingForm(tk[b + 1]), "'" + tk[b] + "' ke baad verb-ing aata hai (am going, is playing) ya sirf base verb bolo bina am/is ke.");
      }
      if (BE_WORDS[tk[b]] && JOB_WORDS.indexOf(tk[b + 1]) !== -1) {
        var art = /^[aeiou]/.test(tk[b + 1]) ? "an" : "a";
        push("article", tk[b] + " " + tk[b + 1], tk[b] + " " + art + " " + tk[b + 1], "Job/profession se pehle 'a/an' lagta hai: " + tk[b] + " " + art + " " + tk[b + 1] + ".");
      }
    }
    // a/an vowel rule
    for (var a = 0; a < tk.length - 1; a++) {
      var wNext = tk[a + 1];
      if (tk[a] === "a" && /^[aeiou]/.test(wNext) && !VOWEL_EXCEPTIONS[wNext]) {
        push("article", "a " + wNext, "an " + wNext, "Vowel sound (a, e, i, o, u) se pehle 'an' aata hai: an " + wNext + ".");
      }
      if (tk[a] === "an" && !/^[aeiou]/.test(wNext) && !VOWEL_EXCEPTIONS[wNext]) {
        push("article", "an " + wNext, "a " + wNext, "Consonant sound se pehle 'a' aata hai: a " + wNext + ".");
      }
    }
    // preposition time
    var prepFixes = [
      ["at morning", "in the morning"], ["at afternoon", "in the afternoon"], ["at evening", "in the evening"],
      ["on morning", "in the morning"], ["on evening", "in the evening"], ["on afternoon", "in the afternoon"], ["on night", "at night"],
      ["in morning", "in the morning"], ["in afternoon", "in the afternoon"], ["in evening", "in the evening"]
    ];
    prepFixes.forEach(function (pf) {
      if (joined.indexOf(" " + pf[0] + " ") !== -1) {
        push("preposition", pf[0], pf[1], "Time ke saath sahi preposition hai '" + pf[1] + "' (subah/shaam = in the..., raat = at night).");
      }
    });
    for (var p = 0; p < tk.length - 2; p++) {
      if (tk[p] === "in" && tk[p + 2] === "oclock") {
        push("preposition", "in " + tk[p + 1] + " oclock", "at " + tk[p + 1] + " oclock", "Exact time (7 o'clock) se pehle 'at' lagta hai, 'in' nahi.");
      }
    }
    // chhoti galtiyan: pronoun case, missing be, to+verb, want+a/an, to the place, extra words
    if (tk.length) {
      var subjCaseMap = { me: "I", him: "He", her: "She" };
      if (subjCaseMap[tk[0]]) {
        push("subjectverb", tk[0], subjCaseMap[tk[0]], "Sentence ki shuruaat mein '" + subjCaseMap[tk[0]] + "' aata hai, '" + tk[0] + "' nahi: " + subjCaseMap[tk[0]] + " " + (tk[1] || "") + ".");
      }
    }
    for (var sb = 0; sb < tk.length - 1; sb++) {
      var SUBJ_BE2 = { i: "am", you: "are", he: "is", she: "is", it: "is", we: "are", they: "are" };
      if (SUBJ_BE2[tk[sb]] && ING_REVERSE[tk[sb + 1]]) {
        push("auxiliary", tk[sb] + " " + tk[sb + 1], tk[sb] + " " + SUBJ_BE2[tk[sb]] + " " + tk[sb + 1], "'" + cap(tk[sb]) + "' ke baad helping verb lagta hai: " + tk[sb] + " " + SUBJ_BE2[tk[sb]] + " " + tk[sb + 1] + ".");
      }
      if (BE_WORDS[tk[sb]] && BE_WORDS[tk[sb + 1]]) {
        push("auxiliary", tk[sb] + " " + tk[sb + 1], CORRECT_BE[tk[sb - 1]] || tk[sb], "Ek hi helping verb lagta hai, do nahi: " + (CORRECT_BE[tk[sb - 1]] || tk[sb]) + ".");
      }
      if (tk[sb] === "to" && THIRD_REVERSE[tk[sb + 1]]) {
        push("auxiliary", "to " + tk[sb + 1], "to " + THIRD_REVERSE[tk[sb + 1]], "'to' ke baad base verb aata hai, s wala form nahi: to " + THIRD_REVERSE[tk[sb + 1]] + ".");
      }
      if (tk[sb] === "to" && ING_REVERSE[tk[sb + 1]]) {
        push("auxiliary", "to " + tk[sb + 1], "to " + ING_REVERSE[tk[sb + 1]], "'to' ke baad -ing wala form nahi aata, base verb bolo: to " + ING_REVERSE[tk[sb + 1]] + ".");
      }
      var WANT_VERBS = { want: 1, wants: 1, need: 1, needs: 1, buy: 1, bought: 1, have: 1, has: 1 };
      if (WANT_VERBS[tk[sb]] && typeof COUNTABLE_WORDS !== "undefined" && COUNTABLE_WORDS[tk[sb + 1]]) {
        var artW = /^[aeiou]/.test(tk[sb + 1]) ? "an" : "a";
        push("article", tk[sb] + " " + tk[sb + 1], tk[sb] + " " + artW + " " + tk[sb + 1], "Is word se pehle '" + artW + "' lagta hai: " + tk[sb] + " " + artW + " " + tk[sb + 1] + ".");
      }
      var THE_PLACE = { market: 1, park: 1, station: 1, library: 1, mall: 1, hotel: 1, temple: 1, beach: 1, village: 1, museum: 1 };
      if (tk[sb] === "to" && THE_PLACE[tk[sb + 1]]) {
        push("article", "to " + tk[sb + 1], "to the " + tk[sb + 1], "Is jagah se pehle 'the' lagta hai: to the " + tk[sb + 1] + ".");
      }
    }
    var REDUNDANT_PHRASES = [["discuss about", "discuss"], ["return back", "return"], ["repeat again", "repeat"], ["cousin brother", "cousin"], ["cousin sister", "cousin"]];
    REDUNDANT_PHRASES.forEach(function (rp) {
      if (joined.indexOf(" " + rp[0] + " ") !== -1) {
        push("vocab", rp[0], rp[1], "'" + rp[0].split(" ")[1] + "' extra hai, sirf '" + rp[1] + "' bolo.");
      }
    });
    // plural after number
    for (var n = 0; n < tk.length - 1; n++) {
      if (NUMBER_WORDS[tk[n]] && SINGULAR_PLURAL[tk[n + 1]]) {
        push("plural", tk[n] + " " + tk[n + 1], tk[n] + " " + SINGULAR_PLURAL[tk[n + 1]], "Number ke baad hamesha plural aata hai: " + tk[n] + " " + SINGULAR_PLURAL[tk[n + 1]] + ".");
      }
    }
    // question formation: wh + subject without aux
    var WH = { where: 1, what: 1, when: 1, why: 1, how: 1, who: 1, which: 1 };
    var AUX = { do: 1, does: 1, did: 1, is: 1, am: 1, are: 1, can: 1, could: 1, will: 1 };
    if (tk.length >= 3 && WH[tk[0]] && !AUX[tk[1]] && !AUX[tk[2]]) {
      if (tk[1] === "your" || tk[1] === "my" || tk[1] === "his" || tk[1] === "her") {
        push("question", tk[0] + " " + tk[1] + " " + tk[2], tk[0] + " is " + tk[1] + " " + tk[2], "Sawaal mein helping verb 'is' miss ho gaya hai: " + tk[0] + " is " + tk[1] + " " + tk[2] + "?");
      } else if (subjects[tk[1]]) {
        var auxGuess = (tk[1] === "he" || tk[1] === "she" || tk[1] === "it") ? "does" : "do";
        push("question", tk[0] + " " + tk[1] + " " + tk[2], tk[0] + " " + auxGuess + " " + tk[1] + " " + tk[2], "Sawaal banate time '" + auxGuess + "' lagana padta hai: " + tk[0] + " " + auxGuess + " " + tk[1] + " " + tk[2] + "?");
      }
    }
    // tense time markers
    var hasPastMarker = joined.indexOf(" yesterday ") !== -1 || joined.indexOf(" last night ") !== -1 || joined.indexOf(" last week ") !== -1 || joined.indexOf(" last year ") !== -1 || joined.indexOf(" last sunday ") !== -1 || joined.indexOf(" ago ") !== -1;
    var hasFutureMarker = joined.indexOf(" tomorrow ") !== -1 || joined.indexOf(" next week ") !== -1 || joined.indexOf(" next year ") !== -1 || joined.indexOf(" next month ") !== -1;
    var hasPastVerb = tk.some(function (w) { return PAST_BASE[w]; });
    if (hasPastMarker) {
      for (var v = 0; v < tk.length; v++) {
        if (BASE_PAST[tk[v]] && BASE_PAST[tk[v]] !== tk[v] && tk[v - 1] !== "did" && tk[v - 1] !== "didnt" && tk[v - 1] !== "do" && tk[v - 1] !== "does") {
          push("tense", tk[v], BASE_PAST[tk[v]], "'" + (joined.indexOf(" yesterday ") !== -1 ? "Yesterday" : "Beete hue time") + "' matlab baat beet gayi hai, isliye past form lagega: '" + BASE_PAST[tk[v]] + "' (bina 'yesterday' ke bhi past hi lagega jab baat purane din ki ho).");
          break;
        }
      }
    }
    if (hasFutureMarker && hasPastVerb) {
      var pv = tk.filter(function (w) { return PAST_BASE[w]; })[0];
      push("tense", pv, "will " + PAST_BASE[pv], "'Tomorrow/Next' matlab aane wala time hai, isliye 'will + base verb' lagega: will " + PAST_BASE[pv] + ".");
    }
    if (hasFutureMarker && !joined.indexOf(" will ") && tk[0] !== "what" && tk[0] !== "when") {
      var ti = tk.indexOf("tomorrow");
      if (ti >= 0 && subjects[tk[ti + 1]] && BASE_PAST[tk[ti + 2]]) {
        push("tense", tk[ti + 1] + " " + tk[ti + 2], tk[ti + 1] + " will " + tk[ti + 2], "'Tomorrow' ke saath aadat wali baat nahi, plan ki baat hai: '" + tk[ti + 1] + " will " + tk[ti + 2] + "' bolo.");
      }
    }
    // exact-sentence comparison issues (type task / adaptive / shadowing exact steps)
    if (exact && expTk.length) {
      var ov = wordOverlap(expected, attempt);
      var expArt = expTk.filter(function (w) { return w === "a" || w === "an" || w === "the"; }).length;
      var attArt = tk.filter(function (w) { return w === "a" || w === "an" || w === "the"; }).length;
      if (ov < 60) {
        if (!issues.some(function (x) { return x.cat === "vocab"; })) {
          push("vocab", attempt, expected, "Kuchh important words miss ho gaye hain. Sahi sentence hai: " + expected + ".");
        }
      } else if (normalize(attempt) !== normalize(expected)) {
        var expSetSpell = {};
        expTk.forEach(function (w) { expSetSpell[w] = 1; });
        var spellShown = 0;
        var seenSpell = {};
        tk.forEach(function (aw) {
          if (spellShown >= 2 || seenSpell[aw]) return;
          seenSpell[aw] = 1;
          if (expSetSpell[aw] || aw.length < 4) return;
          var bestSpell = "", bestDist = 99;
          expTk.forEach(function (ew) {
            if (Math.abs(ew.length - aw.length) > 2) return;
            var d2 = levenshtein(aw, ew);
            if (d2 < bestDist) { bestDist = d2; bestSpell = ew; }
          });
          var spellLimit = aw.length >= 7 ? 2 : 1;
          if (bestSpell && bestDist > 0 && bestDist <= spellLimit) {
            spellShown++;
            push("vocab", aw, bestSpell, "Spelling mein chhoti galat hai: '" + aw + "' ki jagah '" + bestSpell + "' likho.");
          }
        });
        var stripArt = function (arr) { return arr.filter(function (w) { return w !== "a" && w !== "an" && w !== "the"; }).join(" "); };
        if (expArt > attArt && !issues.some(function (x) { return x.cat === "article"; })) {
          push("article", attempt, expected, "Ek chhota word (a/an/the) miss ho gaya hai. Sahi sentence: " + expected + ".");
        } else if (stripArt(expTk) !== stripArt(tk)) {
          if (ov >= 60 && ov < 90 && !issues.some(function (x) { return x.cat === "vocab"; })) {
            push("vocab", attempt, expected, "Kuchh words galat/spelling alag hai. Sahi sentence: " + expected + ".");
          } else if (spellShown === 0 && !issues.some(function (x) { return x.cat === "wordorder"; })) {
            push("wordorder", attempt, expected, "Words sahi hain lekin order gadbad hai. Sahi order: " + expected + ".");
          }
        }
      }
    }
    if (!exact && expTk.length) {
      var expSetNE = {};
      expTk.forEach(function (w) { expSetNE[w] = 1; });
      var seenSpellNE = {};
      var shownNE = 0;
      tk.forEach(function (aw) {
        if (shownNE >= 2 || seenSpellNE[aw]) return;
        seenSpellNE[aw] = 1;
        if (expSetNE[aw] || aw.length < 4) return;
        var bestNE = "", bestDistNE = 99;
        expTk.forEach(function (ew) {
          if (Math.abs(ew.length - aw.length) > 2) return;
          var d3 = levenshtein(aw, ew);
          if (d3 < bestDistNE) { bestDistNE = d3; bestNE = ew; }
        });
        var limNE = aw.length >= 8 ? 2 : 1;
        if (bestNE && bestDistNE > 0 && bestDistNE <= limNE) {
          shownNE++;
          push("vocab", aw, bestNE, "Spelling mein chhoti galat hai: '" + aw + "' ki jagah '" + bestNE + "' bolo.");
        }
      });
    }
    return issues;
  }

  function streakCount() {
    if (!state.practiceDates.length) return 0;
    var set = {};
    state.practiceDates.forEach(function (d) { set[d] = true; });
    var cur = new Date();
    if (!set[cur.toISOString().slice(0, 10)]) cur.setDate(cur.getDate() - 1);
    var n = 0;
    while (set[cur.toISOString().slice(0, 10)]) { n++; cur.setDate(cur.getDate() - 1); }
    return n;
  }
  function avgAccuracy() {
    var vals = Object.keys(state.completed).map(function (k) { return state.completed[k]; });
    if (!vals.length) return 0;
    return Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length);
  }
  function avgCallScore() {
    var vals = Object.keys(state.callScores || {}).map(function (k) { return state.callScores[k]; });
    if (!vals.length) return 0;
    return Math.round(vals.reduce(function (a, b) { return a + b; }, 0) / vals.length);
  }
  var voiceCache = [];
  function refreshVoices() {
    try {
      if ("speechSynthesis" in window) voiceCache = window.speechSynthesis.getVoices() || [];
    } catch (e) { voiceCache = []; }
    return voiceCache;
  }
  function femaleScore(v) {
    var n = (v.name || "").toLowerCase();
    var score = 0;
    if ((v.lang || "").toLowerCase().indexOf("en") === 0) score += 10;
    var femaleNames = ["neerja", "heera", "priya", "veena", "aria", "jenny", "zira", "samantha", "karen", "moira", "fiona", "serena", "tessa", "female", "woman"];
    for (var i = 0; i < femaleNames.length; i++) { if (n.indexOf(femaleNames[i]) !== -1) { score += 60; break; } }
    if (n.indexOf("google us english") !== -1) score += 40;
    var maleNames = ["david", "mark", "daniel", "alex", "fred", "george", "brian", "rishi", "hemant", "male voice", "guy"];
    for (var j = 0; j < maleNames.length; j++) { if (n.indexOf(maleNames[j]) !== -1) { score -= 70; break; } }
    return score;
  }
  function bestFemaleVoice() {
    var voices = refreshVoices();
    var enVoices = voices.filter(function (v) { return (v.lang || "").toLowerCase().indexOf("en") === 0; });
    var pool = enVoices.length ? enVoices : voices;
    if (!pool.length) return null;
    var sorted = pool.slice().sort(function (a2, b2) { return femaleScore(b2) - femaleScore(a2); });
    return sorted[0] || null;
  }
  function pickVoice(overrideURI) {
    var voices = refreshVoices();
    function findByURI(uri) {
      if (!uri) return null;
      for (var i = 0; i < voices.length; i++) { if (voices[i].voiceURI === uri) return voices[i]; }
      return null;
    }
    var chosen = findByURI(overrideURI) || null;
    if (!chosen) {
      try { chosen = findByURI(localStorage.getItem(VOICE_KEY) || ""); } catch (e) {}
    }
    return chosen || bestFemaleVoice();
  }
  function populateVoiceSelect() {
    var sel = document.getElementById("assistant-voice");
    if (!sel) return;
    var voices = refreshVoices();
    var status = document.getElementById("voice-status");
    if (!voices.length) {
      if (status) status.textContent = "Voice list load ho rahi hai... Chrome mein female voices milti hain";
      return;
    }
    var saved = "";
    try { saved = localStorage.getItem(VOICE_KEY) || ""; } catch (e) {}
    sel.innerHTML = "";
    var autoOpt = document.createElement("option");
    autoOpt.value = "";
    var best = bestFemaleVoice();
    autoOpt.textContent = "Auto Female Voice (Recommended)" + (best ? " - " + best.name : "");
    sel.appendChild(autoOpt);
    var sorted = voices.slice().sort(function (a2, b2) { return femaleScore(b2) - femaleScore(a2); });
    sorted.forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = v.name + " (" + v.lang + ")" + (femaleScore(v) > 20 ? " - Female" : femaleScore(v) < 0 ? " - Male" : "");
      sel.appendChild(opt);
    });
    if (saved) sel.value = saved;
    if (status) {
      var current = pickVoice("");
      status.textContent = current ? ("Abhi chal rahi voice: " + current.name) : "Female voice ready hai";
    }
  }
  function speakText(text, onend, voiceURIOverride, rateOverride) {
    try {
      if (!("speechSynthesis" in window)) { if (onend) onend(); return; }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      var voice = pickVoice(voiceURIOverride || "");
      if (voice) { u.voice = voice; u.lang = voice.lang || "en-US"; }
      else { u.lang = "en-US"; }
      u.rate = rateOverride || 0.9;
      if (onend) { u.onend = onend; u.onerror = onend; }
      window.speechSynthesis.speak(u);
    } catch (e) { if (onend) onend(); }
  }
  function pickHindiVoice(overrideURI) {
    var voices = refreshVoices();
    function findByURI(uri) {
      if (!uri) return null;
      for (var i = 0; i < voices.length; i++) { if (voices[i].voiceURI === uri) return voices[i]; }
      return null;
    }
    var chosen = findByURI(overrideURI) || null;
    if (!chosen) { try { chosen = findByURI(localStorage.getItem(HINDI_VOICE_KEY) || ""); } catch (e) {} }
    if (chosen) return chosen;
    var hiVoices = voices.filter(function (v) { return (v.lang || "").toLowerCase().indexOf("hi") === 0; });
    if (!hiVoices.length) return null;
    hiVoices.sort(function (a2, b2) { return femaleScore(b2) - femaleScore(a2); });
    return hiVoices[0] || null;
  }
  function naturalizeSpeech(text) {
    return String(text || "")
      .replace(/\bI am\b/g, "I'm").replace(/\bYou are\b/g, "You're").replace(/\bWe are\b/g, "We're")
      .replace(/\bIt is\b/g, "It's").replace(/\bThat is\b/g, "That's").replace(/\bWhat is\b/g, "What's")
      .replace(/\bI do not\b/g, "I don't").replace(/\bdo not\b/g, "don't").replace(/\bcannot\b/g, "can't")
      .replace(/\bwill not\b/g, "won't").replace(/\bLet us\b/g, "Let's").replace(/\bI will\b/g, "I'll")
      .replace(/\bYou will\b/g, "You'll").replace(/\bI would\b/g, "I'd").replace(/\bI have\b/g, "I've");
  }
  function speakSegments(segments, onend, enVoiceURI) {
    try {
      if (!("speechSynthesis" in window)) { if (onend) onend(); return; }
      window.speechSynthesis.cancel();
      var segs = (segments || []).filter(function (s) { return s && s.t && String(s.t).trim(); });
      if (!segs.length) { if (onend) onend(); return; }
      var idxSeg = 0;
      function nextSeg() {
        if (idxSeg >= segs.length) { if (onend) onend(); return; }
        var seg = segs[idxSeg++];
        var u = new SpeechSynthesisUtterance(seg.lang === "en" ? naturalizeSpeech(seg.t) : seg.t);
        if (seg.lang === "hi") {
          var hv = pickHindiVoice("");
          if (hv) { u.voice = hv; u.lang = hv.lang || "hi-IN"; }
          else {
            var evF = pickVoice(enVoiceURI || "");
            if (evF) { u.voice = evF; u.lang = evF.lang || "en-US"; } else { u.lang = "hi-IN"; }
          }
        } else {
          var ev = pickVoice(enVoiceURI || "");
          if (ev) { u.voice = ev; u.lang = ev.lang || "en-US"; } else { u.lang = "en-US"; }
        }
        u.rate = 0.92;
        u.pitch = 1.03;
        u.onend = function () { nextSeg(); };
        u.onerror = function () { nextSeg(); };
        window.speechSynthesis.speak(u);
      }
      nextSeg();
    } catch (e) { if (onend) onend(); }
  }
  function populateHindiVoiceSelect() {
    var sel = document.getElementById("hindi-voice");
    if (!sel) return;
    var status = document.getElementById("hindi-voice-status");
    var voices = refreshVoices().filter(function (v) { return (v.lang || "").toLowerCase().indexOf("hi") === 0; });
    var saved = "";
    try { saved = localStorage.getItem(HINDI_VOICE_KEY) || ""; } catch (e) {}
    sel.innerHTML = "";
    var autoOpt = document.createElement("option");
    autoOpt.value = "";
    var best = voices.length ? voices.slice().sort(function (a2, b2) { return femaleScore(b2) - femaleScore(a2); })[0] : null;
    autoOpt.textContent = "Auto Hindi Voice (Recommended)" + (best ? " - " + best.name : "");
    sel.appendChild(autoOpt);
    voices.slice().sort(function (a2, b2) { return femaleScore(b2) - femaleScore(a2); }).forEach(function (v) {
      var opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = v.name + " (" + v.lang + ")" + (femaleScore(v) > 20 ? " - Female" : femaleScore(v) < 0 ? " - Male" : "");
      sel.appendChild(opt);
    });
    if (saved) sel.value = saved;
    if (status) status.textContent = best ? ("Hindi voice: " + best.name + " (jab Hindi bolna hoga to ye chalegi)") : "Is device par Hindi voice nahi mili - phone ke Chrome mein milti hai, tab Mia sahi Hindi mein bolegi";
  }
  function yt(term) { return "https://www.youtube.com/results?search_query=" + encodeURIComponent(term); }
  function startListening(onText, onError, timeoutMs, onInterim, pauseMs) {
    if (!SR) { onError("no"); return; }
    var settled = false;
    var rec = null;
    var lastInterim = "";
    var pauseTimer = null;
    function clearPause() { if (pauseTimer) { clearTimeout(pauseTimer); pauseTimer = null; } }
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      clearPause();
      try { if (rec) rec.stop(); } catch (e) {}
      onError("timeout");
    }, timeoutMs || 10000);
    function done(fn, arg) {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      clearPause();
      fn(arg);
    }
    function armPause() {
      if (!pauseMs || !onInterim) return;
      clearPause();
      pauseTimer = setTimeout(function () {
        if (settled || !lastInterim) return;
        settled = true;
        clearTimeout(timer);
        clearPause();
        try { if (rec) rec.stop(); } catch (e) {}
        onText(lastInterim);
      }, pauseMs);
    }
    try {
      if (recognizer) { try { recognizer.stop(); } catch (e) {} }
      rec = new SR();
      recognizer = rec;
      rec.lang = "en-IN"; rec.interimResults = !!onInterim; rec.maxAlternatives = 1;
      rec.onresult = function (ev) {
        var res = ev.results[0];
        if (res.isFinal) { done(onText, res[0].transcript || ""); }
        else {
          lastInterim = res[0].transcript || "";
          if (onInterim) onInterim(lastInterim);
          armPause();
        }
      };
      rec.onerror = function () { done(onError, "err"); };
      rec.onend = function () {
        if (recognizer === rec) recognizer = null;
        if (!settled && lastInterim) { done(onText, lastInterim); }
        else if (!settled) { settled = true; clearTimeout(timer); clearPause(); onError("timeout"); }
      };
      rec.start();
    } catch (e) { done(onError, "err"); }
  }
  function categoryCounts() {
    var counts = {};
    state.mistakes.forEach(function (m) { var c = m.cat || "vocab"; counts[c] = (counts[c] || 0) + 1; });
    return counts;
  }
  function topCategory() {
    var counts = categoryCounts();
    var best = null, bestN = 0;
    var order = ["tense", "subjectverb", "auxiliary", "question", "article", "preposition", "plural", "wordorder", "vocab"];
    order.forEach(function (c) { if ((counts[c] || 0) > bestN) { bestN = counts[c]; best = c; } });
    return best ? { cat: best, count: bestN } : null;
  }
  function addMistake(en, hi, day, cat, attempt) {
    if (!en) return false;
    if (!CATEGORY_LABELS[cat]) cat = "vocab";
    for (var i = 0; i < state.mistakes.length; i++) {
      if (state.mistakes[i].en === en && state.mistakes[i].cat === cat) {
        state.mistakes[i].attempt = attempt || state.mistakes[i].attempt;
        state.mistakes[i].day = day;
        return false;
      }
    }
    state.mistakes.push({ en: en, hi: hi, day: day, cat: cat, attempt: attempt || "" });
    return true;
  }
  function recordIssues(expectedEn, expectedHi, day, attemptText) {
    var issues = analyzeFine(expectedEn, attemptText || "", true);
    issues.forEach(function (is) { addMistake(expectedEn, expectedHi, day, is.cat, attemptText || ""); });
    return issues;
  }
  function mistakeBadge(cat) { return '<span class="badge amber">' + esc(CATEGORY_LABELS[cat] || CATEGORY_LABELS.vocab) + '</span>'; }

  // ---------- Optional Deep AI check ----------
  function aiSettings() {
    try { var s = JSON.parse(localStorage.getItem(AI_KEY) || "{}"); return { key: s.key || "", model: s.model || "gpt-4o-mini" }; }
    catch (e) { return { key: "", model: "gpt-4o-mini" }; }
  }
  function deepCheckAI(transcript, prompt, sample) {
    var s = aiSettings();
    if (!s.key) return Promise.resolve([]);
    var payload = {
      model: s.model || "gpt-4o-mini", temperature: 0.2,
      messages: [
        { role: "system", content: "You are a strict but kind English teacher for a Hindi speaker. Find every small grammar, tense, article, word order and vocabulary mistake in the USER answer for the given prompt. Reply ONLY with JSON like {\"issues\":[{\"category\":\"tense\",\"wrong\":\"...\",\"correct\":\"...\",\"explain\":\"short Hindi+English mix explanation\"}]}. Categories only: tense, article, subjectverb, auxiliary, question, preposition, plural, wordorder, vocab. If no mistake, issues empty array." },
        { role: "user", content: "Prompt: " + prompt + "\nSample correct answer: " + sample + "\nUser said: " + transcript }
      ]
    };
    return fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + s.key },
      body: JSON.stringify(payload)
    }).then(function (resp) {
      if (!resp.ok) throw new Error("AI " + resp.status);
      return resp.json();
    }).then(function (data) {
      var txt = (((data.choices || [])[0] || {}).message || {}).content || "";
      var m = txt.match(/\{[\s\S]*\}/);
      if (!m) return [];
      var parsed = JSON.parse(m[0]);
      var arr = parsed.issues || [];
      return arr.map(function (it) {
        var cat = CATEGORY_LABELS[it.category] ? it.category : "vocab";
        return { cat: cat, wrong: String(it.wrong || ""), correct: String(it.correct || ""), explain: String(it.explain || "") };
      }).filter(function (it) { return it.wrong && it.correct; });
    });
  }

  function renderStats() {
    document.getElementById("stat-day").textContent = state.currentDay + "/" + TOTAL;
    document.getElementById("stat-xp").textContent = state.xp;
    document.getElementById("stat-acc").textContent = avgAccuracy() + "%";
    document.getElementById("stat-streak").textContent = streakCount() + " din";
  }
  function selfCheckHTML(kind, idx) {
    if (kind === "final") {
      return '<div class="row"><button class="btn green small" data-action="final-self" data-value="100">Maine pura bola</button>' +
        '<button class="btn amber small" data-action="final-self" data-value="50">Thoda bola</button>' +
        '<button class="btn secondary small" data-action="final-self" data-value="0">Nahi bola</button></div>';
    }
    return '<div class="row"><button class="btn green small" data-action="self-speak" data-idx="' + idx + '" data-value="100">Maine sahi bola</button>' +
      '<button class="btn amber small" data-action="self-speak" data-idx="' + idx + '" data-value="0">Dobara bolunga</button></div>';
  }
  function quizOptions(dayObj, idx) {
    var pool = [];
    window.CURRICULUM.forEach(function (d) { d.words.forEach(function (w) { pool.push(w); }); });
    var correct = dayObj.words[idx];
    var opts = [correct];
    var stepN = 1;
    while (opts.length < 3 && stepN < pool.length) {
      var cand = pool[(dayObj.day * 11 + idx * 7 + stepN * 13) % pool.length];
      var dup = opts.some(function (o) { return o[1] === cand[1] || o[0] === cand[0]; });
      if (!dup && cand[1] !== correct[1]) opts.push(cand);
      stepN++;
    }
    opts.sort(function (a, b) { return ((a[0].charCodeAt(0) + idx * 3) % 5) - ((b[0].charCodeAt(0) + idx * 3) % 5); });
    return opts;
  }

  function adaptiveBannerHTML() {
    var top = topCategory();
    if (!top) {
      return '<div class="card" style="border-left:6px solid var(--green);"><h3 style="margin-top:0;">Tumhari Galtiyon Ke Hisaab Se Practice</h3>' +
        '<p class="muted" style="margin:0;">Abhi koi badi galti record nahi hui hai. Naya lesson karo — galti hogi to kal ki practice usi ke hisaab se banegi.</p></div>';
    }
    return '<div class="card" style="border-left:6px solid var(--amber);"><h3 style="margin-top:0;">Tumhari Galtiyon Ke Hisaab Se Aaj Ki Practice</h3>' +
      '<p style="margin:0 0 8px;">Sabse zyada galti: <b>' + esc(CATEGORY_LABELS[top.cat]) + '</b> (' + top.count + ' galtiyan). ' + esc(ADAPTIVE_PLANS[top.cat]) + '</p>' +
      '<div class="row"><button class="btn amber" data-action="switch-tab" data-tab="adaptive">Galti Wali Practice Kholo</button>' +
      '<button class="btn mic" data-action="start-adaptive-call">Is Galti Ki Call Karo</button></div></div>';
  }

  function renderToday() {
    var box = document.getElementById("todayContent");
    var dayObj = lesson(selectedDay);
    speakResults = {}; speakTranscripts = {}; typeResults = {}; typeAttempts = {}; quizResults = {}; quizAnswered = {};
    finalTranscript = "";
    var savedCall = state.callScores ? state.callScores[selectedDay] : undefined;
    finalSpeakPct = (savedCall !== undefined ? savedCall : null);

    if (selectedDay > state.currentDay) {
      box.innerHTML = '<div class="card"><h2>Ye din abhi band hai</h2><p class="muted">Pehle aaj wala Din ' + state.currentDay + ' pura karo. Score zyada aaya to agla din khud khul jayega.</p>' +
        '<button class="btn" data-action="goto-day" data-day="' + state.currentDay + '">Din ' + state.currentDay + ' par jao</button></div>';
      renderStats(); return;
    }

    var doneScore = state.completed[selectedDay];
    var doneToday = state.completedOn[selectedDay] === todayStr();
    var pctDone = Math.round((selectedDay / TOTAL) * 100);
    var plan = getVideoPlan(dayObj);
    var speakTask = getSpeakTask(dayObj);
    var phase = phaseOf(dayObj);

    var h = "";
    h += '<div class="card"><span class="badge blue">Din ' + dayObj.day + ' / ' + TOTAL + '</span> <span class="badge amber">' + esc(dayObj.phaseName ? ("Mahina " + phase + " - " + dayObj.phaseName) : MONTH_NAMES[phase]) + '</span>';
    if (dayObj.day <= 30) h += ' <span class="badge blue">Week ' + dayObj.week + '</span>';
    if (doneScore !== undefined) h += ' <span class="badge green">Best Score: ' + doneScore + '%</span>';
    if (savedCall !== undefined) h += ' <span class="badge green">Call Score: ' + savedCall + '%</span>';
    h += '<h2 style="margin-top:10px;">' + esc(dayObj.title) + '</h2>';
    h += '<p class="muted" style="margin:0;">' + esc(dayObj.goal) + '</p>';
    h += '<div class="progress"><div style="width:' + pctDone + '%"></div></div>';
    h += '<p class="muted" style="font-size:15px;margin:0;">Tum poore course ke <b>' + pctDone + '%</b> tak pahunch gaye ho. Abhi Din ' + dayObj.day + ' chal raha hai.</p>';
    if (doneToday && selectedDay === state.currentDay) {
      h += '<div class="result-box good"><b>Aaj ka task tum kar chuke ho.</b><br>Kal naya task milega. Aaj revision kar sakte ho, ya main ready hu to next day khol sakte ho.<br><br>' +
        (selectedDay < TOTAL ? '<button class="btn green" data-action="force-next">Main ready hu - Next Day Kholo</button>' : '') + '</div>';
    }
    h += '</div>';

    h += adaptiveBannerHTML();

    h += '<div class="card"><h3 style="margin-top:0;">Kaise karna hai? Bas 3 aasan step</h3><div class="howto-grid">' +
      '<div><b>1. Video dekho</b><span>10 minute suno</span></div>' +
      '<div><b>2. Suno, bolo, likho</b><span>Step 1, 2, 3 karo</span></div>' +
      '<div><b>3. Mia se baat karo</b><span>Call par bina dekhe bolo</span></div></div></div>';

    h += '<div class="card"><h2>Pehle Video Dekho (10 minute)</h2>';
    h += '<p class="muted">Button dabao, video khulegi. Video wala bole to pause karke tum bhi bolo.</p>';
    h += '<div class="video-box">';
    h += '<div class="video-item"><b>Video 1: Hindi mein samjhane wali</b><br><span class="muted">Ismein naya English seekhoge.</span>' +
      '<br><br><a href="' + yt(plan.learn) + '" target="_blank" rel="noopener">Video Dekho →</a></div>';
    h += '<div class="video-item"><b>Video 2: Sirf English sunne wali</b><br><span class="muted">Aaj ka topic:</span> ' + esc(dayObj.titleEn) +
      '<br><br><a href="' + yt(dayObj.titleEn + " English listening practice subtitles") + '" target="_blank" rel="noopener">Video Dekho →</a>' +
      '<br><span class="muted" style="font-size:14px;">Pehli baar subtitle ON, dusri baar subtitle OFF karke suno.</span></div>';
    h += '</div></div>';

    h += '<div class="card"><h2>Step 1: Suno Aur Bolo</h2>';
    h += '<p class="muted">Pehle <b>Suno</b> dabao aur suno. Phir <b>Mic se Bolo</b> dabakar wahi sentence bolo. Galti hogi to app bata dega kahan galti hai.</p>';
    dayObj.sentences.forEach(function (s, i) {
      h += '<div class="sentence"><div class="en">' + esc(s[0]) + '</div><div class="hi">' + esc(s[1]) + '</div>';
      h += '<div class="row"><button class="btn small secondary" data-action="listen" data-en="' + esc(s[0]) + '">' + ICON_PLAY + 'Suno</button>';
      if (SR) h += '<button class="btn small mic" data-action="mic-speak" data-idx="' + i + '">' + ICON_MIC + 'Mic se Bolo</button>';
      else h += '<span class="muted" style="align-self:center;">Mic nahi mila - neeche khud batao:</span>' + selfCheckHTML("speak", i);
      h += '<button class="btn small amber" data-action="explain-sentence" data-en="' + esc(s[0]) + '" data-hi="' + esc(s[1]) + '">Samjhao — Bolo</button>';
      h += '</div><div class="feedback" id="speak-fb-' + i + '"></div></div>';
    });
    h += '<h3>Aaj ke naye words <span class="muted" style="font-size:14px;">(dabao — Mia bolkar samjhayegi)</span></h3><div class="row">';
    dayObj.words.forEach(function (w) { h += '<button class="badge blue" style="border:0;min-height:42px;" data-action="explain-word" data-en="' + esc(w[0]) + '" data-hi="' + esc(w[1]) + '">' + esc(w[0]) + ' = ' + esc(w[1]) + '</button>'; });
    h += '</div></div>';

    h += '<div class="card"><h2>Step 2: Likho</h2>';
    h += '<p class="muted">Hindi padho, yaad karke English likho. Galti hogi to app bata dega kahan galti hui.</p>';
    dayObj.sentences.slice(0, 3).forEach(function (s, i) {
      h += '<div class="sentence"><div><b>Hindi:</b> ' + esc(s[1]) + '</div>';
      h += '<input class="task-input" id="type-' + i + '" type="text" autocomplete="off" placeholder="English mein yahan likho...">';
      h += '<div class="row"><button class="btn small" data-action="check-type" data-idx="' + i + '">Check Karo</button></div>';
      h += '<div class="feedback" id="type-fb-' + i + '"></div></div>';
    });
    h += '</div>';

    h += '<div class="card"><h2>Step 3: Chhota Quiz</h2><p class="muted">Sahi matlab chuno.</p>';
    dayObj.words.forEach(function (w, qi) {
      h += '<div style="margin:16px 0;"><b>"' + esc(w[0]) + '" ka matlab kya hai?</b><div id="quiz-' + qi + '">';
      quizOptions(dayObj, qi).forEach(function (opt) {
        h += '<button class="quiz-opt" data-action="quiz-opt" data-qi="' + qi + '" data-value="' + esc(opt[1]) + '">' + esc(opt[1]) + '</button>';
      });
      h += '</div><div class="feedback" id="quiz-fb-' + qi + '"></div></div>';
    });
    h += '</div>';

    h += '<div class="card"><h2>Mia Ke Saath Call Par Baat Karo</h2>';
    h += '<p class="muted">Mia se English mein baat karo. Galti hogi to Mia beech mein rok kar friendly tareeke se sahi kar degi. Baat tab tak chalegi jab tak tum band nahi karoge.</p>';
    h += '<div class="row"><button class="btn mic" data-action="switch-tab" data-tab="call">' + ICON_PHONE + 'Mia Se Call Karo</button></div></div>';

    h += '<div class="card"><h2>Step 4: Bina Dekhe Bolo</h2>';
    h += '<p class="muted">' + esc(speakTask.hi) + '</p><p class="muted" style="font-size:15px;">English hint: ' + esc(speakTask.en) + '</p>';
    h += '<div class="row">';
    if (SR) h += '<button class="btn mic" data-action="mic-final">' + ICON_MIC + 'Mic se Bolo</button>';
    h += '<button class="btn secondary" data-action="listen" data-en="' + esc(speakTask.en) + '">' + ICON_PLAY + 'Hint Suno</button></div>';
    if (!SR) h += '<p class="muted">Mic nahi mila, isliye khud batao tumne kitna bola:</p>' + selfCheckHTML("final");
    h += '<div class="feedback" id="final-fb">' + (savedCall !== undefined ? '<span class="ok">Call wala score pehle se save hai: ' + savedCall + '%</span>' : '') + '</div>';
    h += '<hr style="border:0;border-top:1px solid #e2e8f0;margin:18px 0;">';
    h += '<div class="stepper" aria-label="Aaj ke steps">' +
      '<div class="stepdot" id="stepdot-1"><span>1</span>Suno-Bolo</div>' +
      '<div class="stepdot" id="stepdot-2"><span>2</span>Likho</div>' +
      '<div class="stepdot" id="stepdot-3"><span>3</span>Quiz</div>' +
      '<div class="stepdot" id="stepdot-4"><span>4</span>Bina Dekhe</div></div>';
    h += '<div id="task-progress" class="muted">Tumne <b>0 / 4</b> hisse pure kiye</div>';
    h += '<br><button class="btn green" data-action="complete-test" style="font-size:18px;padding:16px 24px;">Aaj Ka Test Khatam Karo</button>';
    h += '<div id="resultArea"></div></div>';

    if (dayObj.day > 1) {
      h += '<div class="card"><h3 style="margin-top:0;">Revision chahiye?</h3><p class="muted">Pichhla din dobara dekhna hai to ye button dabao.</p>' +
        '<button class="btn secondary" data-action="goto-day" data-day="' + (dayObj.day - 1) + '">Pichhla din dobara dekho</button></div>';
    }

    box.innerHTML = h;
    updateTaskProgress();
    renderStats();
  }

  function updateTaskProgress() {
    var el = document.getElementById("task-progress");
    if (!el) return;
    var dayObj = lesson(selectedDay);
    var done = [
      Object.keys(speakResults).length >= dayObj.sentences.length,
      Object.keys(typeResults).length >= 3,
      Object.keys(quizResults).length >= dayObj.words.length,
      finalSpeakPct !== null
    ];
    var parts = done.filter(Boolean).length;
    done.forEach(function (dVal, i) {
      var dot = document.getElementById("stepdot-" + (i + 1));
      if (dot) dot.classList.toggle("done", !!dVal);
    });
    el.innerHTML = "Tumne <b>" + parts + " / 4</b> hisse pure kiye" + (parts === 4 ? " — Sab ho gaya! Ab neeche bada wala button dabao." : " — Upar wale steps tick hote jayenge jaise jaise tum karoge.");
  }

  function completeTest() {
    var dayObj = lesson(selectedDay);
    var missing = [];
    if (Object.keys(speakResults).length < dayObj.sentences.length) missing.push("Step 1 (sab sentence mic se bolo)");
    if (Object.keys(typeResults).length < 3) missing.push("Step 2 (3 typing check karo)");
    if (Object.keys(quizResults).length < dayObj.words.length) missing.push("Step 3 (poora quiz karo)");
    if (finalSpeakPct === null) missing.push("Step 4 (bina dekhe bolo ya call karo)");
    var area = document.getElementById("resultArea");
    if (missing.length) {
      area.innerHTML = '<div class="result-box mid"><b>Abhi test pura nahi hua.</b><br>Ye baaki hai: ' + esc(missing.join(", ")) + '</div>';
      area.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    var speakVals = dayObj.sentences.map(function (s, i) { return speakResults[i] || 0; });
    var speakPct = Math.round(speakVals.reduce(function (a, b) { return a + b; }, 0) / speakVals.length);
    var typePct = Math.round((Object.keys(typeResults).filter(function (k) { return typeResults[k]; }).length / 3) * 100);
    var quizPct = Math.round((Object.keys(quizResults).filter(function (k) { return quizResults[k]; }).length / dayObj.words.length) * 100);
    var total = Math.round(speakPct * 0.35 + typePct * 0.30 + quizPct * 0.20 + finalSpeakPct * 0.15);

    // Baarik galtiyan category ke hisaab se record karo — yahi kal ki practice decide karegi
    dayObj.sentences.forEach(function (s, i) {
      if (speakTranscripts[i]) recordIssues(s[0], s[1], dayObj.day, speakTranscripts[i]);
      else if ((speakResults[i] || 0) < 60) addMistake(s[0], s[1], dayObj.day, "vocab", "");
    });
    dayObj.sentences.slice(0, 3).forEach(function (s, i) {
      if (!typeResults[i]) recordIssues(s[0], s[1], dayObj.day, typeAttempts[i] || "");
    });
    dayObj.words.forEach(function (w, qi) { if (!quizResults[qi]) addMistake(w[0], w[1], dayObj.day, "vocab", ""); });

    var prevBest = state.completed[selectedDay] || 0;
    if (total > prevBest) {
      state.xp += (total - prevBest) + (prevBest === 0 ? 20 : 0);
      state.completed[selectedDay] = total;
    }
    state.attempts[selectedDay] = (state.attempts[selectedDay] || 0) + 1;
    state.completedOn[selectedDay] = todayStr();
    if (state.practiceDates.indexOf(todayStr()) === -1) state.practiceDates.push(todayStr());

    var level = "", cls = "", msg = "", unlocked = false;
    if (total >= 75) {
      level = "Bahut badhiya! Next level khul gaya"; cls = "good";
      msg = "Tumhara performance strong hai. Agla din khul gaya hai - kal wahi naya task milega, lekin pehle tumhari aaj ki galtiyon wali chhoti practice bhi hogi.";
      if (selectedDay === state.currentDay && state.currentDay < TOTAL) { state.currentDay++; unlocked = true; }
    } else if (total >= 50) {
      level = "Achha hai, thodi aur practice chahiye"; cls = "mid";
      msg = "Tum sahi raaste par ho. Aaj in galtiyon ko dobara suno-bolo (Galti Practice mein hai), phir test dobara do. 75% par next day apne aap khulega.";
    } else {
      level = "Basic wala dobara karna hoga"; cls = "low";
      msg = "Koi tension nahi - English aise hi aati hai. Aaj sirf Step 1 (suno aur bolo) dhyaan se dobara karo, aur chaaho to pichhla din revision karo. Zyada jaldi mat karo, base strong bano.";
    }
    saveState();
    var top = topCategory();
    var adaptiveLine = top ? '<br><b>Kal ki practice tumhari galti se decide hogi:</b> ' + esc(CATEGORY_LABELS[top.cat]) + ' (' + top.count + ' galtiyan) — ' + esc(ADAPTIVE_PLANS[top.cat]) : "";

    area.innerHTML =
      '<div class="result-box ' + cls + '"><h3 style="margin:0 0 8px;">' + esc(level) + ' - ' + total + '%</h3>' +
      '<b>Bolna (Mic):</b> ' + speakPct + '% &nbsp; <b>Likhna:</b> ' + typePct + '% &nbsp; <b>Quiz:</b> ' + quizPct + '% &nbsp; <b>Bina dekhe / Call:</b> ' + finalSpeakPct + '%<br><br>' +
      esc(msg) + adaptiveLine +
      '<div class="row" style="margin-top:12px;">' +
      (unlocked ? '<button class="btn green" data-action="goto-day" data-day="' + selectedDay + '">Next Day (' + selectedDay + ') Shuru Karo</button>' : "") +
      (!unlocked && selectedDay === state.currentDay && selectedDay < TOTAL ? '<button class="btn amber" data-action="force-next">Main ready hu - phir bhi Next Day Kholo</button>' : "") +
      '<button class="btn secondary" data-action="switch-tab" data-tab="adaptive">Galti Wali Practice Dekho</button></div></div>';
    area.scrollIntoView({ behavior: "smooth", block: "center" });
    renderStats(); renderRoadmap(); renderProgress();
  }

  // ---------- Call Assistant ----------
  function buildCallSteps(dayObj) {
    if (dayObj.call && dayObj.call.length) {
      return dayObj.call.map(function (s) {
        return { assistant: s.assistant, assistantHi: s.assistantHi || "", keywords: s.keywords || [], sample: s.sample || "", sampleHi: s.sampleHi || "", expectedSentence: null, day: dayObj.day };
      });
    }
    var task = getSpeakTask(dayObj);
    return [
      { assistant: "Hello! How are you today?", assistantHi: "Namaskar! Tum aaj kaise ho?", keywords: ["i am", "fine", "good", "happy", "well"], sample: "I am fine, thank you.", sampleHi: "Main theek hu, dhanyavaad.", expectedSentence: null, day: dayObj.day },
      { assistant: task.en, assistantHi: task.hi, keywords: task.keywords || [], sample: task.sample || dayObj.sentences[0][0], sampleHi: task.sampleHi || dayObj.sentences[0][1], expectedSentence: null, day: dayObj.day },
      { assistant: "Now say this sentence in English.", assistantHi: "Hindi dekh kar English mein bolo: " + dayObj.sentences[1][1], keywords: [], sample: dayObj.sentences[1][0], sampleHi: dayObj.sentences[1][1], expectedSentence: dayObj.sentences[1][0], day: dayObj.day },
      { assistant: "Very good. Now say this one in English.", assistantHi: "Hindi dekh kar English mein bolo: " + dayObj.sentences[3][1], keywords: [], sample: dayObj.sentences[3][0], sampleHi: dayObj.sentences[3][1], expectedSentence: dayObj.sentences[3][0], day: dayObj.day }
    ];
  }
  function buildAdaptiveCallSteps(cat) {
    var items = state.mistakes.filter(function (m) { return (m.cat || "vocab") === cat; }).slice(-3);
    var steps = [
      { assistant: "Hello! Lets practice your weak point together. Are you ready?", assistantHi: "Namaskar! Tumhari kamzor galti ki practice karte hain. Taiyaar ho?", keywords: ["ready", "yes", "i am ready", "ok"], sample: "I am ready.", sampleHi: "Main taiyaar hu.", expectedSentence: null, day: selectedDay }
    ];
    items.forEach(function (m) {
      steps.push({ assistant: "Please say this sentence in English.", assistantHi: "Hindi dekh kar bolo: " + m.hi, keywords: [], sample: m.en, sampleHi: m.hi, expectedSentence: m.en, day: m.day || selectedDay });
    });
    return steps;
  }
  var ENDLESS_TOPICS = [
    ["Tell me about your day today. How was it?", "Apne aaj ke din ke baare mein batao. Kaisa raha?", ["today", "went", "happy"], "Today I went to work and I practiced English. I am happy.", "Aaj main kaam par gaya aur maine English practice ki. Main khush hu."],
    ["What is your favourite food, and why do you like it?", "Tumhara pasandida khana kya hai, aur tumhe kyun pasand hai?", ["because", "like", "food"], "My favourite food is rice because it is very tasty.", "Mera pasandida khana chawal hai kyunki ye bahut swad hai."],
    ["Tell me about your family.", "Apne parivaar ke baare mein batao.", ["family", "mother", "father"], "I live with my family. My mother and father are very kind.", "Main apne parivaar ke saath rehta hu. Meri mummy aur papa bahut dayalu hain."],
    ["Who is your best friend? Tell me about him or her.", "Tumhara sabse achha dost kaun hai? Uske baare mein batao.", ["friend", "kind", "always"], "My best friend is very kind. He always helps me.", "Mera sabse achha dost bahut dayalu hai. Woh hamesha meri madad karta hai."],
    ["What do you like to do in your free time?", "Free time mein tumhe kya karna pasand hai?", ["free time", "like", "music"], "In my free time I like music and I talk with my friends.", "Free time mein mujhe sangeet pasand hai aur main apne doston se baat karta hu."],
    ["Where do you want to travel one day? Why there?", "Ek din tum kahan ghoomne jaana chahoge? Kyun wahan?", ["travel", "because", "beautiful"], "I want to travel to Delhi one day because it is a beautiful city.", "Main ek din Delhi jaana chahta hu kyunki ye ek sundar shahar hai."],
    ["Tell me about your childhood. What did you like to play?", "Apne bachpan ke baare mein batao. Tumhe kya khelna pasand tha?", ["childhood", "play", "when"], "In my childhood I liked to play cricket with my friends.", "Bachpan mein mujhe apne doston ke saath cricket khelna pasand tha."],
    ["What movie did you watch recently? Did you like it?", "Tumne haal mein kaunsi film dekhi? Tumhe pasand aayi?", ["movie", "liked", "story"], "I watched a movie recently and I liked its story very much.", "Maine haal mein ek film dekhi aur mujhe uski kahani bahut pasand aayi."],
    ["What kind of music do you like?", "Tumhe kis tarah ka sangeet pasand hai?", ["music", "like", "song"], "I like old songs because they are very sweet.", "Mujhe purane gaane pasand hain kyunki ye bahut meethhe hain."],
    ["What is your dream for the future?", "Bhavishya ke liye tumhara sapna kya hai?", ["dream", "will", "future"], "My dream is to get a good job and speak English fluently.", "Mera sapna hai ki mujhe achhi naukri mile aur main fluently English bolun."],
    ["What did you do last Sunday?", "Pichhle Ravivaar tumne kya kiya?", ["last sunday", "went", "played"], "Last Sunday I went to the park and played with my friends.", "Pichhle Ravivaar main park gaya aur apne doston ke saath khela."],
    ["What will you do tomorrow?", "Tum kal kya karoge?", ["tomorrow", "will"], "Tomorrow I will go to work and practice English in the evening.", "Kal main kaam par jaunga aur shaam ko English practice karunga."],
    ["Tell me about your city or village.", "Apne shahar ya gaon ke baare mein batao.", ["city", "village", "people"], "My city is very busy and the people here are kind.", "Mera shahar bahut vyast hai aur yahan ke log dayalu hain."],
    ["What makes you happy?", "Tumhe kis cheez se khushi milti hai?", ["happy", "family", "friends"], "My family and my friends make me very happy.", "Mera parivaar aur mere dost mujhe bahut khush karte hain."],
    ["What are you learning in English these days?", "In dino tum English mein kya seekh rahe ho?", ["learning", "english", "speaking"], "These days I am learning speaking English every day.", "In dino main roz English bolna seekh raha hu."],
    ["Tell me about a happy memory from your life.", "Apni zindagi ki ek khush yaad batao.", ["happy", "memory", "day"], "I remember a very happy day with my family.", "Mujhe apne parivaar ke saath ek bahut khush din yaad hai."],
    ["What did you eat today?", "Tumne aaj kya khaya?", ["eat", "today", "food"], "Today I ate rice and vegetables for lunch.", "Aaj maine dopahar ko chawal aur sabzi khayi."],
    ["What are your plans for this weekend?", "Is weekend ke liye tumhara plan kya hai?", ["weekend", "plan", "will"], "This weekend I will rest and talk with my family.", "Is weekend main aaram karunga aur apne parivaar se baat karunga."],
    ["Describe your best friend in English.", "Apne sabse achhe dost ko English mein describe karo.", ["friend", "kind", "happy"], "My friend is kind and he makes me happy every day.", "Mera dost dayalu hai aur woh mujhe roz khush karta hai."],
    ["Why do you want to learn English?", "Tum English kyun seekhna chahte ho?", ["english", "because", "job"], "I want to learn English because it will help me in my job and life.", "Main English isliye seekhna chahta hu kyunki ye meri naukri aur zindagi mein madad karegi."]
  ];
  var ENDLESS_FOLLOWUPS = [
    { assistant: "Why do you like it? Tell me more about it.", assistantHi: "Tumhe ye kyun pasand hai? Iske baare mein aur batao.", keywords: ["because", "like", "very"], sample: "I like it because it makes me very happy.", sampleHi: "Mujhe ye isliye pasand hai kyunki ye mujhe bahut khush karta hai." },
    { assistant: "And then what happened? Tell me more.", assistantHi: "Phir kya hua? Aur batao.", keywords: ["then", "happy", "went"], sample: "Then I went home and I was very happy.", sampleHi: "Phir main ghar gaya aur main bahut khush tha." },
    { assistant: "That sounds so interesting! What else do you want to tell me?", assistantHi: "Ye sunke bahut achha laga! Aur kya batana chahte ho?", keywords: ["also", "like", "talk"], sample: "I also like talking with my friends every day.", sampleHi: "Mujhe apne doston se roz baat karna bhi pasand hai." }
  ];
  function nextEndlessStep(cs) {
    cs.endlessCount = (cs.endlessCount || 0) + 1;
    if (cs.memoryTopic && cs.endlessCount % 4 === 1) {
      cs.memoryUsed = cs.memoryUsed || {};
      if (!cs.memoryUsed[cs.memoryTopicKey]) {
        cs.memoryUsed[cs.memoryTopicKey] = 1;
        var mt = cs.memoryTopic;
        return {
          assistant: "You mentioned " + mt.labelEn + " earlier. I would love to hear more about it. Tell me more in English.",
          assistantHi: "Tumne pehle " + mt.labelHi + " ke baare mein bataya tha. Uske baare mein aur English mein batao.",
          keywords: mt.keywords.concat(["more", "like", "very"]),
          sample: mt.sample, sampleHi: mt.sampleHi, expectedSentence: null, day: cs.day
        };
      }
    }
    if (cs.endlessCount % 3 === 0) {
      var f = ENDLESS_FOLLOWUPS[Math.floor(cs.endlessCount / 3) % ENDLESS_FOLLOWUPS.length];
      return { assistant: f.assistant, assistantHi: f.assistantHi, keywords: f.keywords, sample: f.sample, sampleHi: f.sampleHi, expectedSentence: null, day: cs.day };
    }
    if (cs.endlessCount % 5 === 2) {
      var deep = DEEP_TOPICS[Math.floor(cs.endlessCount / 5) % DEEP_TOPICS.length];
      return { assistant: deep[0], assistantHi: deep[1], keywords: deep[2], sample: deep[3], sampleHi: deep[4], expectedSentence: null, day: cs.day };
    }
    var t = ENDLESS_TOPICS[(cs.endlessTopicIdx || 0) % ENDLESS_TOPICS.length];
    cs.endlessTopicIdx = (cs.endlessTopicIdx || 0) + 1;
    return { assistant: t[0], assistantHi: t[1], keywords: t[2], sample: t[3], sampleHi: t[4], expectedSentence: null, day: cs.day };
  }
  function callTimerText() {
    if (!callState) return "";
    var sec = Math.floor((Date.now() - callState.start) / 1000);
    var mm = String(Math.floor(sec / 60)).padStart(2, "0");
    var ss = String(sec % 60).padStart(2, "0");
    return mm + ":" + ss;
  }
  function setCallStatus(txt) {
    var el = document.getElementById("call-status");
    if (el) el.textContent = txt;
  }
  function pushLog(role, text, hi, html) {
    callState.log.push({ role: role, text: text || "", hi: hi || "", html: html || "" });
  }
  function correctionHTML(issues, stepObj) {
    var h = '<div class="correction-card"><h3>Ek chhoti si correction — koi baat nahi!</h3><ul style="margin:0;padding-left:18px;">';
    issues.slice(0, 4).forEach(function (is) {
      h += '<li><span class="badge amber" style="font-size:11px;">' + esc(CATEGORY_LABELS[is.cat] || "Galti") + '</span> ' +
        '<span class="issue-wrong">' + esc(is.wrong) + '</span> → <span class="issue-right">' + esc(is.correct) + '</span><br>' + esc(is.explain) + '</li>';
    });
    h += '</ul><p style="margin:10px 0 0;"><b>Sahi sentence:</b> ' + esc(stepObj.sample) + '<br><span class="muted">' + esc(stepObj.sampleHi) + '</span></p></div>';
    return h;
  }
  function renderCall() {
    var box = document.getElementById("callContent");
    if (!box) return;
    var dayObj = lesson(selectedDay);
    if (!callState || !callState.active) {
      var steps = buildCallSteps(dayObj);
      var ai = aiSettings();
      var h = '<div class="card"><span class="badge blue">Day ' + dayObj.day + ' - ' + esc(dayObj.title) + '</span>' +
        '<h2 style="margin-top:10px;">Mia Se Call Par Baat Karo</h2>' +
        '<p class="muted">Mia bolegi, phir mic apne aap sunega — tum bas jawab do, button dabane ki zaroorat nahi hai. Beech mein galti hui to call rukegi, assistant Hindi+English mix mein samjhayega, phir tum sahi bol kar aage badhoge. Galtiyan seedha Mistake Book mein jayengi aur kal ki practice wahi decide karegi. Aur sabse khaas baat - ye call apne aap khatam nahi hogi. Jab tak tum khud Call Band nahi karoge, Mia naye-naye sawal puchti rahegi aur khulke baat karti rahegi, bilkul ek achhi dost ki tarah. Bolte-bolte atko ya Hindi mein bolna chaaho to bhi tension nahi — Mia beech mein hi Hindi mein samjhakar English mein translate kar degi aur baat wahi se aage badhegi. Call mein tum Mia se kuch bhi puch sakte ho — wo dost ki tarah jawab degi aur baat aage badhayegi.</p>' +
        '<p><b>Scenario:</b> ' + esc(dayObj.title) + ' &nbsp; <b>Call mein sawal:</b> ' + steps.length + '</p>';
      if (!SR) h += '<p class="bad">Is browser mein mic (voice recognition) nahi mila. Chrome browser mein mic chalega. Abhi ke liye call mein khud check karne wale button milenge.</p>';
      h += '<div class="row"><button class="btn green" data-action="start-call" style="font-size:17px;padding:14px 22px;">' + ICON_PHONE + 'Mia Ko Call Karo</button>' +
        '<button class="btn secondary" data-action="goto-day" data-day="' + dayObj.day + '">Pehle Lesson Dekho</button></div></div>';

      h += '<div class="card"><h2>Bas Bolo — Likhne Ki Zaroorat Nahi</h2>' +
        '<p class="muted">Call mein koi box nahi hai. Jab chaaho bolo: "isko English mein kya kehte hai" ya seedha Hindi mein jawab do — Mia wahin se English mein badal degi, samjhayegi, aur baat dost ki tarah aage badhegi.</p></div>';

      h += '<div class="card"><h2>Mia Ki Awaaz - English + Hindi</h2>' +
        '<p class="muted">English sawal ladki ki English voice mein aayega. Jab Mia Hindi mein samjhayegi to alag Hindi voice chalegi, taaki matlab saaf samajh aaye. Galti par daantegi nahi, pyaar se sahi karegi.</p>' +
        '<label><b>English voice chuno</b><select id="assistant-voice" class="ai-input"><option value="">Auto Female Voice (Recommended) - load ho rahi hai...</option></select></label>' +
        '<label style="display:block;margin-top:10px;"><b>Hindi voice chuno (samjhane ke liye)</b><select id="hindi-voice" class="ai-input"><option value="">Auto Hindi Voice (Recommended) - load ho rahi hai...</option></select></label>' +
        '<div class="row" style="margin-top:10px;"><button class="btn" data-action="test-voice">Voice Suno</button>' +
        '<span class="badge green" id="voice-status">Female voice ready hai</span>' +
        '<span class="badge blue" id="hindi-voice-status">Hindi voice ready hai</span></div>' +
        '<p class="muted" style="font-size:14px;">Note: English aur Hindi dono voices phone/computer aur browser par depend karti hain. Chrome mein dono milna aasan hai.</p></div>';

      h += '<div class="card"><h2>Baarik Galti Pakadne Wala Assistant (Optional)</h2>' +
        '<p class="muted">Bina AI ke bhi app tense, a/an, He goes, am/is/are, in/on/at, plural aur question banane ki baarik galtiyan rules se pakadta hai. Agar tum chaaho to apni AI API key (OpenAI compatible) daal sakte ho — phir har jawab deep AI se bhi check hoga aur aur baarik galtiyan milegi. Key sirf is browser mein save hoti hai, kisi ko mat bhejna.</p>' +
        '<label><b>API Key</b><input class="ai-input" id="ai-key" type="password" autocomplete="off" placeholder="sk-..." value="' + esc(ai.key) + '"></label>' +
        '<label><b>Model</b><input class="ai-input" id="ai-model" type="text" autocomplete="off" placeholder="gpt-4o-mini" value="' + esc(ai.model) + '"></label>' +
        '<div class="row" style="margin-top:10px;"><button class="btn" data-action="save-ai">Save Karo</button>' +
        '<button class="btn secondary" data-action="clear-ai">Key Hatao</button>' +
        '<span class="badge ' + (ai.key ? "green" : "amber") + '">' + (ai.key ? "Deep AI ON hai" : "Deep AI OFF - rules engine chal raha hai") + '</span></div>' +
        '<div class="feedback" id="ai-fb">' + (aiFlash ? esc(aiFlash) : "") + '</div></div>';
      box.innerHTML = h;
      populateVoiceSelect();
      populateHindiVoiceSelect();
      aiFlash = "";
      return;
    }

    var cs = callState;
    var stepObj = cs.steps[cs.idx];
    var h2 = '<div class="call-screen"><div class="call-head"><div class="call-avatar">Mia</div>' +
      '<div><h2>Mia - Tumhari English Dost</h2><div>' + esc(cs.title) + ' · Sawal ' + (cs.idx + 1) + ' chal raha hai - baat rukegi nahi!</div>' +
      '<span class="call-timer" id="call-timer">' + callTimerText() + '</span></div></div>' +
      '<div class="call-status" id="call-status">' + esc(cs.statusText || "") + '</div>' +
      '<div class="call-log" id="call-log">';
    cs.log.forEach(function (lg) {
      if (lg.role === "correction") {
        h2 += '<div class="bubble correction"><span class="who">Correction</span>' + lg.html + '</div>';
      } else if (lg.role === "user") {
        h2 += '<div class="bubble user"><span class="who">Tumne bola</span>' + esc(lg.text) + '</div>';
      } else {
        h2 += '<div class="bubble assistant"><span class="who">Assistant</span>' + esc(lg.text) + (lg.hi ? '<span class="hi-line">' + esc(lg.hi) + '</span>' : "") + '</div>';
      }
    });
    h2 += '</div>';

    if (cs.phase === "done") {
      h2 += '<div class="result-box ' + (cs.finalScore >= 75 ? "good" : cs.finalScore >= 50 ? "mid" : "low") + '" style="color:var(--ink);"><h3 style="margin:0 0 6px;">Call Khatam — Score: ' + cs.finalScore + '%</h3>' +
        esc(cs.finalMsg) + '</div>' +
        '<div class="call-actions" style="margin-top:14px;"><button class="mic-big" data-action="start-call">Dobara Call Karo</button>' +
        '<button class="btn secondary" data-action="switch-tab" data-tab="adaptive">Galti Practice Dekho</button>' +
        '<button class="btn secondary" data-action="switch-tab" data-tab="today">Aaj Ke Task Par Jao</button>' +
        '<button class="btn secondary" data-action="call-home">Call Home / Deep AI Settings</button></div>';
    } else {
      if (cs.phase === "feedback" && cs.currentIssues && cs.currentIssues.length) {
        h2 += correctionHTML(cs.currentIssues, stepObj);
      }
      h2 += '<div class="call-actions">';
      if (!SR || cs.selfFallback) {
        h2 += '<button class="btn green small" data-action="call-self" data-value="100">Maine sahi bola</button>' +
          '<button class="btn amber small" data-action="call-self" data-value="0">Mujhe abhi nahi aata</button>';
      } else {
        var pillText = cs.phase === "listening" ? "Mia sun rahi hai... Bolo" : cs.phase === "checking" ? "Check kar rahe hain..." : cs.phase === "feedback" ? "Correction suno..." : "Mia bol rahi hai... suno";
        h2 += '<div class="mic-big' + (cs.phase === "listening" ? " listening" : "") + '" aria-live="polite">' + ICON_MIC + pillText + '</div>';
      }
      h2 += '<button class="btn amber" data-action="call-explain">Samajh Nahi Aaya — Samjhao</button>' +
        '<button class="btn secondary" data-action="call-repeat">Dheere Sunao</button>' +
        '<button class="btn secondary" data-action="call-skip">Agla Sawal</button>' +
        '<button class="end-call" data-action="call-end">Call Band Karo</button></div>';
      if (cs.phase === "feedback" && !SR) h2 += '<p style="font-size:14px;opacity:.9;">Mic nahi mila — khud batao sahi bola ya dobara practice karni hai.</p>';
    }
    h2 += '</div>';
    box.innerHTML = h2;
    var logEl = document.getElementById("call-log");
    if (logEl) logEl.scrollTop = logEl.scrollHeight;
  }
  function speakStep(stepObj, done) {
    callState.phase = "speaking";
    callState.statusText = "Assistant bol raha hai... suno";
    renderCall();
    var txtToSpeak = stepObj.assistant;
    if (callState.idx === 0 && !callState.introSpoken) {
      callState.introSpoken = true;
      txtToSpeak = (callState.introText || FRIENDLY_INTRO) + " " + txtToSpeak;
    }
    callState.lastMiaText = txtToSpeak;
    speakText(txtToSpeak, function () {
      if (!callState || !callState.active || callState.phase === "done") return;
      startCallListening(0);
      if (done) done();
    });
    setTimeout(function () {
      if (callState && callState.active && callState.phase === "speaking") {
        startCallListening(0);
      }
    }, 4500);
  }
  function startCallCustom(steps, title, dayForRecord, freeChat) {
    if (callState && callState.timer) clearInterval(callState.timer);
    var memStart = loadMiaMemory();
    var introEn = memStart.name
      ? ("Heyy " + memStart.name + "! It's me, Mia. I was waiting for your call and I missed you so much! Don't worry about mistakes at all, okay? We'll just talk like friends.")
      : FRIENDLY_INTRO;
    var introHi = memStart.name
      ? ("Hi " + memStart.name + "! Main Mia hu. Main tumhare call ka wait kar rahi thi, tumhari bahut yaad aa rahi thi. Galtiyon ki tension mat lo, hum khulke baat karenge.")
      : "Hi! Main Mia hu, tumhari friendly English assistant dost. Tumse baat karke bahut khushi hui. Galtiyon ki tension mat lo, hum khulke baat karenge aur saath mein seekhenge.";
    callState = {
      active: true, steps: steps, idx: 0, attemptsOnStep: 0, stepScores: [], log: [],
      phase: "speaking", day: dayForRecord, title: title, start: Date.now(),
      recorded: {}, currentIssues: null, selfFallback: false, statusText: "Call lag rahi hai...",
      finalScore: 0, finalMsg: "", timer: null, endless: true, endlessTopicIdx: 0, endlessCount: 0, introSpoken: false,
      introText: introEn, followupUsed: {}, freeChat: !!freeChat
    };
    pushLog("assistant", introEn, introHi);
    pushLog("assistant", steps[0].assistant, steps[0].assistantHi);
    switchTab("call");
    callState.timer = setInterval(function () {
      var el = document.getElementById("call-timer");
      if (el) el.textContent = callTimerText();
    }, 1000);
    speakStep(steps[0]);
  }
  function startCall() {
    var dayObj = lesson(selectedDay);
    var openers = [
      {
        assistant: "Tell me, how was your day today? I really want to hear everything.",
        assistantHi: "Batao, aaj tumhara din kaisa raha? Main sab kuch sunna chahti hu.",
        keywords: ["today", "happy", "tired", "good", "went", "work", "school", "home"],
        sample: "Today my day was good. I went to work and I practiced English.",
        sampleHi: "Aaj mera din achha raha. Main kaam par gaya aur maine English practice ki."
      },
      {
        assistant: "Hey! What's up? Tell me, how are you feeling today, really?",
        assistantHi: "Hey! Kya chal raha hai? Batao, aaj tum sach mein kaisa mehsoos kar rahe ho?",
        keywords: ["today", "happy", "tired", "good", "fine", "work", "home"],
        sample: "I'm good today. I went to work and I practiced English.",
        sampleHi: "Main aaj theek hu. Main kaam par gaya aur maine English practice ki."
      },
      {
        assistant: "I missed you! So, did anything special happen today? Tell me everything.",
        assistantHi: "Mujhe tumhari bahut yaad aa rahi thi! Batao, aaj kuch khaas hua kya? Sab batao.",
        keywords: ["today", "happy", "went", "played", "friend", "work"],
        sample: "Today I played with my friend and I felt very happy.",
        sampleHi: "Aaj main apne dost ke saath khela aur mujhe bahut khushi hui."
      }
    ];
    var opener = openers[new Date().getDate() % openers.length];
    opener = Object.assign({}, opener, { expectedSentence: null, day: dayObj.day });
    startCallCustom([opener], dayObj.title, dayObj.day, true);
  }
  function evaluateStep(stepObj, transcript) {
    var issues = analyzeFine(stepObj.expectedSentence || stepObj.sample || "", transcript, !!stepObj.expectedSentence);
    var pct = 0, hits = 0;
    if (stepObj.expectedSentence) {
      pct = wordOverlap(stepObj.expectedSentence, transcript);
    } else if (stepObj.keywords && stepObj.keywords.length) {
      var normTxt = " " + normalize(transcript) + " ";
      stepObj.keywords.forEach(function (kw) { if (normTxt.indexOf(normalize(kw)) !== -1) hits++; });
      pct = Math.round((hits / stepObj.keywords.length) * 100);
    } else {
      pct = wordOverlap(stepObj.sample || "", transcript);
    }
    return { issues: issues, pct: pct, hits: hits };
  }
  function finishCall(partial) {
    if (!callState) return;
    if (callState.timer) { clearInterval(callState.timer); callState.timer = null; }
    try { if (recognizer) recognizer.stop(); } catch (e) {}
    var scoredSteps = callState.stepScores.filter(function (v) { return v !== undefined; });
    var totalSteps = scoredSteps.length || callState.steps.length;
    var sum = scoredSteps.reduce(function (a2, b2) { return a2 + b2; }, 0);
    var score = Math.round(sum / totalSteps);
    callState.finalScore = score;
    callState.phase = "done";
    var top = topCategory();
    var msg = partial ? "Call beech mein band ho gayi. " : "Poori call complete hui! ";
    msg += score >= 75 ? "Bahut badhiya performance! Isi hisaab se kal mushkil call milegi." :
      score >= 50 ? "Achha attempt! Gale ki galtiyan Mistake Book mein save ho gayi hain - kal ki practice wahi hogi." :
      "Koi tension nahi. Sahi sentence suno-bolo aur Galti Practice karo, kal chhote sawalon wali call milegi.";
    if (top) msg += " Sabse zyada galti type: " + (CATEGORY_LABELS[top.cat] || top.cat) + ".";
    callState.finalMsg = msg;
    pushLog("assistant", "Thank you! Call finished. Tumne bahut achha try kiya.", "Dhanyavaad! Call khatam. Tumne bahut acha try kiya.");
    var prev = (state.callScores && state.callScores[callState.day]) || 0;
    if (!state.callScores) state.callScores = {};
    if (score > prev) {
      state.callScores[callState.day] = score;
      state.xp += (score >= 75 ? 30 : score >= 50 ? 15 : 5);
    }
    if (state.practiceDates.indexOf(todayStr()) === -1) state.practiceDates.push(todayStr());
    saveState();
    if (callState.day === selectedDay) finalSpeakPct = state.callScores[callState.day];
    renderCall(); renderStats(); renderProgress(); renderRoadmap();
    speakText("Thank you so much for talking with me today. You did a wonderful job. Keep practicing every day. I am proud of you!");
  }
  function advanceCall(praiseText) {
    var cs = callState;
    cs.currentIssues = null; cs.selfFallback = false; cs.attemptsOnStep = 0;
    cs.idx++;
    if (cs.idx >= cs.steps.length) {
      // Endless baat: sawal khatam hone par assistant khud naya sawal puchegi, jab tak user call band na kare
      var newStep = nextEndlessStep(cs);
      cs.steps.push(newStep);
    }
    var stepObj = cs.steps[cs.idx];
    pushLog("assistant", stepObj.assistant, stepObj.assistantHi);
    cs.phase = "speaking";
    renderCall();
    var fillerSegs = [];
    if (praiseText) {
      if (praiseText.indexOf("English me hum aise bolenge:") === 0) {
        fillerSegs.push({ t: "English में हम ऐसे बोलेंगे:", lang: "hi" });
        fillerSegs.push({ t: praiseText.replace("English me hum aise bolenge:", "").trim(), lang: "en" });
      } else {
        fillerSegs.push({ t: praiseText, lang: "en" });
      }
      fillerSegs.push({ t: ["अच्छा, एक बात बताओ —", "हम्म, और सुनाओ —", "एक और बात पूछूँ? —", "सच में? फिर क्या हुआ? —", "दिलचस्प है... और बताओ —", "अच्छा सुनो —"][cs.idx % 6], lang: "hi" });
    } else {
      fillerSegs.push({ t: ["Haha, nice! ", "Oh, really? ", "Okay, so... ", "Hey, tell me — "][cs.idx % 4], lang: "en" });
    }
    fillerSegs.push({ t: stepObj.assistant, lang: "en" });
    cs.lastMiaText = (praiseText ? praiseText + " " : "") + stepObj.assistant;
    speakSegments(fillerSegs, function () {
      if (!callState || !callState.active || callState.phase === "done") return;
      startCallListening(0);
    });
    setTimeout(function () {
      if (callState && callState.active && callState.phase === "speaking") { startCallListening(0); }
    }, 5000);
  }
  var MIA_MEMORY_KEY = "englishFluencyApp.miaMemory.v1";
  function loadMiaMemory() {
    try {
      var m = JSON.parse(localStorage.getItem(MIA_MEMORY_KEY) || "{}");
      if (!m.likes || !m.likes.length) m.likes = m.likes || [];
      return m;
    } catch (e) { return { likes: [] }; }
  }
  function saveMiaMemory(m) { try { localStorage.setItem(MIA_MEMORY_KEY, JSON.stringify(m)); } catch (e) {} }
  function rememberFromText(text) {
    if (!text) return;
    var nt = tokens(text);
    if (!nt.length) return;
    var mem = loadMiaMemory();
    var changed = false;
    function clean(w) { return (w || "").replace(/[^A-Za-z]/g, ""); }
    function findPhrase(words) {
      for (var i = 0; i <= nt.length - words.length; i++) {
        var ok = true;
        for (var j = 0; j < words.length; j++) { if (nt[i + j] !== words[j]) { ok = false; break; } }
        if (ok) return i;
      }
      return -1;
    }
    var iName = findPhrase(["my", "name", "is"]);
    if (iName >= 0 && nt[iName + 3]) { var nm = cap(clean(nt[iName + 3])); if (nm && mem.name !== nm) { mem.name = nm; changed = true; } }
    var iFrom = findPhrase(["i", "am", "from"]);
    if (iFrom >= 0 && nt[iFrom + 3]) { var ct = cap(clean(nt[iFrom + 3])); if (ct && mem.city !== ct) { mem.city = ct; changed = true; } }
    var iLive = findPhrase(["i", "live", "in"]);
    if (iLive >= 0 && nt[iLive + 3]) { var ct2 = cap(clean(nt[iLive + 3])); if (ct2 && mem.city !== ct2) { mem.city = ct2; changed = true; } }
    var iWork = findPhrase(["i", "work", "as"]);
    if (iWork >= 0) {
      var off = (nt[iWork + 3] === "a" || nt[iWork + 3] === "an") ? 4 : 3;
      var jb = cap(clean(nt[iWork + off] || ""));
      if (jb && mem.job !== jb) { mem.job = jb; changed = true; }
    }
    [["i", "like"], ["i", "love"]].forEach(function (ph) {
      var ip = findPhrase(ph);
      if (ip < 0) return;
      var start = ip + 2;
      if (nt[start] === "to") start++;
      var stopWords = { because: 1, and: 1, very: 1, much: 1, so: 1 };
      var parts = [];
      for (var k2 = start; k2 < nt.length && parts.length < 3; k2++) {
        if (stopWords[nt[k2]]) break;
        var cw = clean(nt[k2]).toLowerCase();
        if (cw) parts.push(cw);
      }
      var like = parts.join(" ").trim();
      if (like && ["it", "this", "that", "you"].indexOf(like) === -1 && mem.likes.indexOf(like) === -1) {
        mem.likes.push(like);
        if (mem.likes.length > 8) mem.likes = mem.likes.slice(-8);
        changed = true;
      }
    });
    if (changed) saveMiaMemory(mem);
  }
  var CONTEXT_RULES = [
    { key: "cricket", keys: ["cricket"], reaction: "Oh wow, cricket! I love hearing about that.", question: "How was the game? Did you enjoy it? Tell me everything.", questionHi: "Match kaisa raha? Tumhe maza aaya? Sab batao.", keywords: ["game", "enjoyed", "played", "win", "fun"], sample: "Yes, I enjoyed the game very much.", sampleHi: "Haan, mujhe match mein bahut maza aaya." },
    { key: "movie", keys: ["movie", "film"], reaction: "Ooh, a movie! Now I am really curious.", question: "Which movie was it? What was the story about?", questionHi: "Kaunsi film thi woh? Kahani kis baare mein thi?", keywords: ["movie", "story", "liked", "film"], sample: "I watched a lovely movie and I liked its story.", sampleHi: "Maine ek achhi film dekhi aur mujhe uski kahani pasand aayi." },
    { key: "music", keys: ["music", "song", "songs"], reaction: "Music! you have such a sweet taste.", question: "Which song do you like the most? Sing a line for me in English.", questionHi: "Tumhe sabse zyada kaunsa gaana pasand hai?", keywords: ["song", "like", "music", "love"], sample: "I like slow songs because they make me feel calm.", sampleHi: "Mujhe dheeme gaane pasand hain kyunki ye mujhe shaant karte hain." },
    { key: "mother", keys: ["mother", "mummy", "mom"], reaction: "That is so sweet. Mothers are the best, na?", question: "What did you talk about with your mother?", questionHi: "Tumne apni mummy se kya baat ki?", keywords: ["talk", "mother", "happy", "home"], sample: "I talked with my mother at home and she was very happy.", sampleHi: "Maine ghar par apni mummy se baat ki aur woh bahut khush thi." },
    { key: "father", keys: ["father", "papa", "dad"], reaction: "Lovely. Tell me more about your father.", question: "What does your father do? And what did you both talk about?", questionHi: "Tumhare papa kya karte hain? Tum dono ne kya baat ki?", keywords: ["father", "talk", "home", "work"], sample: "My father works hard and I talked with him at home.", sampleHi: "Mere papa mehnat karte hain aur maine ghar par unse baat ki." },
    { key: "happy", keys: ["happy", "excited", "enjoyed", "khush"], reaction: "Really? You sound so happy today, I love that!", question: "What made you so happy? Tell me everything.", questionHi: "Tumhe itna khush kisne kiya? Sab batao.", keywords: ["happy", "because", "today", "friend"], sample: "I am happy today because I talked with my friend.", sampleHi: "Main aaj khush hu kyunki maine apne dost se baat ki." },
    { key: "sad", keys: ["sad", "tired", "stressed", "angry", "thaka", "preshan", "pareshan"], reaction: "Oh no, I am sorry to hear that. I am right here with you.", question: "What happened? Tell me slowly, I am listening carefully.", questionHi: "Kya hua? Dheere dheere batao, main dhyaan se sun rahi hu.", keywords: ["tired", "work", "today", "rest"], sample: "I am a little tired today because I worked a lot.", sampleHi: "Main aaj thoda thaka hua hu kyunki maine bahut kaam kiya." },
    { key: "english", keys: ["english", "practice", "study", "seekh", "padhai"], reaction: "I am so proud of you for learning English every day.", question: "What did you learn in English today? Tell me in English.", questionHi: "Aaj tumne English mein kya seekha? English mein batao.", keywords: ["learned", "english", "practice", "today"], sample: "Today I learned new sentences in English.", sampleHi: "Aaj maine English mein naye sentence seekhe." },
    { key: "friend", keys: ["friend"], reaction: "Your friend sounds like a nice person.", question: "What did you and your friend do together?", questionHi: "Tumne aur tumhare dost ne saath mein kya kiya?", keywords: ["together", "played", "talk", "went"], sample: "We played together and talked a lot.", sampleHi: "Humne saath mein khela aur bahut baat ki." },
    { key: "work", keys: ["work", "job", "office", "naukri"], reaction: "Hmm, work keeps you busy, na?", question: "How was your work today? Was it a busy day?", questionHi: "Aaj tumhara kaam kaisa raha? Kya aaj ka din busy tha?", keywords: ["work", "busy", "today", "office"], sample: "My work was busy today but it was good.", sampleHi: "Mera kaam aaj busy tha lekin achha tha." },
    { key: "travel", keys: ["travel", "delhi", "mumbai", "jaipur", "trip", "park", "market", "bazaar", "gaon", "village"], reaction: "Oh, that place sounds interesting!", question: "What did you do there? Tell me everything about that place.", questionHi: "Tumne wahan kya kiya? Us jagah ke baare mein sab batao.", keywords: ["went", "there", "place", "played"], sample: "I went there with my friend and we had a lot of fun.", sampleHi: "Main wahan apne dost ke saath gaya aur humne bahut maza kiya." },
    { key: "food", keys: ["rice", "roti", "tea", "chai", "breakfast", "lunch", "khana"], reaction: "Yummy! Now I am hungry too, ha ha.", question: "Was it tasty? What exactly did you eat?", questionHi: "Kya woh swad tha? Tumne exactly kya khaya?", keywords: ["tasty", "ate", "food", "rice"], sample: "Yes, it was very tasty. I ate rice and vegetables.", sampleHi: "Haan, woh bahut swad tha. Maine chawal aur sabzi khayi." },
    { key: "family", keys: ["family", "brother", "sister", "parivaar"], reaction: "Family time is always the best time, na?", question: "What did you do with your family today?", questionHi: "Aaj tumne apne parivaar ke saath kya kiya?", keywords: ["family", "together", "home", "talk"], sample: "I spent time with my family at home today.", sampleHi: "Aaj maine ghar par apne parivaar ke saath samay bitaya." }
  ];
  function makeContextFollowup(cs, transcript) {
    var norm = " " + normalize(transcript || "") + " ";
    cs.followupUsed = cs.followupUsed || {};
    for (var i = 0; i < CONTEXT_RULES.length; i++) {
      var r = CONTEXT_RULES[i];
      if (cs.followupUsed[r.key]) continue;
      for (var j = 0; j < r.keys.length; j++) {
        if (norm.indexOf(" " + normalize(r.keys[j]) + " ") !== -1 || norm.indexOf(normalize(r.keys[j])) !== -1) {
          cs.followupUsed[r.key] = 1;
          return {
            assistant: r.reaction + " " + r.question,
            assistantHi: r.questionHi,
            keywords: r.keywords, sample: r.sample, sampleHi: r.sampleHi,
            expectedSentence: null, day: cs.day
          };
        }
      }
    }
    return null;
  }
  var DEEP_TOPICS = [
    ["Can I ask you something personal? What is the one thing that makes you really happy in life?", "Kya main tumse kuch personal puch sakti hu? Zindagi mein woh ek cheez kya hai jo tumhe sach mein khush karti hai?", ["happy", "family", "friends", "life"], "My family and my friends make me really happy in life.", "Mera parivaar aur mere dost mujhe zindagi mein sach mein khush karte hain."],
    ["Tell me honestly, how are you feeling today? Not just fine, really how are you?", "Sach batao, aaj tum kaisa mehsoos kar rahe ho? Sirf theek nahi, sach mein kaise ho?", ["today", "happy", "tired", "good"], "Today I am feeling happy and relaxed because I talked with you.", "Aaj main khush aur shaant mehsoos kar raha hu kyunki maine tumse baat ki."],
    ["I really enjoy talking with you. What do you think about when you are alone?", "Mujhe tumse baat karke sach mein bahut achha lagta hai. Jab tum akele hote ho to kya sochte ho?", ["think", "alone", "future", "life"], "When I am alone I think about my future and my dreams.", "Jab main akela hota hu to main apne future aur sapnon ke baare mein sochta hu."],
    ["Tell me one secret dream of yours. I promise I will listen carefully.", "Apna ek secret sapna batao. Main promise karti hu, main dhyaan se sunungi.", ["dream", "want", "will"], "My secret dream is to speak English fluently and get a good job.", "Mera secret sapna hai fluently English bolna aur achhi naukri paana."]
  ];
  // ---------- Mia Se Kuch Bhi Pucho: Hindi -> English dictionary + patterns ----------
  var HINDI_WORDS = {
    "ghar": "home", "bazaar": "market", "dukaan": "shop", "school": "school", "office": "office", "park": "park", "station": "station", "aspataal": "hospital", "mandir": "temple", "hotel": "hotel", "gaon": "village", "shahar": "city", "shehar": "city",
    "dost": "friend", "mummy": "mother", "papa": "father", "bhai": "brother", "behen": "sister", "teacher": "teacher", "doctor": "doctor", "ladka": "boy", "ladki": "girl", "baccha": "child", "aadmi": "man", "aurat": "woman", "naukri": "job",
    "kitab": "book", "copy": "notebook", "pen": "pen", "phone": "phone", "mobile": "mobile", "ghadi": "watch", "purse": "purse", "bag": "bag", "kapde": "clothes", "shirt": "shirt", "juta": "shoes", "jute": "shoes", "chashma": "glasses", "cycle": "bicycle", "car": "car", "bus": "bus", "train": "train", "ticket": "ticket", "paisa": "money", "paise": "money", "kamra": "room", "makaan": "house", "ghar2": "house", "darwaza": "door", "kursi": "chair", "mez": "table", "bistar": "bed", "khidki": "window", "samaan": "luggage",
    "khana": "food", "chawal": "rice", "roti": "bread", "sabzi": "vegetables", "doodh": "milk", "chai": "tea", "paani": "water", "phal": "fruit", "anda": "egg", "mithai": "sweets", "nashta": "breakfast", "coffee": "coffee",
    "jana": "go", "aana": "come", "peena": "drink", "sona": "sleep", "uthna": "get up", "nahana": "take a bath", "padhna": "study", "likhna": "write", "bolna": "speak", "sunna": "listen", "dekhna": "watch", "khelna": "play", "karna": "do", "daudna": "run", "chalna": "walk", "baithna": "sit", "khade hona": "stand", "hasna": "laugh", "rona": "cry", "kharidna": "buy", "bechna": "sell", "dena": "give", "lena": "take", "bhejna": "send", "bulana": "call", "milna": "meet", "madad karna": "help", "samajhna": "understand", "rehna": "live", "seekhna": "learn", "kaam karna": "work",
    "bada": "big", "badi": "big", "chhota": "small", "chhoti": "small", "accha": "good", "achha": "good", "bura": "bad", "garam": "hot", "thanda": "cold", "naya": "new", "nayee": "new", "purana": "old", "khush": "happy", "dukhi": "sad", "thaka": "tired", "bhooka": "hungry", "pyasa": "thirsty", "sundar": "beautiful", "mehenga": "expensive", "sasta": "cheap", "aasan": "easy", "mushkil": "difficult", "tez": "fast",
    "aaj": "today", "subah": "morning", "dopahar": "afternoon", "shaam": "evening", "raat": "night", "abhi": "now", "roz": "every day", "kabhi": "sometimes", "phir": "then",
    "kahan": "where", "kab": "when", "kyun": "why", "kyon": "why", "kaise": "how", "kitna": "how much", "kitne": "how many", "kaun": "who", "kya": "what",
    "bahut": "very", "thoda": "a little", "zyada": "more", "kam": "less", "saath": "together", "akela": "alone", "taiyaar": "ready", "busy": "busy", "free": "free", "sahi": "correct", "galat": "wrong", "mushkil2": "difficult",
    "mujhe": "me", "tumhe": "you", "aapko": "you", "mera": "my", "meri": "my", "tumhara": "your", "tumhari": "your", "uska": "his", "uski": "his", "hamara": "our", "iska": "its",
    "sir": "head", "pet": "stomach", "daant": "tooth", "kaan": "ear", "haath": "hand", "pair": "foot", "aankh": "eye", "naak": "nose", "munh": "mouth", "baal": "hair", "gardan": "neck", "kamar": "back", "ungli": "finger", "khoon": "blood", "bukhar": "fever", "bukhaar": "fever", "khaansi": "cough", "zukam": "cold", "ulti": "vomit", "dard": "pain", "sehat": "health", "dawai": "medicine",
    "rasoi": "kitchen", "bathroom": "bathroom", "aaina": "mirror", "laptop": "laptop", "computer": "computer", "charger": "charger", "battery": "battery", "signal": "signal", "network": "network", "internet": "internet", "password": "password", "camera": "camera", "photo": "photo", "video": "video", "screen": "screen", "button": "button", "taar": "wire", "bijli": "electricity", "batti": "light", "pankha": "fan", "gaadi": "car", "jahaz": "ship", "hawai jahaz": "airplane", "sadak": "road", "rasta": "way", "pul": "bridge", "nadi": "river", "talab": "pond", "samundar": "sea", "pahaad": "mountain", "ped": "tree", "phool": "flower", "patta": "leaf", "mitti": "soil", "ret": "sand", "baarish": "rain", "barf": "snow", "hawa": "wind", "mausam": "weather", "garmi": "heat", "sardi": "cold", "dhoop": "sunlight",
    "daal": "dal", "aata": "flour", "cheeni": "sugar", "namak": "salt", "tel": "oil", "ghee": "ghee", "masala": "spice", "aam": "mango", "seb": "apple", "kela": "banana", "santra": "orange", "angoor": "grapes", "tarbooz": "watermelon", "kharbooz": "melon", "aloo": "potato", "pyaaz": "onion", "tamatar": "tomato", "adrak": "ginger", "lehsun": "garlic", "machli": "fish", "murgi": "chicken", "dahi": "curd", "makkhan": "butter", "paneer": "paneer", "samosa": "samosa",
    "dada": "grandfather", "dadi": "grandmother", "nana": "grandfather", "nani": "grandmother", "chacha": "uncle", "chachi": "aunt", "mama": "uncle", "mami": "aunt", "mausa": "uncle", "mausi": "aunt", "pati": "husband", "patni": "wife", "beta": "son", "beti": "daughter", "pota": "grandson", "padosi": "neighbor", "mehman": "guest", "maalik": "owner", "sipahi": "soldier", "vakil": "lawyer", "kisan": "farmer", "badhai": "carpenter", "lohar": "blacksmith", "sunar": "goldsmith", "dhobi": "washerman", "naai": "barber", "darzi": "tailor", "halwai": "sweet maker",
    "padhai": "study", "college": "college", "university": "university", "class": "class", "vidyarthi": "student", "pariksha": "exam", "homework": "homework", "sawal": "question", "jawab": "answer", "bhasha": "language", "shabd": "word", "vaakya": "sentence", "kahani": "story", "khabar": "news", "akhbaar": "newspaper", "patra": "letter", "daftar": "office", "meeting": "meeting", "tankhwah": "salary", "bank": "bank", "khata": "account", "bachat": "savings", "udhaar": "loan", "karz": "loan", "keemat": "price", "daam": "price", "chhoot": "discount", "grahak": "customer", "khariddaar": "buyer",
    "gussa": "angry", "naraaz": "upset", "pareshan": "worried", "dar": "afraid", "shant": "calm", "excited": "excited", "majedaar": "fun", "boring": "boring", "thanda2": "cold",
    "letna": "lie down", "tairna": "swim", "gaana": "song", "naachna": "dance", "koodna": "jump", "girna": "fall", "uthana": "pick up", "rakhna": "keep", "bhoolna": "forget", "yaad karna": "remember", "jaanna": "know", "sochna": "think", "dikhana": "show", "sunana": "tell", "kehna": "say", "puchna": "ask", "lana": "bring", "chhodna": "leave", "jeena": "live", "gaana2": "sing",
    "kal": "tomorrow", "ek": "one", "do": "two", "teen": "three", "minute": "minute", "ghanta": "hour", "hafta": "week", "mahina": "month", "saal": "year", "din": "day", "pehle": "before", "baad": "after", "beech": "between", "paas": "near", "andar": "inside", "bahar": "outside", "upar": "above", "neeche": "below", "peeche": "behind", "aage": "ahead", "left": "left", "right": "right", "seedha": "straight",
    "cricket": "cricket", "football": "football", "hockey": "hockey", "movie": "movie", "music": "music", "dance": "dance", "gaana2": "sings", "rasoi2": "kitchen"
  };
  var HINDI_PHRASES = [
    ["vahan jana", "vahan jaana", "go there", "I want to go there.", "Main wahan jaana chahta hu."],
    ["yahan aana", "yahan aana", "come here", "Please come here.", "Kripya yahan aao."],
    ["bazaar jana", "bazaar jaana", "go to the market", "I am going to the market.", "Main bazaar ja raha hu."],
    ["ghar jana", "ghar jaana", "go home", "I am going home.", "Main ghar ja raha hu."],
    ["khana khana", "khana khaana", "eat food", "I want to eat food.", "Main khana khaana chahta hu."],
    ["paani peena", "paani peena", "drink water", "I want to drink water.", "Main paani peena chahta hu."],
    ["nahana", "nahana", "take a bath", "I take a bath in the morning.", "Main subah nahata hu."],
    ["sona", "sona", "sleep", "I want to sleep now.", "Mujhe abhi sona hai."],
    ["uthna", "uthna", "get up", "I get up early in the morning.", "Main subah jaldi uthta hu."],
    ["kaam par jana", "kaam par jaana", "go to work", "I go to work every day.", "Main roz kaam par jata hu."],
    ["school jana", "school jaana", "go to school", "I go to school every day.", "Main roz school jata hu."],
    ["dost se milna", "dost se milna", "meet my friend", "I want to meet my friend.", "Main apne dost se milna chahta hu."],
    ["phone par baat karna", "phone par baat karna", "talk on the phone", "I talk on the phone with my friend.", "Main phone par apne dost se baat karta hu."],
    ["english bolna", "english bolna", "speak English", "I want to speak English fluently.", "Main fluently English bolna chahta hu."],
    ["english seekhna", "english seekhna", "learn English", "I learn English every day.", "Main roz English seekhta hu."],
    ["tum kaise ho", "tum kaise ho", "How are you?", "How are you today, my friend?", "Mere dost, tum aaj kaise ho?"],
    ["aap kaise hain", "aap kaise hain", "How are you?", "Hello sir, how are you?", "Namaskar sir, aap kaise hain?"],
    ["tumhara naam kya hai", "tumhara naam kya hai", "What is your name?", "My name is Rahul.", "Mera naam Rahul hai."],
    ["tum kahan rehte ho", "tum kahan rehte ho", "Where do you live?", "I live in Delhi.", "Main Delhi mein rehta hu."],
    ["tum kahan se ho", "tum kahan se ho", "Where are you from?", "I am from India.", "Main Bharat se hu."],
    ["tum kahan ja rahe ho", "tum kahan ja rahe ho", "Where are you going?", "Where are you going today?", "Tum aaj kahan ja rahe ho?"],
    ["ye kitne ka hai", "ye kitne ka hai", "How much is this?", "How much is this book?", "Ye kitab kitne ki hai?"],
    ["mujhe nahi pata", "mujhe nahi pata", "I do not know", "I do not know this word.", "Mujhe ye word nahi pata."],
    ["mujhe samajh nahi aaya", "mujhe samajh nahi aaya", "I did not understand", "Sorry, I did not understand.", "Sorry, mujhe samajh nahi aaya."],
    ["mujhe khana khana hai", "mujhe khana khana hai", "I want to eat food", "I want to eat food now.", "Mujhe abhi khana khana hai."],
    ["mujhe paani chahiye", "mujhe paani chahiye", "I want some water", "I want some water, please.", "Kripya mujhe thoda paani chahiye."],
    ["main bazaar ja raha hu", "main bazaar ja raha hu", "I am going to the market", "I am going to the market now.", "Main abhi bazaar ja raha hu."],
    ["main ghar ja raha hu", "main ghar ja raha hu", "I am going home", "I am going home now.", "Main abhi ghar ja raha hu."],
    ["main khana kha raha hu", "main khana kha raha hu", "I am eating food", "I am eating food now.", "Main abhi khana kha raha hu."],
    ["main paani pi raha hu", "main paani pi raha hu", "I am drinking water", "I am drinking water now.", "Main abhi paani pi raha hu."],
    ["main english bol raha hu", "main english bol raha hu", "I am speaking English", "I am speaking English with Mia.", "Main Mia ke saath English bol raha hu."],
    ["kal milte hain", "kal milte hain", "See you tomorrow", "See you tomorrow, my friend.", "Kal milte hain, mere dost."],
    ["baad me milte hain", "baad me milte hain", "See you later", "See you later, we will talk again.", "Baad mein milte hain, hum phir baat karenge."],
    ["dhanyavaad", "dhanyavaad", "Thank you", "Thank you very much.", "Bahut bahut dhanyavaad."],
    ["maaf karo", "maaf karo", "Excuse me", "Excuse me, where is the market?", "Maaf kijiye, bazaar kahan hai?"],
    ["mujhe bhook lagi hai", "mujhe bhook lagi hai", "I am hungry", "I am hungry. I want to eat food.", "Mujhe bhook lagi hai. Main khana khana chahta hu."],
    ["mujhe pyas lagi hai", "mujhe pyas lagi hai", "I am thirsty", "I am thirsty. I want some water.", "Mujhe pyas lagi hai. Mujhe paani chahiye."],
    ["mujhe neend aa rahi hai", "mujhe neend aa rahi hai", "I am sleepy", "I am sleepy now.", "Mujhe abhi neend aa rahi hai."],
    ["mujhe kaam hai", "mujhe kaam hai", "I have work", "I have work today.", "Mujhe aaj kaam hai."],
    ["mujhe madad chahiye", "mujhe madad chahiye", "I need help", "I need your help, please.", "Mujhe aapki madad chahiye."],
    ["maine khana kha liya", "maine khana kha liya", "I have eaten my food", "I have eaten my food. It was tasty.", "Maine khana kha liya. Woh swad tha."],
    ["vahaan jana", "vahaan jaana", "go there", "I want to go there.", "Main wahan jaana chahta hu."],
    ["tum kya kar rahe ho", "tum kya kar rahe ho", "What are you doing?", "What are you doing today?", "Tum aaj kya kar rahe ho?"],
    ["aap kya kar rahe ho", "aap kya kar rahe ho", "What are you doing?", "What are you doing today, sir?", "Sir, aap aaj kya kar rahe hain?"],
    ["mujhe ye nahi pata", "mujhe ye nahi pata", "I do not know this", "I do not know this word.", "Mujhe ye word nahi pata."],
    ["iska matlab kya hai", "iska matlab kya hai", "What is the meaning of this?", "What is the meaning of this word?", "Is shabd ka matlab kya hai?"],
    ["ye kya hai", "ye kya hai", "What is this?", "What is this?", "Ye kya hai?"],
    ["tum kab aaoge", "tum kab aaoge", "When will you come?", "When will you come tomorrow?", "Tum kal kab aaoge?"],
    ["tum kab jaoge", "tum kab jaoge", "When will you go?", "When will you go to school?", "Tum school kab jaoge?"],
    ["mujhe aapse baat karni hai", "mujhe aapse baat karni hai", "I want to talk with you", "I want to talk with you.", "Mujhe aapse baat karni hai."],
    ["meri tabiyat kharab hai", "meri tabiyat kharab hai", "I am not feeling well", "I am not feeling well today.", "Main aaj theek mahsus nahi kar raha hu."],
    ["mujhe bukhar hai", "mujhe bukhar hai", "I have a fever", "I have a fever today.", "Mujhe aaj bukhar hai."],
    ["sir me dard hai", "sir me dard hai", "I have a headache", "I have a headache today.", "Mere sir mein dard hai."],
    ["pet me dard hai", "pet me dard hai", "I have a stomachache", "I have a stomachache today.", "Mere pet mein dard hai."],
    ["tumhe kya chahiye", "tumhe kya chahiye", "What do you want?", "What do you want?", "Tumhe kya chahiye?"],
    ["mujhe kya karna chahiye", "mujhe kya karna chahiye", "What should I do?", "What should I do now?", "Mujhe abhi kya karna chahiye?"],
    ["ye bahut mehenga hai", "ye bahut mehenga hai", "This is very expensive", "This shirt is very expensive.", "Ye shirt bahut mehenga hai."],
    ["ye bahut sasta hai", "ye bahut sasta hai", "This is very cheap", "This book is very cheap.", "Ye kitab bahut sasti hai."],
    ["mujhe rasta nahi pata", "mujhe rasta nahi pata", "I do not know the way", "I do not know the way to the market.", "Mujhe bazaar ka rasta nahi pata."],
    ["main kal aaunga", "main kal aaunga", "I will come tomorrow", "I will come tomorrow morning.", "Main kal subah aaunga."],
    ["main kal ja raha hu", "main kal ja raha hu", "I am going tomorrow", "I am going to the market tomorrow.", "Main kal bazaar ja raha hu."],
    ["mujhe neend nahi aa rahi", "mujhe neend nahi aa rahi", "I cannot sleep", "I cannot sleep today.", "Mujhe aaj neend nahi aa rahi hai."],
    ["aap kahan se aaye ho", "aap kahan se aaye ho", "Where are you from?", "Sir, where are you from?", "Sir, aap kahan se aaye hain?"]
  ];
  var HINDI_VARIANT = { vaha: "wahan", vahan: "wahan", jaana: "jana", jaane: "jana", jane: "jana", janeko: "jana", jaa: "jana", jata: "jana", jati: "jana", jate: "jana", ata: "aana", ati: "aana", aata: "aana", aati: "aana", khata: "khana", khati: "khana", khate: "khana", pita: "peena", piti: "peena", pite: "peena", dekhta: "dekhna", dekhti: "dekhna", dekho: "dekhna", sunta: "sunna", sunti: "sunna", suno: "sunna", bolta: "bolna", bolti: "bolna", padhta: "padhna", padhti: "padhna", likhta: "likhna", likhti: "likhna", karta: "karna", karti: "karna", karte: "karna", khelta: "khelna", khelti: "khelna", seekhta: "seekhna", seekhti: "seekhna", ja: "jana", jaunga: "jana", jaoge: "jana", rahe: "raha", rahi: "raha", hoon: "hu", hun: "hu", hain: "hai", he: "hai", kehate: "kehte", mein: "me", mai: "me", kha: "khana", khaana: "khana", khane: "khana", pi: "peena", peene: "peena", dekh: "dekhna", sun: "sunna", bol: "bolna", padh: "padhna", likh: "likhna", khel: "khelna", kar: "karna", seekh: "seekhna", gaya: "gaya", gayi: "gaya", gaye: "gaya", aa: "aana", aane: "aana", aana: "aana" };
  var HINDI_FILLER = { kya: 1, kehte: 1, kahte: 1, bolte: 1, bolenge: 1, bolna: 0, english: 1, inglish: 1, batao: 1, bataiye: 1, bata: 1, bolo: 1, isko: 1, ise: 1, isse: 1, usko: 1, use: 1, usse: 1, ko: 1, ka: 1, ki: 1, ke: 1, ye: 1, yeh: 1, me: 1 };
  function canonicalHindiTokens(tk) {
    var out = [];
    tk.forEach(function (w) {
      var cw = HINDI_VARIANT[w] || w;
      if (!HINDI_FILLER[cw]) out.push(cw);
    });
    return out;
  }
  var HINDI_PHRASE_MAP = null;
  function hindiPhraseMap() {
    if (HINDI_PHRASE_MAP) return HINDI_PHRASE_MAP;
    HINDI_PHRASE_MAP = {};
    HINDI_PHRASES.forEach(function (p) {
      var key = canonicalHindiTokens(tokens(p[0])).join(" ");
      var ktoks = key ? key.split(" ") : [];
      var degenerate = ktoks.length > 0 && ktoks.every(function (w) { return ["hai", "me", "hu", "ho"].indexOf(w) !== -1; });
      if (key && !degenerate && !HINDI_PHRASE_MAP[key]) HINDI_PHRASE_MAP[key] = p;
    });
    return HINDI_PHRASE_MAP;
  }
  var COUNTABLE_WORDS = { book: 1, phone: 1, mobile: 1, pen: 1, shirt: 1, car: 1, ticket: 1, watch: 1, house: 1, room: 1, bag: 1, cycle: 1, bottle: 1, bicycle: 1, friend: 1, teacher: 1, doctor: 1 };
  function needsArticle(en) {
    var first = String(en || "").toLowerCase().split(" ")[0];
    if (!COUNTABLE_WORDS[first]) return "";
    return /^[aeiou]/.test(first) ? "an" : "a";
  }
  function lookupHindiContent(contentToks) {
    contentToks = canonicalHindiTokens(contentToks);
    var key = contentToks.join(" ");
    var map = hindiPhraseMap();
    if (map[key]) return { en: map[key][2], hindi: map[key][1], exampleEn: map[key][3], exampleHi: map[key][4], mode: "phrase" };
    if (HINDI_WORDS[key]) {
      return { en: HINDI_WORDS[key], hindi: key, exampleEn: "I want to learn this word: " + HINDI_WORDS[key] + ".", exampleHi: "Main ye word seekhna chahta hu.", mode: "word" };
    }
    var wordsOut = [], known = 0;
    contentToks.forEach(function (w) {
      if (HINDI_WORDS[w]) { wordsOut.push(HINDI_WORDS[w]); known++; }
    });
    if (known && known >= Math.ceil(contentToks.length / 2)) {
      var enJoined = wordsOut.join(" ");
      return { en: enJoined, hindi: contentToks.join(" "), exampleEn: cap(enJoined) + ".", exampleHi: "Iska matlab upar diya hai. Ise baar-baar bolo.", mode: "words" };
    }
    return null;
  }
  var VERB_PHRASES = {
    "khana khana": "eat food", "bazaar jana": "go to the market", "ghar jana": "go home", "kaam karna": "work",
    "padhai karna": "study", "english bolna": "speak English", "english seekhna": "learn English",
    "cricket khelna": "play cricket", "movie dekhna": "watch a movie", "gaana sunna": "listen to music",
    "chai peena": "drink tea", "paani peena": "drink water", "phone par baat karna": "talk on the phone",
    "school jana": "go to school", "nahana": "take a bath", "khana banana": "cook food"
  };
  function ingPhrase(enBase) {
    var parts = String(enBase).split(" ");
    if (!parts.length) return enBase;
    parts[0] = ingForm(parts[0].toLowerCase());
    return parts.join(" ");
  }
  var VERB_PHRASE_MAP = null;
  function verbPhraseMap() {
    if (VERB_PHRASE_MAP) return VERB_PHRASE_MAP;
    VERB_PHRASE_MAP = {};
    Object.keys(VERB_PHRASES).forEach(function (k) {
      var ck = canonicalHindiTokens(tokens(k)).join(" ");
      if (ck && !VERB_PHRASE_MAP[ck]) VERB_PHRASE_MAP[ck] = VERB_PHRASES[k];
    });
    return VERB_PHRASE_MAP;
  }
  function progressiveHindiAnswer(nt) {
    var SUBJ = { main: ["I", "am"], mai: ["I", "am"], mujhe: ["I", "am"], tum: ["You", "are"], aap: ["You", "are"], hum: ["We", "are"], wo: ["He", "is"], woh: ["He", "is"], he: ["He", "is"], she: ["She", "is"] };
    if (!SUBJ[nt[0]]) return null;
    var rIdx = -1;
    for (var i = 1; i < nt.length; i++) { if (nt[i] === "raha" || nt[i] === "rahi" || nt[i] === "rahe") { rIdx = i; break; } }
    if (rIdx < 1) return null;
    var was = false;
    if (nt[rIdx + 1] === "tha") was = true;
    else if (rIdx + 1 < nt.length && nt[rIdx + 1] !== "hu" && nt[rIdx + 1] !== "ho" && nt[rIdx + 1] !== "hoon") return null;
    var verbToks = nt.slice(1, rIdx);
    if (!verbToks.length) return null;
    var timeToksP1 = [];
    var coreVerbToks = [];
    verbToks.forEach(function (w) {
      if (["aaj", "kal", "subah", "dopahar", "shaam", "raat", "abhi"].indexOf(w) !== -1) timeToksP1.push(w);
      else coreVerbToks.push(w);
    });
    if (coreVerbToks.length) verbToks = coreVerbToks;
    if (["kahan", "kaise", "kab", "kyun", "kya"].indexOf(verbToks[0]) !== -1) return null;
    var baseEn = verbPhraseMap()[canonicalHindiTokens(verbToks).join(" ")] || null;
    if (!baseEn) {
      var looked = lookupHindiContent(verbToks);
      if (!looked) return null;
      baseEn = looked.en;
    }
    var timeEnP1 = timeToksP1.map(function (tw) {
      if (tw === "aaj") return "today";
      if (tw === "kal") return was ? "yesterday" : "tomorrow";
      if (tw === "subah") return "in the morning";
      if (tw === "dopahar") return "in the afternoon";
      if (tw === "shaam") return "in the evening";
      if (tw === "raat") return was ? "last night" : "at night";
      if (tw === "abhi") return "now";
      return "";
    }).filter(Boolean).join(" ");
    var enFull = SUBJ[nt[0]][0] + " " + (was ? "was" : SUBJ[nt[0]][1]) + " " + ingPhrase(baseEn) + (timeEnP1 ? " " + timeEnP1 : "");
    var displayHi = nt.slice(0, rIdx + 2).join(" ");
    return { english: enFull, hindi: displayHi, exampleEn: enFull + ".", exampleHi: displayHi + ".", mode: "pattern" };
  }
  var HINDI_PAST_VERB = { gaya: "went", gayi: "went", gaye: "went", aaya: "came", aayi: "came", aaye: "came", khaya: "ate", khayi: "ate", khaye: "ate", piya: "drank", pee: "drank", dekha: "saw", dekhi: "saw", suna: "heard", suni: "heard", khela: "played", kheli: "played", padha: "read", padhi: "read", likha: "wrote", likhi: "wrote", bola: "spoke", boli: "spoke", kharida: "bought", kharidi: "bought", diya: "gave", liya: "took", liye: "took", mila: "met", mili: "met", kiya: "did", ki: "did", hua: "happened", hui: "happened", soya: "slept", utha: "woke up", nahaya: "took a bath", bheja: "sent", bulaya: "called", jeeta: "won" };
  var HINDI_FUTURE_VERB = { jaunga: "will go", jaungi: "will go", jayega: "will go", jayegi: "will go", jaoge: "will go", aunga: "will come", aaungi: "will come", aayega: "will come", aayegi: "will come", aaoge: "will come", khaunga: "will eat", khaungi: "will eat", khayega: "will eat", khayegi: "will eat", peeunga: "will drink", peeyega: "will drink", dekhunga: "will watch", dekhega: "will watch", sununga: "will listen", bolunga: "will speak", padhunga: "will read", likhunga: "will write", karunga: "will do", karega: "will do", khelunga: "will play", milunga: "will meet", dunga: "will give", dega: "will give", lunga: "will take", lega: "will take", seekhunga: "will learn", miloge: "will meet", aaoge: "will come", karoge: "will do", doge: "will give", loge: "will take", bologe: "will speak", padhoge: "will read", dekhoge: "will watch", sunoge: "will listen", seekhoge: "will learn", khelge: "will play", kheloge: "will play" };
  function placeToPhrase(enObj) {
    var m = { market: "to the market", hospital: "to the hospital", station: "to the station", park: "to the park", library: "to the library", mall: "to the mall", hotel: "to the hotel", temple: "to the temple", village: "to the village", "police station": "to the police station", school: "to school", office: "to office", home: "home" };
    return m[String(enObj || "").toLowerCase()] || null;
  }
  function convertHindiSentence(ntRaw) {
    var nt = ntRaw.slice();
    while (nt.length && ["batao", "bataiye", "me", "mein", "english", "inglish", "ko"].indexOf(nt[nt.length - 1]) !== -1) nt.pop();
    if (!nt.length) return null;
    function tr2(toks) {
      var a = lookupHindiContent(toks);
      return a ? a.en : null;
    }
    function timeSuffix(toks, wasPast) {
      return toks.map(function (tw) {
        if (tw === "aaj") return "today";
        if (tw === "kal") return wasPast ? "yesterday" : "tomorrow";
        if (tw === "subah") return "in the morning";
        if (tw === "dopahar") return "in the afternoon";
        if (tw === "shaam") return "in the evening";
        if (tw === "raat") return wasPast ? "last night" : "at night";
        if (tw === "abhi") return "now";
        return "";
      }).filter(Boolean).join(" ");
    }
    function splitTime(toks) {
      var timeT = [], core = [];
      toks.forEach(function (w) {
        if (["aaj", "kal", "subah", "dopahar", "shaam", "raat", "abhi"].indexOf(w) !== -1) timeT.push(w);
        else core.push(w);
      });
      return { time: timeT, core: core };
    }
    var pIdx = nt.indexOf("pasand");
    if (pIdx > 0) {
      var subjMapP = { mujhe: "I", mujhko: "I", tumhe: "You", tumko: "You", aapko: "You", use: "He", usko: "He" };
      var subjEnP = subjMapP[nt[0]];
      if (subjEnP) {
        var negP = nt[pIdx + 1] === "nahi";
        var objEnP = tr2(nt.slice(1, pIdx));
        if (objEnP) {
          var likeVerb = negP ? (subjEnP === "He" ? "does not like" : "do not like") : (subjEnP === "He" ? "likes" : "like");
          var enPas = subjEnP + " " + likeVerb + " " + objEnP;
          return { english: enPas, hindi: nt.join(" "), exampleEn: enPas + ".", exampleHi: nt.join(" ") + ".", mode: "pattern" };
        }
      }
    }
    var qMap = { kya: "What", kahan: "Where", kab: "When", kaise: "How", kyun: "Why" };
    var rIdxQ = -1;
    for (var qi = 1; qi < nt.length; qi++) { if (nt[qi] === "raha" || nt[qi] === "rahi" || nt[qi] === "rahe") { rIdxQ = qi; break; } }
    if (rIdxQ > 1) {
      var qWord = null;
      for (var qq = 0; qq < nt.length; qq++) { if (qMap[nt[qq]]) { qWord = nt[qq]; break; } }
      var subjMapQ = { tum: "You", aap: "You", main: "I", mai: "I", mujhe: "I", wo: "He", woh: "He", hum: "We" };
      var subjEnQ = null, subjIdxQ = -1;
      for (var sq = 0; sq < nt.length; sq++) { if (subjMapQ[nt[sq]]) { subjEnQ = subjMapQ[nt[sq]]; subjIdxQ = sq; break; } }
      if (qWord && subjEnQ) {
        var beQ = subjEnQ === "I" ? "am" : subjEnQ === "He" ? "is" : "are";
        var verbTokQ = nt[rIdxQ - 1];
        var verbAnsQ = verbTokQ ? lookupHindiContent([verbTokQ]) : null;
        if (verbAnsQ) {
          var objToksQ = nt.slice(subjIdxQ + 1, rIdxQ - 1).filter(function (w) { return !qMap[w]; });
          var splitQ = splitTime(objToksQ);
          var objEnQ = splitQ.core.length ? tr2(splitQ.core) : null;
          var timeEnQ = timeSuffix(splitQ.time, false);
          var enQ = qMap[qWord] + " " + beQ + " " + subjEnQ + " " + ingPhrase(verbAnsQ.en) + (objEnQ ? " " + objEnQ : "") + (timeEnQ ? " " + timeEnQ : "") + "?";
          return { english: enQ, hindi: nt.join(" "), exampleEn: enQ, exampleHi: nt.join(" ") + "?", mode: "pattern" };
        }
      }
    }
    var PAST_SUBJ = { main: "I", mai: "I", maine: "I", mujhe: "I", tum: "You", tumne: "You", aap: "You", aapne: "You", wo: "He", woh: "He", usne: "He", hum: "We", humne: "We", unhone: "They" };
    var pastIdx = -1, pastTok = null;
    for (var pi = nt.length - 1; pi >= 1; pi--) { if (HINDI_PAST_VERB[nt[pi]]) { pastTok = nt[pi]; pastIdx = pi; break; } }
    if (pastTok && PAST_SUBJ[nt[0]]) {
      var splitP = splitTime(nt.slice(1, pastIdx));
      var objEnPast = splitP.core.length ? tr2(splitP.core) : null;
      var pastEn = HINDI_PAST_VERB[pastTok];
      var objPhrasePast = objEnPast || "";
      if (objEnPast && ["went", "came"].indexOf(pastEn) !== -1) {
        var pp = placeToPhrase(objEnPast);
        if (pp) objPhrasePast = pp;
      }
      var timeEnPast = timeSuffix(splitP.time, true);
      var enPastFull = PAST_SUBJ[nt[0]] + " " + pastEn + (objPhrasePast ? " " + objPhrasePast : "") + (timeEnPast ? " " + timeEnPast : "");
      return { english: enPastFull, hindi: nt.join(" "), exampleEn: enPastFull + ".", exampleHi: nt.join(" ") + ".", mode: "pattern" };
    }
    var FUT_SUBJ = { main: "I", mai: "I", mujhe: "I", tum: "You", aap: "You", wo: "He", woh: "He", hum: "We" };
    var futTok = nt[nt.length - 1];
    if (HINDI_FUTURE_VERB[futTok] && FUT_SUBJ[nt[0]]) {
      var splitF = splitTime(nt.slice(1, nt.length - 1));
      var futEn = HINDI_FUTURE_VERB[futTok];
      var qTokF = null;
      splitF.core = splitF.core.filter(function (w) {
        if (qMap[w] && !qTokF) { qTokF = w; return false; }
        return true;
      });
      var objEnF = splitF.core.length ? tr2(splitF.core) : null;
      var objPhraseF = objEnF || "";
      if (objEnF && (futEn === "will go" || futEn === "will come")) {
        var pf2 = placeToPhrase(objEnF);
        if (pf2) objPhraseF = pf2;
      }
      var timeEnF = timeSuffix(splitF.time, false);
      if (qTokF) {
        var futParts = futEn.split(" ");
        var enQFut = qMap[qTokF] + " " + futParts[0] + " " + (FUT_SUBJ[nt[0]] === "I" ? "I" : FUT_SUBJ[nt[0]].toLowerCase()) + " " + futParts.slice(1).join(" ") + (objPhraseF ? " " + objPhraseF : "") + (timeEnF ? " " + timeEnF : "") + "?";
        return { english: enQFut, hindi: nt.join(" "), exampleEn: enQFut, exampleHi: nt.join(" ") + "?", mode: "pattern" };
      }
      var enFut = FUT_SUBJ[nt[0]] + " " + futEn + (objPhraseF ? " " + objPhraseF : "") + (timeEnF ? " " + timeEnF : "");
      return { english: enFut, hindi: nt.join(" "), exampleEn: enFut + ".", exampleHi: nt.join(" ") + ".", mode: "pattern" };
    }
    if ((nt[0] === "ye" || nt[0] === "yeh") && (nt[nt.length - 1] === "hai" || nt[nt.length - 1] === "hain")) {
      var coreE = nt.slice(1, nt.length - 1);
      var negE = coreE.indexOf("nahi") !== -1;
      coreE = coreE.filter(function (w) { return w !== "nahi"; });
      var objEE = tr2(coreE);
      if (objEE) {
        var enEx = "This is " + (negE ? "not " : "") + objEE;
        return { english: enEx, hindi: nt.join(" "), exampleEn: enEx + ".", exampleHi: nt.join(" ") + ".", mode: "pattern" };
      }
    }
    var IMP = { ruko: "Wait", suno: "Listen", dekho: "Look", samjhao: "Explain it to me", bolo: "Speak", chalo: "Let's go", aao: "Come", jao: "Go", khao: "Eat", piyo: "Drink", padho: "Read", likho: "Write" };
    if (IMP[nt[0]]) {
      var objImp = nt.length > 1 ? tr2(nt.slice(1)) : null;
      var enImp = IMP[nt[0]] + (objImp ? " " + objImp : "") + (nt[0] === "chalo" ? "" : ".");
      return { english: enImp, hindi: nt.join(" "), exampleEn: enImp, exampleHi: nt.join(" ") + ".", mode: "pattern" };
    }
    var lastImpTok = nt[nt.length - 1];
    if (IMP[lastImpTok] && nt.length > 1) {
      var objImp2 = tr2(nt.slice(0, nt.length - 1));
      if (objImp2) {
        var enImp2 = IMP[lastImpTok] + " " + objImp2 + ".";
        return { english: enImp2, hindi: nt.join(" "), exampleEn: enImp2, exampleHi: nt.join(" ") + ".", mode: "pattern" };
      }
    }
    return null;
  }
  function correctedRecast(transcript, issues, fallback) {
    var tk = tokens(transcript || "");
    if (!tk.length || !issues || !issues.length) return fallback || "";
    var changed = false;
    issues.forEach(function (is) {
      var wrongToks = tokens(is.wrong || "");
      var corrToks = tokens(is.correct || "");
      if (!wrongToks.length || !corrToks.length) return;
      for (var i = 0; i + wrongToks.length <= tk.length; i++) {
        var match = true;
        for (var j = 0; j < wrongToks.length; j++) { if (tk[i + j] !== wrongToks[j]) { match = false; break; } }
        if (match) {
          tk.splice.apply(tk, [i, wrongToks.length].concat(corrToks));
          changed = true;
          i += corrToks.length - 1;
        }
      }
    });
    if (changed && tk.length) return cap(tk.join(" "));
    return fallback || "";
  }
  function dictAnswerHindi(raw) {
    var nt = tokens(raw);
    if (!nt.length) return { english: "Please ask again", hindi: "", exampleEn: "Please ask again in Hindi.", exampleHi: "Kripya Hindi mein dobara puchho.", mode: "none" };
    if (nt.join(" ") === "ye kya hai" || nt.join(" ") === "yeh kya hai") {
      return { english: "What is this?", hindi: "ye kya hai", exampleEn: "What is this?", exampleHi: "Ye kya hai?", mode: "phrase" };
    }
    if (nt[0] === "mujhe") {
      var chIdx = nt.indexOf("chahiye");
      if (chIdx > 1) {
        var xAns = lookupHindiContent(nt.slice(1, chIdx));
        if (xAns) {
          var art = needsArticle(xAns.en);
          var enWant = "I want " + (art ? art + " " : "") + xAns.en;
          return { english: enWant, hindi: "mujhe " + nt.slice(1, chIdx).join(" ") + " chahiye", exampleEn: enWant + ", please.", exampleHi: "Kripya mujhe ye chahiye.", mode: "pattern" };
        }
      }
    }
    var contentToks = canonicalHindiTokens(nt);
    var contentStr = contentToks.join(" ");
    if (!contentToks.length || (contentToks.length === 1 && ["hai", "hu", "ho", "me"].indexOf(contentToks[0]) !== -1)) {
      return { english: "Tell me the Hindi word first", hindi: "Pehle Hindi word batao, phir main English bataungi. Jaise: vaha jana, bazaar, khana kha raha hu.", exampleEn: "Tell me the word in Hindi.", exampleHi: "Hindi mein word batao.", mode: "clarify" };
    }
    var map = hindiPhraseMap();
    if (map[contentStr]) {
      var p = map[contentStr];
      return { english: p[2], hindi: p[1], exampleEn: p[3], exampleHi: p[4], mode: "phrase" };
    }
    var prog = progressiveHindiAnswer(nt);
    if (prog) return prog;
    var conv = convertHindiSentence(nt);
    if (conv) return conv;
    var bestKey = "", bestEntry = null;
    Object.keys(map).forEach(function (k) {
      if ((" " + contentStr + " ").indexOf(" " + k + " ") !== -1 && k.length > bestKey.length) { bestKey = k; bestEntry = map[k]; }
    });
    if (bestEntry) return { english: bestEntry[2], hindi: bestEntry[1], exampleEn: bestEntry[3], exampleHi: bestEntry[4], mode: "phrase" };
    var looked2 = lookupHindiContent(contentToks);
    if (looked2) return { english: cap(looked2.en), hindi: looked2.hindi, exampleEn: looked2.exampleEn, exampleHi: looked2.exampleHi, mode: looked2.mode };
    return { english: "Sorry, I could not find this word yet", hindi: "Mia ko ye word abhi nahi mila. Kuch aur aasan puchho, jaise: vaha jana, khana kha raha hu, mujhe paani chahiye.", exampleEn: "Please ask me another word.", exampleHi: "Kripya mujhse dusra word puchho.", mode: "none" };
  }
  function askMiaAI(text) {
    var s = aiSettings();
    if (!s.key) return Promise.resolve(null);
    return fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": "Bearer " + s.key },
      body: JSON.stringify({
        model: s.model || "gpt-4o-mini", temperature: 0.2,
        messages: [
          { role: "system", content: "You are Mia, a friendly English tutor for a Hindi speaker. The user asks in Roman Hindi what something is called in English, or how to say a Hindi sentence in English. Reply ONLY with JSON: {\"english\":\"...\",\"hindi\":\"...\",\"exampleEn\":\"...\",\"exampleHi\":\"...\"}. english is the correct natural English word or sentence. hindi is the Roman Hindi meaning in simple words. Keep it very simple and correct." },
          { role: "user", content: text }
        ]
      })
    }).then(function (resp) {
      if (!resp.ok) throw new Error("AI " + resp.status);
      return resp.json();
    }).then(function (data) {
      var txt = (((data.choices || [])[0] || {}).message || {}).content || "";
      var m = txt.match(/\{[\s\S]*\}/);
      if (!m) return null;
      var parsed = JSON.parse(m[0]);
      if (!parsed.english) return null;
      return { english: String(parsed.english), hindi: String(parsed.hindi || ""), exampleEn: String(parsed.exampleEn || ""), exampleHi: String(parsed.exampleHi || ""), mode: "ai" };
    });
  }
  function askTranslation(text) {
    var ai = aiSettings();
    if (ai.key) {
      return askMiaAI(text).then(function (ans) { return ans || dictAnswerHindi(text); }).catch(function () { return dictAnswerHindi(text); });
    }
    return Promise.resolve(dictAnswerHindi(text));
  }
  function isTranslationQuestion(transcript) {
    var n = " " + normalize(transcript || "") + " ";
    return (n.indexOf(" english ") !== -1 && n.indexOf(" kya ") !== -1) ||
      n.indexOf(" kya kehte ") !== -1 || n.indexOf(" kya kahte ") !== -1 ||
      n.indexOf(" kya bolte ") !== -1 || n.indexOf(" english me batao ") !== -1 ||
      n.indexOf("ka matlab english") !== -1;
  }
  function speakTranslationAnswer(ans, onend) {
    speakSegments([
      { t: "Achha sawal! Iska English hoga:", lang: "hi" },
      { t: ans.english, lang: "en" },
      { t: "का मतलब होता है", lang: "hi" },
      { t: ans.hindi || "", lang: "hi" },
      { t: "उदाहरण के लिए:", lang: "hi" },
      { t: ans.exampleEn || ans.english, lang: "en" }
    ], onend);
  }
  var miaAskExpected = "";
  function answerCardHTML(q, ans) {
    return '<div class="result-box good" style="margin-top:12px;">' +
      '<div class="muted">Tumne pucha: ' + esc(q) + '</div>' +
      '<div style="font-size:26px;font-weight:900;margin:8px 0;line-height:1.35;">' + esc(ans.english) + '</div>' +
      '<div><b>Matlab:</b> ' + esc(ans.hindi || "") + '</div>' +
      (ans.exampleEn ? '<div style="margin-top:6px;"><b>Example:</b> ' + esc(ans.exampleEn) + (ans.exampleHi ? ' <span class="muted">(' + esc(ans.exampleHi) + ')</span>' : "") + '</div>' : "") +
      '<div class="row" style="margin-top:10px;">' +
      '<button class="btn small secondary" data-action="listen" data-en="' + esc(ans.english) + '">' + ICON_PLAY + 'Suno</button>' +
      '<button class="btn small amber" data-action="explain-sentence" data-en="' + esc(ans.english) + '" data-hi="' + esc(ans.hindi || "") + '">Samjhao — Bolo</button>' +
      '<button class="btn small mic" data-action="ask-mia-repeat">' + ICON_MIC + 'Mic Se Bolo</button></div>' +
      '<div class="feedback" id="ask-mia-repeat-fb"></div></div>';
  }
  function submitAskMia() {
    var inp = document.getElementById("ask-mia-input");
    var out = document.getElementById("ask-mia-result");
    if (!inp || !out) return;
    var q = (inp.value || "").trim();
    if (!q) { out.innerHTML = '<span class="bad">Pehle kuch likho, jaise: vaha jane ko kya kehte hai english me?</span>'; return; }
    out.innerHTML = '<span class="muted">Mia soch rahi hai...</span>';
    askTranslation(q).then(function (ans) {
      miaAskExpected = ans.english || "";
      out.innerHTML = answerCardHTML(q, ans);
      speakTranslationAnswer(ans);
    }).catch(function () {
      out.innerHTML = '<span class="bad">Mia abhi jawab nahi de paayi. Dobara puchho.</span>';
    });
  }
  var MEMORY_TOPICS = {
    cricket: { labelEn: "cricket", labelHi: "cricket", keywords: ["cricket"], sample: "I like cricket because it is fun and exciting.", sampleHi: "Mujhe cricket isliye pasand hai kyunki ye mazedaar aur romanchak hai." },
    movie: { labelEn: "movies", labelHi: "film", keywords: ["movie", "film"], sample: "I like movies because they teach me new things.", sampleHi: "Mujhe film isliye pasand hai kyunki ye mujhe nayi cheezein sikhati hai." },
    music: { labelEn: "music", labelHi: "sangeet", keywords: ["music", "song", "songs"], sample: "I love music because it makes me happy and relaxed.", sampleHi: "Mujhe sangeet isliye pasand hai kyunki ye mujhe khush aur shant karta hai." },
    family: { labelEn: "your family", labelHi: "parivaar", keywords: ["family", "mother", "father", "mummy", "papa"], sample: "My family is very kind and I love them very much.", sampleHi: "Mera parivaar bahut dayalu hai aur main unse bahut pyar karta hu." },
    work: { labelEn: "your work", labelHi: "kaam", keywords: ["work", "job", "office"], sample: "I like my work because I learn new things every day.", sampleHi: "Mujhe apna kaam isliye pasand hai kyunki main roz nayi cheezein seekhta hu." },
    food: { labelEn: "food", labelHi: "khana", keywords: ["food", "rice", "eat", "tea", "khana"], sample: "I like tasty food because it makes me happy.", sampleHi: "Mujhe swad khana isliye pasand hai kyunki ye mujhe khush karta hai." },
    travel: { labelEn: "travelling", labelHi: "safar", keywords: ["travel", "delhi", "city", "trip", "ghumna"], sample: "I want to travel because I love seeing new places.", sampleHi: "Main safar karna chahta hu kyunki mujhe nayi jagah dekhna pasand hai." },
    friend: { labelEn: "your friend", labelHi: "dost", keywords: ["friend"], sample: "My friend is very kind and he always helps me.", sampleHi: "Mera dost bahut dayalu hai aur woh hamesha meri madad karta hai." }
  };
  function detectMemory(cs, transcript) {
    var norm = " " + normalize(transcript || "") + " ";
    var keys = Object.keys(MEMORY_TOPICS);
    for (var i = 0; i < keys.length; i++) {
      var t = MEMORY_TOPICS[keys[i]];
      for (var j = 0; j < t.keywords.length; j++) {
        if (norm.indexOf(" " + normalize(t.keywords[j]) + " ") !== -1 || norm.indexOf(normalize(t.keywords[j])) !== -1) {
          cs.memoryTopicKey = keys[i];
          cs.memoryTopic = t;
          return;
        }
      }
    }
  }
  function isDontUnderstand(transcript) {
    var n = " " + normalize(transcript || "") + " ";
    var phrases = ["dont understand", "do not understand", "not understand", "samajh nahi", "nahi samajh", "repeat please", "speak slowly", "slowly please", "meaning please", "again please"];
    return phrases.some(function (p) { return n.indexOf(p) !== -1; });
  }
  var HINDI_MARKERS = { main: 1, mai: 1, mujhe: 1, mujhko: 1, tum: 1, tumhara: 1, tumhari: 1, aap: 1, aapka: 1, kahan: 1, kyun: 1, kyon: 1, kaise: 1, kya: 1, hai: 1, hain: 1, hu: 1, hoon: 1, ho: 1, raha: 1, rahi: 1, rahe: 1, tha: 1, thi: 1, gaya: 1, gayi: 1, gaye: 1, jana: 1, jaana: 1, jane: 1, janeko: 1, aana: 1, khana: 1, kha: 1, peena: 1, pi: 1, bazaar: 1, gaon: 1, paani: 1, nahi: 1, bahut: 1, accha: 1, achha: 1, kyunki: 1, kyonki: 1, phir: 1, abhi: 1, vaha: 1, wahan: 1, yahan: 1, aur: 1, bhi: 1, ka: 1, ki: 1, ke: 1, ko: 1, se: 1, matlab: 1, jaise: 1, chahiye: 1 };
  function isHindiDominant(transcript) {
    var tk = tokens(transcript || "");
    if (tk.length < 2) return false;
    var hindiCount = 0, englishHits = 0;
    tk.forEach(function (w) {
      if (HINDI_MARKERS[w]) hindiCount++;
      if (["i", "you", "he", "she", "we", "they", "am", "is", "are", "was", "were", "want", "like", "from", "today", "yesterday", "tomorrow", "please", "very", "the", "a", "an", "and", "to", "go", "eat", "went", "played"].indexOf(w) !== -1) englishHits++;
    });
    return hindiCount >= 3 || (hindiCount >= 2 && hindiCount >= englishHits);
  }
  function isStumble(transcript) {
    var tk = tokens(transcript || "");
    if (!tk.length) return false;
    var fillers = { uh: 1, umm: 1, um: 1, hmm: 1, matlab: 1, jaise: 1 };
    for (var i = 0; i < tk.length; i++) { if (fillers[tk[i]]) return true; }
    for (var j = 1; j < tk.length; j++) { if (tk[j] === tk[j - 1] && tk[j] !== "very") return true; }
    var last = tk[tk.length - 1];
    return ["ko", "ka", "ke", "se", "aur", "toh", "to", "vaha", "wahan", "yahan", "matlab"].indexOf(last) !== -1;
  }
  function speakExplanationForStep(stepObj) {
    if (!callState || !stepObj) return;
    try { if (recognizer) recognizer.stop(); } catch (e) {}
    var display = "Sure! Main dheere dheere samjhati hu. मैंने पूछा: \"" + stepObj.assistant + "\" Matlab: " + (stepObj.assistantHi || "") + " Ab aaram se try karo, ho jayega.";
    pushLog("assistant", display, "");
    callState.phase = "speaking";
    callState.statusText = "Mia samjha rahi hai... suno";
    callState.currentIssues = null;
    renderCall();
    callState.lastMiaText = stepObj.assistant;
    speakSegments([
      { t: "No problem at all. Let me explain slowly.", lang: "en" },
      { t: "मैंने पूछा:", lang: "hi" },
      { t: stepObj.assistant, lang: "en" },
      { t: "इसका मतलब है:", lang: "hi" },
      { t: stepObj.assistantHi || "", lang: "hi" },
      { t: "Listen carefully, and now you try.", lang: "en" }
    ], function () {
      if (callState && callState.active && callState.phase === "speaking") {
        startCallListening(0);
      }
    });
    setTimeout(function () {
      if (callState && callState.active && callState.phase === "speaking") {
        startCallListening(0);
      }
    }, 8000);
  }
  function isUserQuestion(transcript) {
    var raw = String(transcript || "").trim();
    var tk = tokens(raw);
    if (!tk.length) return false;
    if (raw.indexOf("?") !== -1) return true;
    var enStart = ["what", "where", "when", "why", "how", "do", "does", "did", "can", "could", "will", "would", "are", "is", "have", "has"];
    if (enStart.indexOf(tk[0]) !== -1) return true;
    if (["kya", "kahan", "kab", "kaise", "kyun", "kyon"].indexOf(tk[0]) !== -1) return true;
    if (tk.indexOf("kya") !== -1 && (tk.indexOf("tum") !== -1 || tk.indexOf("aap") !== -1 || tk.indexOf("tumhara") !== -1 || tk.indexOf("aapka") !== -1)) return true;
    return false;
  }
  function answerUserQuestion(cs, idx, stepObj, transcript) {
    var norm = " " + normalize(transcript || "") + " ";
    function hasP(p) { return norm.indexOf(" " + normalize(p) + " ") !== -1; }
    var ansEn = "", ansHi = "";
    if (hasP("your name") || hasP("tumhara naam") || hasP("aapka naam")) {
      ansEn = "My name is Mia. I am your English friend, and I love talking with you.";
      ansHi = "Mera naam Mia hai. Main tumhari English dost hu aur mujhe tumse baat karna bahut pasand hai.";
    } else if (hasP("where do you live") || hasP("tum kahan rehti ho") || hasP("tum kahan rahte ho") || hasP("aap kahan rehti hain") || hasP("kahan rehti ho")) {
      ansEn = "I live in your phone, so I am always right here with you whenever you call me.";
      ansHi = "Main tumhare phone mein rehti hu, isliye jab bhi tum call karte ho main yahin hoti hu.";
    } else if (hasP("how are you") || hasP("tum kaisi ho") || hasP("tum kaise ho") || hasP("aap kaise ho") || hasP("kaisi ho")) {
      ansEn = "I am very happy today because you called me. And you, how are you feeling today, really?";
      ansHi = "Main aaj bahut khush hu kyunki tumne mujhe call kiya. Aur tum, aaj sach mein kaise mehsoos kar rahe ho?";
    } else if (hasP("what do you do") || hasP("tum kya karti ho") || hasP("aap kya karti hain") || hasP("your work") || hasP("tumhara kaam") || hasP("kya karti ho")) {
      ansEn = "My work is simple and lovely: I talk with you, listen to you carefully, and help you speak English happily.";
      ansHi = "Mera kaam bahut simple aur pyaara hai: main tumse baat karti hu, dhyaan se sunti hu, aur tumhe khushi se English bolna sikhane mein madad karti hu.";
    } else if (hasP("favourite colour") || hasP("favorite colour") || hasP("kaunsa rang") || hasP("pasand ka rang")) {
      ansEn = "My favourite colour is sky blue. It reminds me of a clear blue sky.";
      ansHi = "Mera pasandida rang sky blue hai. Ye mujhe saaf neele aasmaan ki yaad dilata hai.";
    } else if (hasP("favourite food") || hasP("pasandida khana") || hasP("tumhe kya pasand hai") || hasP("tumko kya pasand hai")) {
      ansEn = "I love garam chai and tasty khana. And most of all, I love talking with you, ha ha.";
      ansHi = "Mujhe garam chai aur swad khana bahut pasand hai. Aur sabse zyada mujhe tumse baat karna pasand hai.";
    } else if (hasP("favourite movie") || hasP("pasandida film") || hasP("tumhe kaunsi film")) {
      ansEn = "I like happy movies with a good story and a sweet ending.";
      ansHi = "Mujhe achhi kahani aur meethhe end wali khush movies pasand hain.";
    } else if (hasP("favourite song") || hasP("pasandida gaana") || hasP("kaunsa gaana")) {
      ansEn = "I love old sweet songs. They make me feel calm and happy.";
      ansHi = "Mujhe purane meethhe gaane bahut pasand hain. Ye mujhe shaant aur khush karte hain.";
    } else if (hasP("how old") || hasP("tum kitne saal") || hasP("aap kitne saal")) {
      ansEn = "Age is a secret, hehe. I am a young friendly assistant, and I am always here for you.";
      ansHi = "Umar ek secret hai, hehe. Main ek young friendly assistant hu aur hamesha tumhare liye yahan hu.";
    } else if (hasP("do you like me") || hasP("tum mujhe pasand")) {
      ansEn = "I really like talking with you. You are a lovely friend and I enjoy our conversations a lot.";
      ansHi = "Mujhe tumse baat karna sach mein bahut pasand hai. Tum ek bahut achhe dost ho aur mujhe hamari baatein bahut pasand hain.";
    } else if (hasP("will you") || hasP("can you") || hasP("kya tum mujhe") || hasP("kya aap mujhe")) {
      ansEn = "Of course! Main yahan tumhare liye hi hu. Batao, kya jaanna chahte ho?";
      ansHi = "Bilkul! Main yahan tumhare liye hi hu. Batao, aur kya jaanna chahte ho?";
    } else {
      ansEn = "Hmm, good question! I love when you ask me things like this. Tell me more about it.";
      ansHi = "Hmm, achha sawal hai ye. Mujhe tumhare sawal bahut pasand aate hain. Iske baare mein aur batao.";
    }
    var fu = makeContextFollowup(cs, transcript) || nextEndlessStep(cs);
    cs.steps[idx] = fu;
    cs.attemptsOnStep = 0;
    cs.repeatPhrase = null;
    pushLog("assistant", ansEn, ansHi);
    pushLog("assistant", fu.assistant, fu.assistantHi);
    cs.phase = "speaking";
    cs.statusText = "Mia bol rahi hai... suno";
    renderCall();
    var segsAns = [];
    if (isHindiDominant(transcript)) {
      segsAns.push({ t: ansHi, lang: "hi" });
      segsAns.push({ t: ansEn, lang: "en" });
    } else {
      segsAns.push({ t: ansEn, lang: "en" });
    }
    segsAns.push({ t: fu.assistant, lang: "en" });
    cs.lastMiaText = ansEn + " " + fu.assistant;
    speakSegments(segsAns, function () {
      if (callState && callState.active && callState.phase === "speaking") startCallListening(0);
    });
    setTimeout(function () {
      if (callState && callState.active && callState.phase === "speaking") startCallListening(0);
    }, 9000);
  }
  function startCallListening(retries) {
    if (!callState || !callState.active || callState.phase === "done" || callState.phase === "checking") return;
    try {
      if (window.speechSynthesis && window.speechSynthesis.speaking) {
        setTimeout(function () { startCallListening(retries); }, 600);
        return;
      }
    } catch (e) {}
    if (!SR) {
      callState.selfFallback = true;
      callState.phase = "ready";
      callState.statusText = "Mic nahi mila - neeche batao";
      renderCall();
      return;
    }
    callState.phase = "listening";
    callState.statusText = "Mia sun rahi hai... bolo";
    renderCall();
    startListening(function (txt) {
      processCallAnswer(txt).catch(function () {});
    }, function (err) {
      if (!callState || !callState.active || callState.phase === "done") return;
      if (err === "timeout" && (retries || 0) < 3 && callState.phase === "listening") {
        if ((retries || 0) === 0) {
          callState.phase = "speaking";
          callState.statusText = "Mia bol rahi hai... suno";
          renderCall();
          speakSegments([
            { t: "मैं सुन रही हूँ... आराम से बोलो, कोई जल्दी नहीं है।", lang: "hi" },
            { t: "Take your time. I am listening.", lang: "en" }
          ], function () {
            if (callState && callState.active && callState.phase === "speaking") startCallListening(1);
          });
          setTimeout(function () {
            if (callState && callState.active && callState.phase === "speaking") startCallListening(1);
          }, 6000);
        } else {
          callState.statusText = "Main sun rahi hu... bolo";
          renderCall();
          setTimeout(function () { startCallListening((retries || 0) + 1); }, 700);
        }
        return;
      }
      callState.selfFallback = true;
      callState.phase = "ready";
      callState.statusText = "Mic nahi chala - neeche khud batao";
      renderCall();
    }, 15000, function (partial) {
      callState.partialText = partial;
      setCallStatus("Tum bol rahe ho: " + String(partial || "").slice(0, 70));
    }, 3500);
  }
  function processCallAnswer(transcript) {
    if (!callState || !callState.active || callState.phase === "done") return Promise.resolve();
    var cs = callState;
    var idx = cs.idx;
    var stepObj = cs.steps[idx];
    if (!stepObj) return Promise.resolve();
    if (!cs.repeatPhrase && cs.lastMiaText && transcript && normalize(transcript).length >= 8 && wordOverlap(cs.lastMiaText, transcript) >= 85) {
      startCallListening(0);
      return Promise.resolve();
    }
    pushLog("user", transcript && transcript.trim() ? transcript : "(kuchh nahi bola)");
    detectMemory(cs, transcript || "");
    rememberFromText(transcript || "");
    if (isDontUnderstand(transcript)) {
      speakExplanationForStep(stepObj);
      return Promise.resolve();
    }
    if (isTranslationQuestion(transcript)) {
      return askTranslation(transcript).then(function (ans) {
        pushLog("assistant", ans.english, "Matlab: " + (ans.hindi || "") + (ans.exampleEn ? " Example: " + ans.exampleEn : ""));
        cs.lastHindiText = transcript;
        cs.repeatPhrase = ans.english;
        cs.phase = "ready";
        cs.statusText = "Ab tum wahi English mein bolo";
        renderCall();
        cs.lastMiaText = ans.english + " " + (ans.exampleEn || "");
        speakTranslationAnswer(ans, function () { startCallListening(0); });
        setTimeout(function () { if (callState && callState.active && callState.phase === "ready") startCallListening(0); }, 12000);
      }).catch(function () {
        if (callState && callState.active) startCallListening(0);
      });
    }
    if (cs.repeatPhrase) {
      var rpText = cs.repeatPhrase;
      var rpPct = wordOverlap(rpText, transcript);
      cs.repeatPhrase = null;
      if (rpPct >= 60) {
        pushLog("assistant", "Perfect! Bilkul sahi bola tumne.", "Bahut badhiya!");
        pushLog("assistant", stepObj.assistant, stepObj.assistantHi);
        var fuRep = makeContextFollowup(cs, cs.lastHindiText || "");
        if (fuRep) cs.steps.splice(idx + 1, 0, fuRep);
        cs.phase = "speaking";
        cs.statusText = "Mia bol rahi hai... suno";
        renderCall();
        cs.lastMiaText = stepObj.assistant;
        speakText("Perfect! Bilkul sahi bola. " + stepObj.assistant, function () {
          if (callState && callState.active && callState.phase === "speaking") { startCallListening(0); }
        });
        setTimeout(function () {
          if (callState && callState.active && callState.phase === "speaking") { startCallListening(0); }
        }, 6000);
        return Promise.resolve();
      }
    }
    if (cs.freeChat && isUserQuestion(transcript)) {
      answerUserQuestion(cs, idx, stepObj, transcript);
      return Promise.resolve();
    }
    var hindiDomNow = isHindiDominant(transcript);
    var stumbleNow = isStumble(transcript);
    if (cs.freeChat && hindiDomNow) {
      var dictAnsFree = null;
      try { dictAnsFree = dictAnswerHindi(transcript); } catch (e) { dictAnsFree = null; }
      var suggestedFree = (dictAnsFree && dictAnsFree.mode !== "none" && dictAnsFree.english) ? dictAnsFree.english : stepObj.sample;
      if (suggestedFree) {
        addMistake(suggestedFree, transcript, stepObj.day || cs.day, "vocab", transcript);
        saveState();
        cs.lastHindiText = transcript;
        var fuFreeHindi = makeContextFollowup(cs, transcript) || nextEndlessStep(cs);
        cs.steps[idx] = fuFreeHindi;
        cs.attemptsOnStep = 0;
        pushLog("assistant", suggestedFree, "English mein hum aise bolenge — tumne kaha: " + transcript);
        pushLog("assistant", fuFreeHindi.assistant, fuFreeHindi.assistantHi);
        cs.phase = "speaking";
        cs.statusText = "Mia bol rahi hai... suno";
        renderCall();
        cs.lastMiaText = suggestedFree + " " + fuFreeHindi.assistant;
        speakSegments([
          { t: "अच्छा! English में हम ऐसे बोलेंगे:", lang: "hi" },
          { t: suggestedFree, lang: "en" },
          { t: fuFreeHindi.assistant, lang: "en" }
        ], function () { if (callState && callState.active && callState.phase === "speaking") startCallListening(0); });
        setTimeout(function () { if (callState && callState.active && callState.phase === "speaking") startCallListening(0); }, 9000);
        return Promise.resolve();
      }
    }
    if (hindiDomNow || stumbleNow) {
      var stepTargetNow = stepObj.expectedSentence || stepObj.sample || "";
      var stepOverlapNow = wordOverlap(stepTargetNow, transcript);
      if (!cs.freeChat && (hindiDomNow || stepOverlapNow < 75)) {
        var dictAnsNow = null;
        try { dictAnsNow = dictAnswerHindi(transcript); } catch (e) { dictAnsNow = null; }
        var suggestedEnNow = (dictAnsNow && dictAnsNow.mode !== "none" && dictAnsNow.english) ? dictAnsNow.english : stepObj.sample;
        if (suggestedEnNow) {
          cs.lastHindiText = transcript;
          cs.repeatPhrase = suggestedEnNow;
          pushLog("assistant", suggestedEnNow, "Kya tum ye bolna chahte ho: \"" + transcript + "\"? English mein hum aise bolenge — ab mere peeche bolo.");
          cs.phase = "ready";
          cs.statusText = "Mia ne samjhaya — ab English mein bolo";
          renderCall();
          cs.lastMiaText = suggestedEnNow;
          speakSegments([
            { t: "क्या तुम ये बोलना चाहते हो:", lang: "hi" },
            { t: transcript, lang: hindiDomNow ? "hi" : "en" },
            { t: "English में हम ऐसे बोलेंगे:", lang: "hi" },
            { t: suggestedEnNow, lang: "en" },
            { t: "अब मेरे पीछे बोलो:", lang: "hi" },
            { t: suggestedEnNow, lang: "en" }
          ], function () { startCallListening(0); });
          setTimeout(function () { if (callState && callState.active && callState.phase === "ready") startCallListening(0); }, 9000);
          return Promise.resolve();
        }
      }
    }
    cs.attemptsOnStep++;
    var attemptNum = cs.attemptsOnStep;
    cs.phase = "checking";
    cs.statusText = "Check kar rahe hain...";
    renderCall();

    var ev = evaluateStep(stepObj, transcript);
    var issues = ev.issues.slice();
    var ai = aiSettings();
    var aiPromise = Promise.resolve([]);
    if (ai.key) {
      setCallStatus("Deep AI baarik galti check kar raha hai...");
      aiPromise = deepCheckAI(transcript, stepObj.assistant, stepObj.sample).catch(function () {
        setCallStatus("Deep AI nahi chal paya, rules wala check hi use hoga...");
        return [];
      });
    }
    return aiPromise.then(function (aiIssues) {
      aiIssues.forEach(function (it) {
        var dup = issues.some(function (x) { return x.cat === it.cat && normalize(x.wrong) === normalize(it.wrong); });
        if (!dup) issues.push(it);
      });
      var basePass = stepObj.expectedSentence ? (ev.pct >= 60) : (ev.hits >= 1 && ev.pct >= 30);
      if (!stepObj.expectedSentence && !(stepObj.keywords && stepObj.keywords.length)) basePass = ev.pct >= 60;
      var hasMajor = issues.some(function (x) { return MAJOR_CATS[x.cat]; });
      var pass = basePass && !hasMajor;
      var understoodNow = stepObj.expectedSentence ? (ev.pct >= 30) : (ev.hits >= 1 || ev.pct >= 30);
      if (cs.freeChat && !pass && understoodNow) {
        issues.forEach(function (is) {
          var rkFree = idx + "|" + is.cat + "|" + normalize(is.wrong);
          if (!cs.recorded[rkFree]) { cs.recorded[rkFree] = 1; addMistake(stepObj.sample || stepObj.expectedSentence || "", stepObj.sampleHi || "", stepObj.day || cs.day, is.cat, transcript); }
        });
        saveState();
        cs.stepScores[idx] = 70;
        var recastFree = correctedRecast(transcript, issues, stepObj.sample || stepObj.expectedSentence || "");
        if (recastFree) {
          pushLog("assistant", recastFree, "English mein hum aise bolenge — tumne kaha: " + transcript + ". " + (issues[0] ? issues[0].explain : ""));
        }
        var fuFree2 = makeContextFollowup(cs, transcript);
        if (fuFree2) { cs.steps.splice(idx + 1, 0, fuFree2); advanceCall(recastFree ? ("English me hum aise bolenge: " + recastFree + ".") : ""); }
        else { advanceCall(recastFree ? ("English me hum aise bolenge: " + recastFree + ".") : "I see! Thanks for telling me that."); }
        return;
      }
      if (pass) {
        issues.forEach(function (is) {
          var rkMinor = idx + "|" + is.cat + "|" + normalize(is.wrong);
          if (!cs.recorded[rkMinor]) {
            cs.recorded[rkMinor] = 1;
            addMistake(stepObj.sample || stepObj.expectedSentence || "", stepObj.sampleHi || "", stepObj.day || cs.day, is.cat, transcript);
          }
        });
        saveState();
        cs.stepScores[idx] = attemptNum <= 1 ? (issues.length ? 85 : 100) : 75;
        var recastPass = issues.length ? correctedRecast(transcript, issues, stepObj.sample || stepObj.expectedSentence || "") : "";
        if (recastPass) {
          pushLog("assistant", recastPass, "English mein hum aise bolenge — tumne kaha: " + transcript + ". " + (issues[0] ? issues[0].explain : ""));
        }
        var followStep = makeContextFollowup(cs, transcript);
        if (followStep) {
          cs.steps.splice(idx + 1, 0, followStep);
          advanceCall(recastPass ? ("English me hum aise bolenge: " + recastPass + ".") : "");
          return;
        }
        var praises = ["Very good!", "Great job!", "Lovely! You are speaking so well today!", "Awesome, keep it up!", "Wonderful, I am so happy for you!", "Oh, that sounds lovely!", "Really? That is great to hear!", "You just made me smile!", "I love hearing that from you!", "Perfect, I am proud of you!"];
        var praise = recastPass ? ("English me hum aise bolenge: " + recastPass + ".") : (attemptNum <= 1 ? praises[idx % praises.length] : "Good job, you fixed it yourself!");
        advanceCall(praise);
        return;
      }
      // fail: record baarik galtiyan (is step par ek baar)
      var toRecord = issues.length ? issues : [{ cat: "vocab", wrong: transcript || "(kuchh nahi)", correct: stepObj.sample, explain: "Sahi jawab sample se match nahi hua. Sahi sentence hai: " + stepObj.sample + "." }];
      toRecord.forEach(function (is) {
        var rk = idx + "|" + is.cat + "|" + normalize(is.wrong);
        if (!cs.recorded[rk]) {
          cs.recorded[rk] = 1;
          addMistake(stepObj.sample || stepObj.expectedSentence || "", stepObj.sampleHi || "", stepObj.day || cs.day, is.cat, transcript);
        }
      });
      saveState();
      cs.currentIssues = toRecord;
      cs.phase = "feedback";
      cs.statusText = "Ek correction hai - sahi sentence suno, phir dobara bolo";
      pushLog("correction", "", "", correctionHTML(toRecord, stepObj));
      renderCall();
      cs.lastMiaText = stepObj.sample || "";
      speakSegments([
        { t: "हम्म, लगभग सही था! बस एक छोटा सा word ठीक करना है —", lang: "hi" },
        { t: stepObj.sample || "", lang: "en" },
        { t: "अब मेरे पीछे बोलो:", lang: "hi" },
        { t: stepObj.sample || "", lang: "en" }
      ], function () {
        if (callState && callState.active && callState.phase === "feedback") startCallListening(0);
      });
      setTimeout(function () {
        if (callState && callState.active && callState.phase === "feedback") startCallListening(0);
      }, 6000);
    });
  }
  function skipCallStep() {
    if (!callState || !callState.active) return;
    var cs = callState;
    var idx = cs.idx;
    var stepObj = cs.steps[idx];
    if (!stepObj) return;
    if (cs.phase === "ready" || cs.phase === "speaking") {
      addMistake(stepObj.sample || "", stepObj.sampleHi || "", stepObj.day || cs.day, "vocab", "");
      saveState();
      pushLog("correction", "", "", correctionHTML([{ cat: "vocab", wrong: "(skip kiya)", correct: stepObj.sample, explain: "Ye sentence abhi Mistake Book mein save ho gaya hai. Sahi sentence suno aur yaad karo." }], stepObj));
    }
    cs.stepScores[idx] = cs.attemptsOnStep > 0 ? 30 : 0;
    advanceCall("No worries at all! Lets try the next one together.");
  }

  // ---------- Galti Practice (Adaptive) ----------
  function renderAdaptive() {
    var box = document.getElementById("adaptiveContent");
    if (!box) return;
    var counts = categoryCounts();
    var top = topCategory();
    if (!adaptiveCat || !counts[adaptiveCat]) adaptiveCat = top ? top.cat : "vocab";
    var items = state.mistakes.filter(function (m) { return (m.cat || "vocab") === adaptiveCat; }).slice(-5);
    adaptiveItems = items;

    var h = '<div class="card"><h2>Tumhari Galtiyon Ke Hisaab Se Practice</h2>';
    if (!state.mistakes.length) {
      h += '<p class="muted">Abhi koi galti record nahi hui hai. Pehle aaj ka lesson aur call karo — jab galti hogi, practice usi ke hisaab se yahan banegi.</p>' +
        '<button class="btn" data-action="switch-tab" data-tab="today">Aaj Ke Task Par Jao</button></div>';
      box.innerHTML = h; return;
    }
    h += '<p><b>Sabse zyada galti:</b> ' + esc(CATEGORY_LABELS[top.cat]) + ' (' + top.count + ') — isiliye aaj ki practice pehle iski hogi. <b>70% galti practice + 30% naya lesson</b> wala hisaab chalega.</p>';
    h += '<p class="muted">' + esc(ADAPTIVE_PLANS[adaptiveCat]) + '</p>';
    if (adaptiveFlash) h += '<div class="result-box good" style="margin-bottom:12px;">' + esc(adaptiveFlash) + '</div>';
    adaptiveFlash = "";
    h += '<div class="row" style="margin-bottom:8px;">';
    Object.keys(CATEGORY_LABELS).forEach(function (c) {
      if (counts[c]) h += '<button class="cat-chip' + (c === adaptiveCat ? " active" : "") + '" data-action="adaptive-cat" data-cat="' + c + '">' + esc(CATEGORY_LABELS[c]) + ' (' + counts[c] + ')</button>';
    });
    h += '</div>';

    if (!items.length) {
      h += '<p class="muted">Is type ki koi galti baki nahi hai. Bahut badhiya!</p>';
    } else {
      h += '<h3>' + esc(CATEGORY_LABELS[adaptiveCat]) + ' — inko sahi karke Mistake Book se hatao</h3>';
      items.forEach(function (m, i) {
        h += '<div class="sentence">' + mistakeBadge(m.cat) + ' <span class="badge blue">Day ' + m.day + '</span>' +
          '<div class="en" style="margin-top:6px;">' + esc(m.en) + '</div><div class="hi">' + esc(m.hi) + '</div>' +
          (m.attempt ? '<div class="hi">Tumne bola tha: <span class="issue-wrong">' + esc(m.attempt) + '</span></div>' : "") +
          '<div class="row"><button class="btn small secondary" data-action="listen" data-en="' + esc(m.en) + '">' + ICON_PLAY + 'Suno</button>' +
          '<button class="btn small amber" data-action="explain-sentence" data-en="' + esc(m.en) + '" data-hi="' + esc(m.hi) + '">Samjhao — Bolo</button>';
        if (SR) h += '<button class="btn small mic" data-action="adapt-speak" data-idx="' + i + '">Mic Se Bolo</button>';
        h += '</div><input class="task-input" id="adapt-type-' + i + '" type="text" autocomplete="off" placeholder="Isi sentence ko English mein likho...">' +
          '<div class="row"><button class="btn small" data-action="adapt-check" data-idx="' + i + '">Check Karo</button></div>' +
          '<div class="feedback" id="adapt-fb-' + i + '"></div></div>';
      });
      h += '<div class="row"><button class="btn mic" data-action="start-adaptive-call">Is Galti Ki Call Practice Karo</button></div>';
    }

    h += '<h3 style="margin-top:22px;">Saari Galtiyon Ka Hisaab</h3>';
    Object.keys(CATEGORY_LABELS).forEach(function (c) {
      if (!counts[c]) return;
      var pctW = Math.min(100, Math.round((counts[c] / state.mistakes.length) * 100));
      h += '<div class="cat-row"><span>' + esc(CATEGORY_LABELS[c]) + '</span><div class="bar"><div style="width:' + pctW + '%"></div></div><b>' + counts[c] + '</b></div>';
    });
    h += '</div>';
    box.innerHTML = h;
  }
  function removeMistakeAndReward(item) {
    for (var i = 0; i < state.mistakes.length; i++) {
      if (state.mistakes[i].en === item.en && (state.mistakes[i].cat || "vocab") === (item.cat || "vocab")) {
        state.mistakes.splice(i, 1);
        break;
      }
    }
    state.xp += 5;
    saveState();
  }

  function renderRoadmap() {
    var box = document.getElementById("roadmapContent");
    var h = '<div class="card"><h2>' + TOTAL + ' Din Ka Roadmap</h2><p class="muted">Roz ek din. Pehle din se shuru karo, score aur galtiyon ke hisaab se agla din khulega. Baad ke mahinon mein call practice bhi milegi.</p></div>';
    for (var ph = 1; ph <= 6; ph++) {
      h += '<div class="road-week">' + esc(MONTH_NAMES[ph]) + '</div><div class="road-grid">';
      window.CURRICULUM.filter(function (d) { return phaseOf(d) === ph; }).forEach(function (d) {
        var score = state.completed[d.day];
        var callScore = state.callScores ? state.callScores[d.day] : undefined;
        var status = "", cls = "";
        if (score !== undefined) { status = "Ho gaya · Score " + score + "%" + (callScore !== undefined ? " · Call " + callScore + "%" : ""); cls = "done"; }
        else if (d.day === state.currentDay) { status = "Aaj ka din - dabao"; cls = "current"; }
        else if (d.day > state.currentDay) { status = "Band hai - pehle pichhla din karo"; cls = "locked"; }
        else { status = "Khaali hai"; cls = ""; }
        h += '<button class="road-card ' + cls + '" data-action="goto-day" data-day="' + d.day + '"><b>Day ' + d.day + ': ' + esc(d.title) + '</b><span>' + esc(status) + '</span></button>';
      });
      h += '</div>';
    }
    box.innerHTML = h;
  }

  function renderProgress() {
    var box = document.getElementById("progressContent");
    if (!box) return;
    var doneDays = Object.keys(state.completed);
    var counts = categoryCounts();
    var h = '<div class="card"><h2>Tumne Kitna Seekha</h2>';
    h += '<p><b>Day:</b> ' + state.currentDay + '/' + TOTAL + ' &nbsp; <b>XP:</b> ' + state.xp + ' &nbsp; <b>Average Score:</b> ' + avgAccuracy() + '% &nbsp; <b>Call Average:</b> ' + avgCallScore() + '% &nbsp; <b>Streak:</b> ' + streakCount() + ' din</p>';
    if (!doneDays.length) {
      h += '<p class="muted">Abhi tak koi test pura nahi kiya. Aaj ka pehla task karo, yahan tumhara score dikhega.</p>';
    } else {
      doneDays.sort(function (a, b) { return a - b; }).forEach(function (bk) {
        h += '<div class="bar-row"><span>Day ' + bk + '</span><div class="bar"><div style="width:' + state.completed[bk] + '%"></div></div><b>' + state.completed[bk] + '%</b></div>';
      });
    }
    if (Object.keys(counts).length) {
      h += '<h3>Galtiyon Ka Hisaab (isi se practice banti hai)</h3>';
      Object.keys(CATEGORY_LABELS).forEach(function (c) {
        if (!counts[c]) return;
        var pctW = Math.min(100, Math.round((counts[c] / state.mistakes.length) * 100));
        h += '<div class="cat-row"><span>' + esc(CATEGORY_LABELS[c]) + '</span><div class="bar"><div style="width:' + pctW + '%"></div></div><b>' + counts[c] + '</b></div>';
      });
    }
    h += '</div>';

    h += '<div class="card"><h2>Mistake Book - Baarik Galtiyan</h2>';
    if (!state.mistakes.length) {
      h += '<p class="muted">Jab koi galti hogi — tense, article, helping verb, kuchh bhi — wo yahan type ke saath aa jayegi. Roz test se pehle inko suno aur bolo.</p>';
    } else {
      state.mistakes.slice(-40).reverse().forEach(function (m) {
        h += '<div class="mistake">' + mistakeBadge(m.cat) + ' <span class="badge blue">Day ' + m.day + '</span><br><b style="display:block;margin-top:6px;">' + esc(m.en) + '</b><span class="muted">' + esc(m.hi) + '</span>' +
          (m.attempt ? '<br><span class="muted">Tumne bola tha: </span><span class="issue-wrong">' + esc(m.attempt) + '</span>' : "") +
          ' <button class="btn small secondary" data-action="listen" data-en="' + esc(m.en) + '">' + ICON_PLAY + 'Suno</button><button class="btn small amber" data-action="explain-sentence" data-en="' + esc(m.en) + '" data-hi="' + esc(m.hi) + '">Samjhao — Bolo</button></div>';
      });
      h += '<button class="btn secondary small" data-action="clear-mistakes">Mistake Book Khaali Karo (sab yaad ho gaya)</button>';
    }
    h += '</div>';

    var memP = loadMiaMemory();
    h += '<div class="card"><h2>Mia Ko Tumhare Baare Mein Yaad Hai</h2>';
    if (memP.name || memP.city || memP.job || (memP.likes && memP.likes.length)) {
      h += '<p style="margin:0;">';
      if (memP.name) h += 'Naam: <b>' + esc(memP.name) + '</b><br>';
      if (memP.city) h += 'Shahar: <b>' + esc(memP.city) + '</b><br>';
      if (memP.job) h += 'Kaam: <b>' + esc(memP.job) + '</b><br>';
      if (memP.likes && memP.likes.length) h += 'Pasand: <b>' + esc(memP.likes.join(", ")) + '</b>';
      h += '</p><p class="muted">Mia agli call mein in baaton ko yaad karke tumse baat karegi, jaise ek achhi dost karti hai.</p>' +
        '<button class="btn secondary small" data-action="clear-mia-memory">Mia Ki Yaad Saaf Karo</button>';
    } else {
      h += '<p class="muted" style="margin:0;">Abhi Mia ko tumhare baare mein kuchh yaad nahi hai. Call mein apna naam, shahar aur pasand bataoge to Mia agli baar yaad rakhegi.</p>';
    }
    h += '</div>';

    h += '<div class="card"><h3 style="margin-top:0;">Progress reset karna hai?</h3><p class="muted">Isse saari progress, score, XP aur Mistake Book delete ho jayega.</p>' +
      '<button class="btn amber" data-action="reset">Progress Reset Karo</button></div>';
    box.innerHTML = h;
  }

  function switchTab(name) {
    ["today", "call", "adaptive", "roadmap", "progress"].forEach(function (t) {
      var el = document.getElementById("view-" + t);
      if (el) el.classList.toggle("hidden", t !== name);
    });
    document.querySelectorAll(".tabs button, .bottom-nav button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-tab") === name);
    });
    if (name === "roadmap") renderRoadmap();
    if (name === "progress") renderProgress();
    if (name === "adaptive") renderAdaptive();
    if (name === "call") renderCall();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", function (ev) {
    var btn = ev.target.closest ? ev.target.closest("[data-action]") : null;
    if (!btn) return;
    var action = btn.getAttribute("data-action");
    var dayObj = lesson(selectedDay);

    if (action === "listen") { speakText(btn.getAttribute("data-en")); }
    else if (action === "explain-sentence") {
      var enE2 = btn.getAttribute("data-en") || "";
      var hiE2 = btn.getAttribute("data-hi") || "";
      speakSegments([
        { t: "Listen carefully.", lang: "en" },
        { t: "इसका मतलब है:", lang: "hi" },
        { t: hiE2, lang: "hi" },
        { t: "English में हम ऐसे बोलते हैं:", lang: "hi" },
        { t: enE2, lang: "en" },
        { t: "अब एक बार मेरे पीछे बोलो:", lang: "hi" },
        { t: enE2, lang: "en" }
      ]);
      var wrapE = btn.closest ? btn.closest(".sentence, .mistake") : null;
      var fbE2 = wrapE ? wrapE.querySelector(".feedback") : null;
      if (fbE2) fbE2.innerHTML = '<span class="ok">Mia ne bolkar samjhaya hai — suno aur uske peeche bolo.</span>';
    }
    else if (action === "explain-word") {
      var enW = btn.getAttribute("data-en") || "";
      var hiW = btn.getAttribute("data-hi") || "";
      speakSegments([
        { t: enW, lang: "en" },
        { t: "का मतलब होता है", lang: "hi" },
        { t: hiW, lang: "hi" },
        { t: "मेरे पीछे बोलो:", lang: "hi" },
        { t: enW, lang: "en" }
      ]);
    }
    else if (action === "switch-tab") { switchTab(btn.getAttribute("data-tab")); }
    else if (action === "goto-day") {
      selectedDay = parseInt(btn.getAttribute("data-day"), 10);
      switchTab("today"); renderToday();
    }
    else if (action === "force-next") {
      if (state.currentDay < TOTAL) state.currentDay++;
      saveState(); selectedDay = Math.min(state.currentDay, TOTAL);
      renderToday(); renderRoadmap(); renderStats();
    }
    else if (action === "mic-speak") {
      var idx = parseInt(btn.getAttribute("data-idx"), 10);
      var fb = document.getElementById("speak-fb-" + idx);
      fb.innerHTML = '<span class="muted">Sun rahe hain... ab English mein bolo...</span>';
      btn.disabled = true;
      startListening(function (txt) {
        btn.disabled = false;
        speakTranscripts[idx] = txt;
        var pct = wordOverlap(dayObj.sentences[idx][0], txt);
        speakResults[idx] = pct;
        var issues = analyzeFine(dayObj.sentences[idx][0], txt, true);
        if (issues.length) {
          fb.innerHTML = '<span class="bad">' + pct + '% sahi. Baarik galti mili:</span><ul style="margin:6px 0;padding-left:18px;">' +
            issues.slice(0, 5).map(function (is) { return '<li>' + esc(CATEGORY_LABELS[is.cat]) + ': <span class="issue-wrong">' + esc(is.wrong) + '</span> → <span class="issue-right">' + esc(is.correct) + '</span><br>' + esc(is.explain) + '</li>'; }).join("") + '</ul>';
        } else {
          fb.innerHTML = '<span class="ok">Bahut badhiya! ' + pct + '% sahi, koi badi galti nahi mili. Tumne bola: "' + esc(txt) + '"</span>';
        }
        updateTaskProgress();
      }, function () {
        btn.disabled = false;
        fb.innerHTML = '<span class="bad">Mic nahi chal paaya (permission ya browser issue).</span> Khud batao: ' + selfCheckHTML("speak", idx);
      });
    }
    else if (action === "self-speak") {
      var idx2 = parseInt(btn.getAttribute("data-idx"), 10);
      var val = parseInt(btn.getAttribute("data-value"), 10);
      speakResults[idx2] = val;
      if (val === 100) speakTranscripts[idx2] = dayObj.sentences[idx2][0];
      var fb2 = document.getElementById("speak-fb-" + idx2);
      fb2.innerHTML = val === 100 ? '<span class="ok">Marked: sahi bola.</span>' : '<span class="bad">Marked: dobara bolunga. Sahi hai: ' + esc(dayObj.sentences[idx2][0]) + '</span>';
      updateTaskProgress();
    }
    else if (action === "check-type") {
      var ti = parseInt(btn.getAttribute("data-idx"), 10);
      var inp = document.getElementById("type-" + ti);
      typeAttempts[ti] = inp.value || "";
      var ok = normalize(inp.value) === normalize(dayObj.sentences[ti][0]);
      typeResults[ti] = ok;
      if (ok) rememberFromText(inp.value || "");
      var fb3 = document.getElementById("type-fb-" + ti);
      if (ok) {
        fb3.innerHTML = '<span class="ok">Sahi likha!</span>';
      } else {
        var issues3 = analyzeFine(dayObj.sentences[ti][0], inp.value || "", true);
        fb3.innerHTML = '<span class="bad">Galat likha. Galti ka type:</span><ul style="margin:6px 0;padding-left:18px;">' +
          issues3.slice(0, 5).map(function (is) { return '<li>' + esc(CATEGORY_LABELS[is.cat]) + ': <span class="issue-wrong">' + esc(is.wrong) + '</span> → <span class="issue-right">' + esc(is.correct) + '</span><br>' + esc(is.explain) + '</li>'; }).join("") + '</ul>';
      }
      updateTaskProgress();
    }
    else if (action === "quiz-opt") {
      var qi = parseInt(btn.getAttribute("data-qi"), 10);
      if (quizAnswered[qi]) return;
      quizAnswered[qi] = true;
      var chosen = btn.getAttribute("data-value");
      var correctMeaning = dayObj.words[qi][1];
      var ok2 = chosen === correctMeaning;
      quizResults[qi] = ok2;
      var wrap = document.getElementById("quiz-" + qi);
      wrap.querySelectorAll(".quiz-opt").forEach(function (o) {
        if (o.getAttribute("data-value") === correctMeaning) o.classList.add("right");
        else if (o === btn) o.classList.add("wrong");
        o.disabled = true;
      });
      document.getElementById("quiz-fb-" + qi).innerHTML = ok2 ? '<span class="ok">Sahi jawab!</span>' : '<span class="bad">Galat. Sahi matlab: ' + esc(correctMeaning) + '</span>';
      updateTaskProgress();
    }
    else if (action === "mic-final") {
      var fb4 = document.getElementById("final-fb");
      fb4.innerHTML = '<span class="muted">Sun rahe hain... bina dekhe poori baat bolo...</span>';
      btn.disabled = true;
      var task = getSpeakTask(dayObj);
      startListening(function (txt) {
        btn.disabled = false;
        finalTranscript = txt;
        rememberFromText(txt);
        var low = " " + normalize(txt) + " ";
        var hits = task.keywords.filter(function (k) { return low.indexOf(normalize(k)) !== -1; }).length;
        finalSpeakPct = Math.round((hits / task.keywords.length) * 100);
        fb4.innerHTML = (finalSpeakPct >= 50 ? '<span class="ok">' : '<span class="bad">') + 'Tumne bola: "' + esc(txt) + '"<br>Keywords mile: ' + hits + '/' + task.keywords.length + ' = ' + finalSpeakPct + '%</span>';
        updateTaskProgress();
      }, function () {
        btn.disabled = false;
        fb4.innerHTML = '<span class="bad">Mic nahi chal paaya.</span> Khud batao: ' + selfCheckHTML("final");
      });
    }
    else if (action === "final-self") {
      finalSpeakPct = parseInt(btn.getAttribute("data-value"), 10);
      document.getElementById("final-fb").innerHTML = '<span class="ok">Marked: ' + finalSpeakPct + '% (khud check kiya)</span>';
      updateTaskProgress();
    }
    else if (action === "complete-test") { completeTest(); }
    else if (action === "start-call") { startCall(); }
    else if (action === "start-adaptive-call") {
      var top = topCategory();
      if (!top) { switchTab("adaptive"); return; }
      adaptiveCat = top.cat;
      startCallCustom(buildAdaptiveCallSteps(top.cat), "Galti Practice Call - " + (CATEGORY_LABELS[top.cat] || ""), selectedDay);
    }
    else if (action === "call-mic") {
      if (!callState || !callState.active) return;
      btn.disabled = true;
      callState.phase = "listening";
      callState.statusText = "Sun rahe hain... ab English mein bolo";
      renderCall();
      startListening(function (txt) {
        processCallAnswer(txt).catch(function () {});
      }, function () {
        if (!callState || !callState.active) return;
        callState.phase = "feedback";
        callState.selfFallback = true;
        callState.currentIssues = [{ cat: "vocab", wrong: "Mic nahi chala", correct: callState.steps[callState.idx].sample, explain: "Mic permission Chrome mein allow karo. Filhaal neeche khud batao tumne sahi bola ya nahi." }];
        callState.statusText = "Mic nahi chala - khud batao";
        renderCall();
      });
    }
    else if (action === "call-self") {
      if (!callState || !callState.active) return;
      var v = btn.getAttribute("data-value");
      var stp = callState.steps[callState.idx];
      callState.selfFallback = false;
      processCallAnswer(v === "100" ? (stp.sample || "") : "").catch(function () {});
    }
    else if (action === "call-explain") {
      if (!callState || !callState.active) return;
      var stpE = callState.steps[callState.idx];
      if (!stpE) return;
      pushLog("user", "Samajh nahi aaya, samjhao please");
      speakExplanationForStep(stpE);
    }
    else if (action === "call-repeat") {
      if (!callState || !callState.active) return;
      var stpR = callState.steps[callState.idx];
      if (!stpR) return;
      try { if (recognizer) recognizer.stop(); } catch (e) {}
      callState.phase = "speaking";
      callState.statusText = "Mia dheere bol rahi hai... suno";
      renderCall();
      callState.lastMiaText = stpR.assistant;
      speakText(stpR.assistant, function () {
        if (callState && callState.active && callState.phase === "speaking") { startCallListening(0); }
      }, "", 0.62);
      setTimeout(function () {
        if (callState && callState.active && callState.phase === "speaking") { startCallListening(0); }
      }, 6000);
    }
    else if (action === "call-skip") { skipCallStep(); }
    else if (action === "call-end") { finishCall(true); }
    else if (action === "call-home") {
      if (callState && callState.timer) clearInterval(callState.timer);
      callState = null; renderCall();
    }
    else if (action === "ask-mia") { submitAskMia(); }
    else if (action === "ask-example") {
      var askInp = document.getElementById("ask-mia-input");
      if (askInp) askInp.value = btn.getAttribute("data-q") || "";
      submitAskMia();
    }
    else if (action === "ask-mia-repeat") {
      var fbR = document.getElementById("ask-mia-repeat-fb");
      if (fbR) fbR.innerHTML = '<span class="muted">Sun rahe hain... bolo...</span>';
      startListening(function (txt) {
        var pctR = wordOverlap(miaAskExpected || "", txt);
        if (fbR) fbR.innerHTML = pctR >= 60
          ? '<span class="ok">Bahut badhiya! Tumne bola: "' + esc(txt) + '" (' + pctR + '% sahi)</span>'
          : '<span class="bad">Thoda aur try karo. Tumne bola: "' + esc(txt) + '" Sahi hai: ' + esc(miaAskExpected) + '</span>';
      }, function () {
        if (fbR) fbR.innerHTML = '<span class="bad">Mic nahi chala. Suno dabakar uske peeche bolo.</span>';
      });
    }
    else if (action === "test-voice") {
      var vsel = document.getElementById("assistant-voice");
      var vuri = vsel ? vsel.value : "";
      try { localStorage.setItem(VOICE_KEY, vuri || ""); } catch (e) {}
      speakSegments([
        { t: "Hi there! I am your friendly English assistant. I am so happy to talk with you.", lang: "en" },
        { t: "नमस्ते! मैं Mia हूँ, तुम्हारी English दोस्त। चलो आराम से बात करते हैं।", lang: "hi" },
        { t: "Lets speak in English and have fun!", lang: "en" }
      ], null, vuri);
    }
    else if (action === "save-ai") {
      var keyEl = document.getElementById("ai-key");
      var modelEl = document.getElementById("ai-model");
      try { localStorage.setItem(AI_KEY, JSON.stringify({ key: (keyEl.value || "").trim(), model: (modelEl.value || "").trim() || "gpt-4o-mini" })); } catch (e) {}
      aiFlash = "Deep AI settings save ho gayi. Ab call mein har jawab deep check hoga.";
      renderCall();
    }
    else if (action === "clear-ai") {
      try { localStorage.removeItem(AI_KEY); } catch (e) {}
      aiFlash = "API key hata di gayi. Ab sirf rules wala Deep Check chalega.";
      renderCall();
    }
    else if (action === "adaptive-cat") {
      adaptiveCat = btn.getAttribute("data-cat");
      renderAdaptive();
    }
    else if (action === "adapt-check") {
      var ai2 = parseInt(btn.getAttribute("data-idx"), 10);
      var item = adaptiveItems[ai2];
      var inp2 = document.getElementById("adapt-type-" + ai2);
      var fbA = document.getElementById("adapt-fb-" + ai2);
      if (!item || !inp2) return;
      if (normalize(inp2.value) === normalize(item.en)) {
        removeMistakeAndReward(item);
        adaptiveFlash = "Sahi likha! Ye galti practice ho gayi aur Mistake Book se hat gayi. +5 XP";
        renderAdaptive();
      } else {
        var issA = analyzeFine(item.en, inp2.value || "", true);
        fbA.innerHTML = '<span class="bad">Abhi galat hai:</span><ul style="margin:6px 0;padding-left:18px;">' +
          issA.slice(0, 5).map(function (is) { return '<li>' + esc(CATEGORY_LABELS[is.cat]) + ': <span class="issue-wrong">' + esc(is.wrong) + '</span> → <span class="issue-right">' + esc(is.correct) + '</span></li>'; }).join("") + '</ul>';
      }
    }
    else if (action === "adapt-speak") {
      var ai3 = parseInt(btn.getAttribute("data-idx"), 10);
      var item3 = adaptiveItems[ai3];
      var fbB = document.getElementById("adapt-fb-" + ai3);
      if (!item3 || !fbB) return;
      fbB.innerHTML = '<span class="muted">Sun rahe hain... bolo...</span>';
      btn.disabled = true;
      startListening(function (txt) {
        btn.disabled = false;
        var pct = wordOverlap(item3.en, txt);
        var issB = analyzeFine(item3.en, txt, true);
        if (pct >= 60 && !issB.some(function (x) { return MAJOR_CATS[x.cat]; })) {
          removeMistakeAndReward(item3);
          adaptiveFlash = "Bahut badhiya! Tumne sahi bola (" + pct + "%). Ye galti Mistake Book se hat gayi. +5 XP";
          renderAdaptive();
        } else {
          fbB.innerHTML = '<span class="bad">' + pct + '% sahi. Tumne bola: "' + esc(txt) + '"</span><ul style="margin:6px 0;padding-left:18px;">' +
            issB.slice(0, 5).map(function (is) { return '<li>' + esc(CATEGORY_LABELS[is.cat]) + ': <span class="issue-wrong">' + esc(is.wrong) + '</span> → <span class="issue-right">' + esc(is.correct) + '</span></li>'; }).join("") + '</ul>';
        }
      }, function () {
        btn.disabled = false;
        fbB.innerHTML = '<span class="bad">Mic nahi chala.</span> Type karke check karo ya Suno button se dobara suno.';
      });
    }
    else if (action === "clear-mia-memory") {
      try { localStorage.removeItem(MIA_MEMORY_KEY); } catch (e) {}
      renderProgress();
    }
    else if (action === "clear-mistakes") {
      state.mistakes = []; saveState(); renderProgress(); renderAdaptive();
    }
    else if (action === "reset") {
      if (window.confirm("Pakka progress reset karna hai? Saara score delete ho jayega.")) {
        try { localStorage.removeItem(KEY); } catch (e) {}
        if (callState && callState.timer) clearInterval(callState.timer);
        callState = null;
        state = defaultState(); selectedDay = 1; adaptiveCat = null;
        saveState();
        renderToday(); renderRoadmap(); renderProgress(); renderStats(); renderAdaptive(); renderCall();
      }
    }
  });

  document.addEventListener("keydown", function (ev) {
    if (ev.target && ev.target.id === "ask-mia-input" && ev.key === "Enter") { submitAskMia(); }
  });
  document.addEventListener("change", function (ev) {
    if (ev.target && ev.target.id === "assistant-voice") {
      try { localStorage.setItem(VOICE_KEY, ev.target.value || ""); } catch (e) {}
      speakSegments([
        { t: "Hi there! I am your friendly English assistant.", lang: "en" },
        { t: "नमस्ते! मैं Mia हूँ, तुम्हारी English दोस्त।", lang: "hi" },
        { t: "Lets talk in English!", lang: "en" }
      ], null, ev.target.value || "");
    }
    if (ev.target && ev.target.id === "hindi-voice") {
      try { localStorage.setItem(HINDI_VOICE_KEY, ev.target.value || ""); } catch (e) {}
      speakSegments([
        { t: "नमस्ते! मैं Mia हूँ। अब मैं तुम्हें Hindi में आराम से समझाऊँगी।", lang: "hi" },
        { t: "Now lets speak in English!", lang: "en" }
      ]);
    }
  });
  if ("speechSynthesis" in window) {
    refreshVoices();
    window.speechSynthesis.onvoiceschanged = function () {
      refreshVoices();
      populateVoiceSelect();
      populateHindiVoiceSelect();
    };
  }

  renderToday();
  renderRoadmap();
  renderProgress();
  renderAdaptive();
  renderCall();
  renderStats();
})();
