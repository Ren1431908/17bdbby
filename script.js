/* ---------- EDIT THIS PART ---------- */
const CONFIG = {
  name: "My Fairy",
  realName: "Zalap",
  birthday: "2009-12-03", // her birth date, YYYY-MM-DD
  passcode: "1908", // shown with fingers: 1, 9, 0, 8 (total fingers on both hands, fist = 0)
  question: "When is our anniversary?",
  lightPhoto: "images/reveal.jpg",
  lightText: "Surprise! There you are, my fairy. Happy 17th birthday! 💖",
  // ALL your important dates. Order doesn't matter, they sort themselves.
  // Delete "todo: true" once a date is real. "yearly: true" adds a "next one in X days" line.
  dates: [
    { date: "2025-06-14", icon: "💬", title: "We started talking", note: "Lessons turned into long chats.", todo: true },
    { date: "2025-08-19", icon: "💖", title: "We became a couple", note: "The day we became us.", yearly: true },
    { date: "2025-01-01", icon: "🍽️", title: "Our first date", note: "Add the real date and a little memory.", todo: true },
    { date: "2025-01-01", icon: "🐟", title: "Shwedagon Pagoda", note: "The day the bird skipped my food basket and went straight for yours.", todo: true },
    { date: "2026-12-02", icon: "🍰", title: "We baked a red velvet cake", note: "It tasted really good." },
    { date: "2009-12-03", icon: "🎂", title: "Your birthday", note: "The day my fairy came into the world.", yearly: true },
    { date: "2000-01-01", icon: "🎈", title: "My birthday", note: "Add the real date.", yearly: true, todo: true }
  ],
  bucket: ["Go to an aquarium together 🐠", "Get married one day 💍", "Cook together 🍳", "Have a daughter together one day 🎀", "Visit a place full of reptiles 🦎", "Spoil you with a whole set of jewellery 💎", "Watch the stars together ✨", "Go to a night festival together 🎡"],
  bpm: 120,
  awayTitle: "Come back, my fairy 🥺",
  loading: ["Rolling the parata…", "Boiling the aloo…", "Teaching the bat to fly…", "Polishing the moon…", "Counting your fingers…"],
  bat: { home: "Koko says hi, my fairy 🦇", dates: "Every date here matters.", stats: "Look how many days we’ve made 🥹", light: "Psst, I’m scared of the dark.", moon: "I work the night shift 🌙", report: "Teacher is very proud.", word: "Psst, I know this name 👀", game: "Aloo, meet parata.", us: "Look at us!", heart: "Bat hearts beat fast too.", bucket: "Add something fun!", letter: "Read it slowly 💌", cake: "Make a good wish!" },
  batTaps: ["You’re my favourite person, my fairy.", "Koko thinks you’re adorable.", "Drink some water, then smile 😊", "Today you get all the hugs.", "You make everything better."],
  moonText: "This was the moon above us the night we became a couple.",
  word: "VAMPIRE KOKO",
  wordHint: "The nickname you gave me 🦇", // edit this clue
  wordWin: "Yes! Vampire Koko 🦇💖 still yours, forever.",
  lives: 8,
  // Report card rows are drafts, change them to your own jokes
  report: [
    { subject: "Kindness", grade: "A+", note: "Always kind. No notes." },
    { subject: "Spoiling the teacher", grade: "A+", note: "Spoils me rotten." },
    { subject: "Making me laugh", grade: "A+", note: "Every single time." },
    { subject: "Patience", grade: "A+", note: "Handles all of my craziness." },
    { subject: "Taking videos for me", grade: "A-", note: "Takes ages, but she always does it." },
    { subject: "Tickling the teacher", grade: "C", note: "Doesn’t steal my food, attacks me with tickles instead." },
    { subject: "Knowledge of the outside world", grade: "D", note: "We’ll learn it together." },
    { subject: "GED overall", grade: "778", note: "Your tutor is SO proud." }
  ],
  reportRemark: "Scored 778 overall on her GED. Best student I ever tutored, and promoted to girlfriend on 19 August 2025.",
  together: "2025-08-19", // the day you became a couple, YYYY-MM-DD
  matchText: "Perfect match. Aloo found its parata, and I found you.",
  revealPhoto: "images/Happiest.jpg",
  photos: [
    { src: "images/covered kiss.jpg", cap: "One of my fav photobooth pic of us" },
    { src: "images/kiss.jpg", cap: "Happiest day EVER" },
    { src: "images/hands.jpg", cap: "holding your hand after so long" },
    { src: "images/surprise.jpg", cap: "My bby surprising me!!!" },
    { src: "images/couple.jpg", cap: "Baker bby and baker koko" }
  ],
  letter: `HAPPY BIRTHDAY MY LOVE!!!

HAPPY 17TH BIRTHDAYYYYY! OMG you are getting so old now 😭

I remember when you and your sister were just tiny little kids and I got ignored. One more year and you will be 18. And once you are, I will finally be able to date you PUBLICLY! Yippee! I love you so much, and you will never understand the amount of love flowing in my veins when I think about you. You ask me why I don’t eat much? It’s because I have too many butterflies in my belly to eat, LOL.

On a serious note, you’re on your way to becoming an adult. My baby has always been so mature, even before getting anywhere close to it, but you will always be my baby. There are a lot of things in the world you haven’t experienced yet, some bad and some good, and I’m right beside you, so we can go through all of it together. Don’t worry, love. You can always count on me!

I never would have guessed we’d arrive at this spot today. Already over 470 days, WOAHHHH hehehe. I love you, baby. Since the day I first met you, you had a strange pull that kept bringing me closer, even when I was purposely trying to ignore it. You are genuinely VERY different from every other girl I’ve met in my entire life. You are so elegant. I’m a very selfish guy with lots of needs and wants when it comes to a girlfriend, to the point that I thought there was no way I’d ever find a girl like that. And yet, AND YET, I somehow found you.

AND I PULLED YOU TOO, LIKE WOAHHHHH!!!

I love you more than anything in the entire world, and anything outside of it. Even if I compare my love to something from anyone’s imagination, it’s still so little. Sometimes I just want to invent a new word for the English dictionary to express my love, because “endless” isn’t enough.

I wish you all the best on your 17th birthday, my love, my fairy, my queen, my baby, my aloo, my EVERYTHING! Have so much fun today, and thank you for being you. I would never ask you to be someone different, or ask for someone different.

To infinity and beyond! I love you to the moon and back! 🌙`,
  reasons: [
    "We were both so shy when we first met.",
    "You mistook my black hair for brunette and said your crush had brunette hair. I still smile about that.",
    "At Shwedagon the bird skipped my basket and went for yours, and you were so scared. I’m smiling just thinking about it.",
    "I was SO proud when you scored 778 overall on your GED.",
    "You gave me your first love, and you still put up with all my craziness.",
    "You spoil me rotten and you support my Pokémon dreams.",
    "You made me a custom Pokémon pack, and it’s still behind my phone.",
    "We baked a red velvet cake together and it actually tasted good."
  ],
  wish: "Wish made. Now hold my hand and we’ll make it happen."
};
/* ---------- END OF EDITABLE PART ---------- */

const $ = s => document.querySelector(s);
const pick = a => a[Math.floor(Math.random() * a.length)];
const page = document.body.dataset.page;
try { if (localStorage.getItem("theme") === "night") document.documentElement.dataset.theme = "night"; } catch {}
let ok = false;
try { ok = sessionStorage.getItem("ok") === "1"; } catch {}
if (page !== "gate" && page !== "lost" && !ok) location.replace("index.html");
const PAGES = [["home", "home.html", "🏠", "Home"], ["dates", "dates.html", "📅", "Dates"], ["stats", "stats.html", "🔢", "Numbers"], ["light", "flashlight.html", "🔦", "Flashlight"], ["moon", "moon.html", "🌙", "Moon"], ["report", "report.html", "📝", "Report"], ["word", "word.html", "🦇", "Word"], ["game", "aloo.html", "🥔", "Aloo"], ["us", "gallery.html", "📸", "Us"], ["heart", "heart.html", "💓", "Heartbeat"], ["bucket", "bucket.html", "✅", "Bucket list"], ["letter", "letter.html", "💌", "Letter"], ["cake", "cake.html", "🎂", "Cake"]];
const NEXT = { dates: "stats.html", stats: "flashlight.html", us: "heart.html", heart: "bucket.html", bucket: "letter.html", letter: "cake.html" };

// Shows a photo in a box; if the file is missing, shows an emoji instead.
function setPic(box, src, emoji) {
  const img = new Image();
  img.alt = "";
  img.onerror = () => { box.innerHTML = `<span class="emoji">${emoji}</span>`; };
  img.src = src;
  box.innerHTML = "";
  box.appendChild(img);
}

function confetti() {
  const bits = ["🎉", "💖", "✨", "🌸", "🎀", "🎂", "💕"];
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("span");
    s.className = "conf";
    s.textContent = bits[i % bits.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 16 + Math.random() * 20 + "px";
    s.style.animationDuration = 2 + Math.random() * 2 + "s";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 4500);
  }
}

function hearts() {
  setInterval(() => {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = ["💗", "💖", "💕"][Math.floor(Math.random() * 3)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 14 + Math.random() * 16 + "px";
    h.style.animationDuration = 6 + Math.random() * 5 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 11000);
  }, 900);
}

function buildNav() {
  const n = document.createElement("nav");
  n.setAttribute("aria-label", "Pages");
  n.innerHTML = `<button class="menu" aria-expanded="false">☰ Menu</button><div class="links">${PAGES.map(([k, href, icon, label]) => `<a href="${href}"${k === page ? ' class="on"' : ""}>${icon} ${label}</a>`).join("")}</div><button class="mode" aria-label="Switch day and night"></button>`;
  n.querySelector(".menu").addEventListener("click", e => {
    e.currentTarget.setAttribute("aria-expanded", n.classList.toggle("open"));
  });
  const mode = n.querySelector(".mode");
  const label = () => { mode.textContent = document.documentElement.dataset.theme === "night" ? "☀️ Day" : "🌃 Night"; };
  mode.addEventListener("click", () => {
    const night = document.documentElement.dataset.theme !== "night";
    document.documentElement.dataset.theme = night ? "night" : "";
    try { localStorage.setItem("theme", night ? "night" : "day"); } catch {}
    label();
  });
  label();
  document.body.prepend(n);
}

function cursorTrail() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let lx = 0, ly = 0;
  addEventListener("pointermove", e => {
    if (Math.hypot(e.clientX - lx, e.clientY - ly) < 28) return;
    lx = e.clientX; ly = e.clientY;
    const t = document.createElement("span");
    t.className = "trail";
    t.textContent = ["💗", "✨", "🌸", "💖"][Math.floor(Math.random() * 4)];
    t.style.left = lx + "px";
    t.style.top = ly + "px";
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 900);
  });
}

const MP = "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";
const MODEL = "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";

// Counts raised fingers on one hand (works whichever way the hand is turned).
function countFingers(h, W, H) {
  const d = (a, b) => Math.hypot((a.x - b.x) * W, (a.y - b.y) * H);
  let n = [[8, 6], [12, 10], [16, 14], [20, 18]].filter(([t, p]) => d(h[t], h[0]) > d(h[p], h[0])).length;
  if (d(h[4], h[17]) > d(h[3], h[17])) n++; // thumb
  return n;
}

function initGate() {
  const need = CONFIG.passcode;
  let got = "", live = false, stream, lm;
  $("#q").textContent = CONFIG.question;
  const say = t => { $("#status").textContent = t; };
  const dots = () => { $("#dots").textContent = [...need].map((_, i) => i < got.length ? "💗" : "🤍").join(" "); };
  dots();

  const unlock = () => {
    live = false;
    if (stream) stream.getTracks().forEach(t => t.stop());
    try { sessionStorage.setItem("ok", "1"); } catch {}
    say("Yes! Welcome in, my love 💖");
    confetti();
    setTimeout(() => { location.href = "home.html"; }, 1600);
  };
  const accept = n => {
    if (String(n) === need[got.length]) {
      got += n; dots();
      if (got.length === need.length) unlock(); else say("Got it 💕 Now the next number.");
    } else {
      got = ""; dots(); say("Not quite. Let’s start again from the first number.");
    }
  };

  $("#go").addEventListener("click", () => {
    if ($("#typed").value.trim() === need) unlock(); else say("Hmm, that’s not it. Try again 💭");
  });

  let seen = null, since = 0, locked = null, armed = true, lastT = -1;
  const track = v => {
    if (!live) return;
    if (v.currentTime !== lastT) {
      lastT = v.currentTime;
      const r = lm.detectForVideo(v, performance.now());
      const n = r.landmarks.length ? r.landmarks.reduce((sum, h) => sum + countFingers(h, v.videoWidth, v.videoHeight), 0) : null;
      $("#seen").textContent = n === null ? "Show me your hands 🙌" : `I see ${n}`;
      const now = performance.now();
      if (n !== seen) { seen = n; since = now; }
      if (n !== locked) armed = true;
      const held = n === null || !armed ? 0 : Math.min(1, (now - since) / 1100);
      $("#bar i").style.width = held * 100 + "%";
      if (held === 1) { locked = n; armed = false; accept(n); }
    }
    requestAnimationFrame(() => track(v));
  };

  $("#start").addEventListener("click", async () => {
    $("#start").disabled = true;
    say("Waking up the camera…");
    try {
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" } });
      const v = $("#vid");
      v.srcObject = stream;
      await v.play();
      $("#cam").hidden = false;
      $("#bar").hidden = false;
      say("Loading the hand magic…");
      const vision = await import(MP + "/vision_bundle.mjs");
      const files = await vision.FilesetResolver.forVisionTasks(MP + "/wasm");
      const make = delegate => vision.HandLandmarker.createFromOptions(files, { baseOptions: { modelAssetPath: MODEL, delegate }, runningMode: "VIDEO", numHands: 2 });
      try { lm = await make("GPU"); } catch { lm = await make("CPU"); }
      live = true;
      say("Show the first number. Hold it for a second.");
      track(v);
    } catch (e) {
      $("#start").disabled = false;
      say("I couldn’t start the camera. Allow camera access, or type the answer below.");
    }
  });
}

function initLight() {
  const st = $("#lit");
  setPic($("#scene"), CONFIG.lightPhoto, "💑");
  st.addEventListener("pointermove", e => {
    const r = st.getBoundingClientRect();
    st.style.setProperty("--x", e.clientX - r.left + "px");
    st.style.setProperty("--y", e.clientY - r.top + "px");
  });
  let first = true;
  $("#switch").addEventListener("click", e => {
    const on = st.classList.toggle("on");
    e.currentTarget.setAttribute("aria-pressed", on);
    $("#lightText").textContent = on ? CONFIG.lightText : "";
    $("#after").hidden = !on;
    if (on && first) { first = false; confetti(); }
  });
}

function initMoon() {
  const SYN = 29.530588853;
  const input = $("#moonDate");
  const names = [[0.03, "New Moon"], [0.22, "Waxing Crescent"], [0.28, "First Quarter"], [0.47, "Waxing Gibbous"], [0.53, "Full Moon"], [0.72, "Waning Gibbous"], [0.78, "Last Quarter"], [0.97, "Waning Crescent"], [1.01, "New Moon"]];
  const draw = iso => {
    const t = new Date(iso + "T12:00:00Z");
    if (isNaN(t)) return;
    const p = (((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 % SYN) + SYN) % SYN / SYN; // 0 = new, 0.5 = full
    const k = Math.cos(2 * Math.PI * p), r = 88;
    const lit = `M100 ${100 - r}A${r} ${r} 0 0 1 100 ${100 + r}A${r * Math.abs(k)} ${r} 0 0 ${k > 0 ? 0 : 1} 100 ${100 - r}Z`;
    $("#moonart").innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="The moon"><circle cx="100" cy="100" r="${r}" fill="#3a2858"/><path d="${lit}" fill="#fff3c4"${p > 0.5 ? ' transform="translate(200 0) scale(-1 1)"' : ""}/></svg>`;
    $("#moonName").textContent = names.find(([max]) => p < max)[1];
    $("#moonDay").textContent = t.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
    $("#moonInfo").textContent = `About ${Math.round((1 - k) / 2 * 100)}% lit, ${Math.round(p * SYN)} days into its cycle`;
    $("#moonText").hidden = iso !== CONFIG.together;
  };
  $("#moonBtns").innerHTML = CONFIG.dates.map(d => `<button class="btn alt" data-d="${d.date}">${d.icon} ${d.title}</button>`).join("");
  $("#moonBtns").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b) { input.value = b.dataset.d; draw(b.dataset.d); }
  });
  const cyc = t => Math.floor((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / SYN + 0.5);
  $("#moonFull").textContent = `🌕 ${cyc(Date.now()) - cyc(new Date(CONFIG.together + "T12:00:00Z"))} full moons since we became a couple`;
  $("#moonText").textContent = CONFIG.moonText;
  input.value = CONFIG.together;
  input.addEventListener("change", () => draw(input.value));
  draw(CONFIG.together);
}

function initReport() {
  $("#student").textContent = CONFIG.realName;
  $("#rows").innerHTML = CONFIG.report.map(r => `<div class="rc-row"><b>${r.subject}</b><span class="grade">${r.grade}</span><em>${r.note}</em></div>`).join("");
  $("#open").addEventListener("click", e => {
    e.currentTarget.hidden = true;
    const rows = [...document.querySelectorAll(".rc-row")];
    rows.forEach((r, i) => setTimeout(() => r.classList.add("show"), i * 600));
    setTimeout(() => {
      $("#remark").textContent = "Teacher’s remark: " + CONFIG.reportRemark;
      $("#stamp").classList.add("show");
      $("#after").hidden = false;
      confetti();
    }, rows.length * 600 + 300);
  });
}

function initWord() {
  const word = CONFIG.word.toUpperCase();
  let tried = new Set(), miss = 0, over = "";
  const msg = t => { $("#msg").textContent = t; };
  $("#hint").textContent = CONFIG.wordHint;
  $("#keys").innerHTML = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map(c => `<button>${c}</button>`).join("");
  const draw = () => {
    $("#slots").innerHTML = word.split(" ").map(w => `<span class="w">${[...w].map(c => `<b>${tried.has(c) ? c : ""}</b>`).join("")}</span>`).join("");
    $("#lives").textContent = "💗".repeat(CONFIG.lives - miss) + "🖤".repeat(miss);
    document.querySelectorAll("#keys button").forEach(k => {
      const c = k.textContent;
      k.disabled = !!over || tried.has(c);
      k.className = tried.has(c) ? (word.includes(c) ? "hit" : "miss") : "";
    });
  };
  const guess = c => {
    if (over || tried.has(c)) return;
    tried.add(c);
    if (!word.includes(c)) miss++;
    if ([...word].every(ch => ch === " " || tried.has(ch))) {
      over = "win"; msg(CONFIG.wordWin); $("#after").hidden = false; confetti();
    } else if (miss >= CONFIG.lives) {
      over = "lose"; msg("Oh no, out of hearts! Try again 💕");
    }
    draw();
  };
  $("#keys").addEventListener("click", e => { if (e.target.tagName === "BUTTON") guess(e.target.textContent); });
  addEventListener("keydown", e => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey) guess(e.key.toUpperCase()); });
  $("#again").addEventListener("click", () => { tried = new Set(); miss = 0; over = ""; msg(""); draw(); });
  draw();
}

function loader() {
  const l = document.createElement("div");
  l.id = "loader";
  l.innerHTML = `<div class="spin">🫓</div><p>${pick(CONFIG.loading)}</p>`;
  document.body.appendChild(l);
  let gone = false;
  const done = () => {
    if (gone) return;
    gone = true;
    setTimeout(() => { l.classList.add("gone"); setTimeout(() => l.remove(), 600); }, 700);
  };
  if (document.readyState === "complete") done(); else addEventListener("load", done);
  setTimeout(done, 4000);
}

function mascot() {
  const wrap = document.createElement("div");
  wrap.className = "bat";
  wrap.innerHTML = `<p class="say" hidden></p><button aria-label="Tap the bat">🦇</button>`;
  document.body.appendChild(wrap);
  const bubble = wrap.querySelector(".say");
  let timer;
  const say = t => { bubble.textContent = t; bubble.hidden = false; clearTimeout(timer); timer = setTimeout(() => { bubble.hidden = true; }, 4200); };
  wrap.querySelector("button").addEventListener("click", () => say(pick(CONFIG.batTaps)));
  setTimeout(() => say(CONFIG.bat[page] || pick(CONFIG.batTaps)), 1800);
}

function kokoEgg() {
  let buf = "";
  addEventListener("keydown", e => {
    if (e.key.length !== 1) return;
    buf = (buf + e.key.toLowerCase()).slice(-4);
    if (buf !== "koko") return;
    for (let i = 0; i < 14; i++) setTimeout(() => {
      const b = document.createElement("span");
      b.className = "flybat";
      b.textContent = "🦇";
      b.style.top = 5 + Math.random() * 80 + "vh";
      b.style.animationDuration = 3 + Math.random() * 3 + "s";
      document.body.appendChild(b);
      setTimeout(() => b.remove(), 6500);
    }, i * 150);
  });
}

function awayTitle() {
  const t = document.title;
  document.addEventListener("visibilitychange", () => { document.title = document.hidden ? CONFIG.awayTitle : t; });
}

function addNext() {
  if (!NEXT[page]) return;
  const row = document.createElement("div");
  row.className = "row";
  row.innerHTML = `<a class="btn" href="${NEXT[page]}">Next surprise</a>`;
  $("main").appendChild(row);
}

function initDates() {
  const now = Date.now();
  const at = iso => new Date(iso + "T12:00:00Z");
  const fmt = iso => at(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const span = n => {
    const y = Math.floor(n / 365), m = Math.floor(n % 365 / 30);
    if (y) return `${y} year${y > 1 ? "s" : ""}${m ? `, ${m} month${m > 1 ? "s" : ""}` : ""}`;
    return m ? `${m} month${m > 1 ? "s" : ""}` : `${n} day${n === 1 ? "" : "s"}`;
  };
  const untilNext = iso => {
    const t = at(iso);
    const d = new Date(Date.UTC(new Date().getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), 12));
    if (d < now - 432e5) d.setUTCFullYear(d.getUTCFullYear() + 1);
    return Math.round((d - now) / 864e5);
  };
  $("#dates").innerHTML = [...CONFIG.dates].sort((a, b) => a.date.localeCompare(b.date)).map(d => {
    const n = Math.round((at(d.date) - now) / 864e5);
    const line = n > 0 ? `in ${span(n)}` : n === 0 ? "today!" : `${span(-n)} ago`;
    const nx = d.yearly ? `<br>Next one: ${untilNext(d.date) === 0 ? "today! 🎉" : `in ${untilNext(d.date)} days`}` : "";
    const edit = d.todo ? ' <span class="todo">✏️ edit me</span>' : "";
    return `<article class="dt"><div class="ico">${d.icon}</div><div><span class="pill">${fmt(d.date)}</span><h2>${d.title}</h2><p>${d.note}</p><small>${line}${nx}${edit}</small></div></article>`;
  }).join("");
}

function initStats() {
  const SYN = 29.530588853, REF = Date.UTC(2000, 0, 6, 18, 14);
  const start = new Date(CONFIG.together + "T00:00:00");
  const cycles = t => Math.floor((t - REF) / 864e5 / SYN + 0.5);
  $("#since").textContent = "Since " + start.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const draw = () => {
    const now = new Date(), ms = now - start;
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth() - (now.getDate() < start.getDate() ? 1 : 0);
    let next = new Date(now.getFullYear(), now.getMonth(), start.getDate());
    if (next < today) next = new Date(now.getFullYear(), now.getMonth() + 1, start.getDate());
    const left = Math.round((next - today) / 864e5);
    const n = x => Math.floor(x).toLocaleString();
    const rows = [
      [n(ms / 864e5), "days together"],
      [n(ms / 6048e5), "weeks"],
      [n(ms / 36e5), "hours"],
      [n(ms / 6e4), "minutes"],
      [n(ms / 1e3), "seconds"],
      [n(ms / 6e4 * 80), "heartbeats each, roughly"],
      [cycles(now.getTime()) - cycles(start.getTime()), "full moons"],
      [months, "monthly anniversaries"],
      [left === 0 ? "Today!" : left + " days", "to our next monthly anniversary"]
    ];
    $("#stats").innerHTML = rows.map(([v, l]) => `<div class="stat"><b>${v}</b><span>${l}</span></div>`).join("");
  };
  draw();
  setInterval(draw, 1000);
}

function initBucket() {
  let st = { done: [], extra: [] };
  try { st = JSON.parse(localStorage.getItem("bucket")) || st; } catch {}
  const save = () => { try { localStorage.setItem("bucket", JSON.stringify(st)); } catch {} };
  const all = () => [...CONFIG.bucket, ...st.extra];
  const draw = () => {
    $("#list").innerHTML = all().map((t, i) => `<label class="item"><input type="checkbox" data-i="${i}"${st.done.includes(i) ? " checked" : ""}><span>${t}</span></label>`).join("");
    $("#prog").textContent = `${st.done.filter(i => i < all().length).length} / ${all().length} done 💕`;
  };
  $("#list").addEventListener("change", e => {
    const i = +e.target.dataset.i;
    st.done = e.target.checked ? [...new Set([...st.done, i])] : st.done.filter(x => x !== i);
    save(); draw();
    if (e.target.checked) confetti();
  });
  $("#add").addEventListener("click", () => {
    const v = $("#newItem").value.trim();
    if (!v) return;
    st.extra.push(v.replace(/</g, "&lt;"));
    $("#newItem").value = "";
    save(); draw();
  });
  draw();
}

function initHeart() {
  const h = $("#bigheart"), out = $("#bpm");
  let timer;
  const set = v => { h.style.setProperty("--beat", 60 / v + "s"); out.textContent = Math.round(v); };
  const ramp = to => {
    clearInterval(timer);
    timer = setInterval(() => {
      const cur = +out.textContent;
      if (cur === to) { clearInterval(timer); return; }
      set(cur + Math.sign(to - cur) * Math.min(3, Math.abs(to - cur)));
    }, 60);
  };
  set(70);
  $("#walk").addEventListener("click", () => { ramp(CONFIG.bpm); if (navigator.vibrate) navigator.vibrate([80, 60, 80]); });
  $("#leave").addEventListener("click", () => ramp(70));
}

function initHome() {
  $("#name").textContent = CONFIG.name;
  const b = new Date(CONFIG.birthday + "T00:00:00");
  const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10 > 3 ? 0 : n % 10]);
  const tick = () => {
    const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    let next = new Date(now.getFullYear(), b.getMonth(), b.getDate());
    if (next < today) next = new Date(now.getFullYear() + 1, b.getMonth(), b.getDate());
    $("#age").textContent = ord(next.getFullYear() - b.getFullYear());
    if (next.getTime() === today.getTime()) { $("#count").textContent = "🎉 It’s today! 🎉"; return; }
    const s = Math.floor((next - now) / 1000);
    $("#count").textContent = `${Math.floor(s / 86400)}d ${Math.floor(s % 86400 / 3600)}h ${Math.floor(s % 3600 / 60)}m ${s % 60}s to go`;
  };
  tick();
  setInterval(tick, 1000);
}

// Pointer events (not HTML5 drag and drop) so this works on phones too.
function initGame() {
  const aloo = $("#aloo"), target = $("#parata");
  setPic(aloo, "images/aloo.jpg", "🥔");
  setPic(target, "images/parata.jpg", "🫓");
  let sx, sy, held = false;
  const over = () => {
    const a = aloo.getBoundingClientRect(), t = target.getBoundingClientRect();
    const x = a.left + a.width / 2, y = a.top + a.height / 2;
    return x > t.left && x < t.right && y > t.top && y < t.bottom;
  };
  const snapBack = () => {
    aloo.classList.remove("lift");
    target.classList.remove("glow");
    aloo.style.transition = "transform .3s";
    aloo.style.transform = "";
  };
  aloo.addEventListener("pointerdown", e => {
    held = true; sx = e.clientX; sy = e.clientY;
    aloo.setPointerCapture(e.pointerId);
    aloo.classList.add("lift");
    aloo.style.transition = "none";
  });
  aloo.addEventListener("pointermove", e => {
    if (!held) return;
    aloo.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) rotate(8deg)`;
    target.classList.toggle("glow", over());
  });
  aloo.addEventListener("pointerup", () => {
    if (!held) return;
    held = false;
    if (over()) { aloo.hidden = true; reveal(); } else snapBack();
  });
  aloo.addEventListener("pointercancel", () => { held = false; snapBack(); });
}

function reveal() {
  const t = $("#parata");
  t.classList.remove("glow");
  t.classList.add("flip");
  setTimeout(() => { t.classList.add("done"); setPic(t, CONFIG.revealPhoto, "💑"); }, 350);
  $("#hint").textContent = CONFIG.matchText;
  $("#after").hidden = false;
  confetti();
}

function initGallery() {
  $("#wall").innerHTML = CONFIG.photos.map((p, i) =>
    `<figure class="pol" style="--r:${(i % 2 ? 1 : -1) * (1 + i % 3)}deg"><div class="pic"></div><p>${p.cap}</p></figure>`).join("");
  document.querySelectorAll(".pic").forEach((b, i) => setPic(b, CONFIG.photos[i].src, "📷"));
}

function initLetter() {
  const box = $("#letter");
  let i = 0;
  const t = setInterval(() => {
    box.textContent = CONFIG.letter.slice(0, ++i);
    if (i >= CONFIG.letter.length) clearInterval(t);
  }, 12);
  box.addEventListener("click", () => { clearInterval(t); box.textContent = CONFIG.letter; });
  $("#print").addEventListener("click", () => { clearInterval(t); box.textContent = CONFIG.letter; print(); });
  let n = 0;
  $("#reason").addEventListener("click", () => {
    $("#reasonText").textContent = CONFIG.reasons[n++ % CONFIG.reasons.length];
  });
}

function initCake() {
  $("#blow").addEventListener("click", () => {
    $(".flame").classList.add("out");
    $("#wish").textContent = CONFIG.wish;
    $("#blow").hidden = true;
    confetti();
  });
}

loader();
if (page === "gate" || page === "lost" || ok) {
  if (page !== "gate" && page !== "lost") { buildNav(); mascot(); addNext(); }
  hearts();
  if (page !== "light") cursorTrail();
  kokoEgg();
  awayTitle();
  ({ gate: initGate, light: initLight, moon: initMoon, report: initReport, word: initWord, dates: initDates, stats: initStats, bucket: initBucket, heart: initHeart, home: initHome, game: initGame, us: initGallery, letter: initLetter, cake: initCake })[page]?.();
}
