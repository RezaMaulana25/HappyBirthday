/* ==========================================================
   main.js — logika & animasi website
   (Isi/teks/foto diatur di js/config.js, bukan di sini)
   ========================================================== */
(() => {
  "use strict";

  const CFG = window.SURPRISE_CONFIG;
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fill = (t) => String(t || "").replaceAll("{nama}", CFG.recipientName);
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  /* Gambar pengganti jika file foto tidak ditemukan */
  const FALLBACK_IMG = "data:image/svg+xml;utf8," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#ffe6ec"/><path fill="#ec6f8e" d="M200 290c-60-45-95-78-95-120 0-30 22-50 48-50 20 0 38 11 47 29 9-18 27-29 47-29 26 0 48 20 48 50 0 42-35 75-95 120z"/><text x="200" y="340" font-family="sans-serif" font-size="20" text-anchor="middle" fill="#a07080">foto tidak ditemukan</text></svg>`
  );
  const makeImg = (src, alt = "") => {
    const img = new Image();
    img.alt = alt; img.decoding = "async"; img.loading = "lazy";
    img.onerror = () => { img.onerror = null; img.src = FALLBACK_IMG; };
    img.src = src;
    return img;
  };
  const clickable = (el, fn) => {
    el.tabIndex = 0; el.setAttribute("role", "button");
    el.addEventListener("click", fn);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
  };

  const toastEl = $("#toast");
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3800);
  }

  /* ======================================================
     TEKS DINAMIS DARI CONFIG
     ====================================================== */
  $("#welcomeDate").textContent = CFG.birthdayDate || "";
  $("#heroName").textContent = CFG.recipientName;
  document.title = `Happy Birthday, ${CFG.recipientName} 💖`;
  $("#letterTitle").textContent = fill(CFG.letter.title);
  $("#letterSignLead").textContent = CFG.letter.signature;
  $("#letterSignName").textContent = CFG.senderName;
  $("#closingMsg").textContent = fill(CFG.closing.message);
  $("#musicTitle").textContent = CFG.music.title || "Musik";

  /* ======================================================
     EFEK MELAYANG: hati & sparkle
     ====================================================== */
  const fx = $("#fx-layer");
  const NS = "http://www.w3.org/2000/svg";
  function spawnIcon(kind) {
    if (document.hidden || reduceMotion) return;
    const svg = document.createElementNS(NS, "svg");
    const use = document.createElementNS(NS, "use");
    use.setAttribute("href", kind === "heart" ? "#i-heart" : "#i-sparkle");
    svg.appendChild(use);
    const size = kind === "heart" ? 10 + Math.random() * 22 : 8 + Math.random() * 14;
    svg.setAttribute("width", size); svg.setAttribute("height", size);
    svg.classList.add(kind === "heart" ? "float-heart" : "twinkle");
    svg.style.left = Math.random() * 100 + "vw";
    if (kind === "heart") {
      const dur = 8 + Math.random() * 7;
      svg.style.animationDuration = dur + "s";
      svg.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
      svg.style.setProperty("--rot", (Math.random() * 80 - 40) + "deg");
      svg.style.setProperty("--o", (0.25 + Math.random() * 0.4).toFixed(2));
      svg.style.color = ["#ec6f8e", "#ffadc2", "#d93a5d", "#ffc2d1"][Math.floor(Math.random() * 4)];
      setTimeout(() => svg.remove(), dur * 1000 + 200);
    } else {
      svg.style.top = Math.random() * 100 + "vh";
      const dur = 2.5 + Math.random() * 2.5;
      svg.style.animationDuration = dur + "s";
      setTimeout(() => svg.remove(), dur * 1000 + 200);
    }
    fx.appendChild(svg);
  }
  setInterval(() => spawnIcon("heart"), 1100);
  setInterval(() => spawnIcon("sparkle"), 700);
  for (let i = 0; i < 6; i++) setTimeout(() => spawnIcon("heart"), i * 250);

  /* ======================================================
     CONFETTI
     ====================================================== */
  const canvas = $("#confetti");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, DPR = 1, particles = [], confettiRunning = false;
  const COLORS = ["#ec6f8e", "#ffadc2", "#d93a5d", "#fff0c9", "#f4c565", "#ffffff", "#ffcfdb"];

  function resizeCanvas() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function addParticle(x, y, burst) {
    const angle = burst ? (-Math.PI / 2) + (Math.random() - 0.5) * Math.PI * 1.1 : Math.PI / 2 + (Math.random() - 0.5) * 0.6;
    const speed = burst ? 6 + Math.random() * 11 : 1.5 + Math.random() * 3;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      g: burst ? 0.22 : 0.06, drag: burst ? 0.985 : 0.995,
      size: 6 + Math.random() * 8, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape: Math.random() < 0.22 ? "heart" : (Math.random() < 0.5 ? "rect" : "circle"),
      wobble: Math.random() * 6.28, life: 0, max: 260 + Math.random() * 120
    });
  }
  function drawHeart(s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s, -s * 0.4, -s * 0.4, -s, 0, -s * 0.35);
    ctx.bezierCurveTo(s * 0.4, -s, s, -s * 0.4, 0, s * 0.3);
    ctx.fill();
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++; p.vx *= p.drag; p.vy = p.vy * p.drag + p.g;
      p.wobble += 0.08; p.x += p.vx + Math.sin(p.wobble) * 0.6; p.y += p.vy; p.rot += p.vr;
      const alpha = Math.max(0, 1 - Math.max(0, p.life - p.max * 0.7) / (p.max * 0.3));
      if (p.y > H + 30 || alpha <= 0) { particles.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = alpha; ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      if (p.shape === "rect") ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      else if (p.shape === "circle") { ctx.beginPath(); ctx.arc(0, 0, p.size / 3, 0, 6.28); ctx.fill(); }
      else drawHeart(p.size / 1.6);
      ctx.restore();
    }
    if (particles.length) requestAnimationFrame(tick);
    else { confettiRunning = false; ctx.clearRect(0, 0, W, H); }
  }
  function startLoop() { if (!confettiRunning) { confettiRunning = true; requestAnimationFrame(tick); } }

  function confettiBurst(x = W / 2, y = H * 0.7, count = 110) {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) addParticle(x, y, true);
    startLoop();
  }
  async function confettiShow() {
    if (reduceMotion) return;
    confettiBurst(W * 0.2, H * 0.85, 90);
    confettiBurst(W * 0.8, H * 0.85, 90);
    for (let i = 0; i < 14; i++) {
      await sleep(180);
      for (let k = 0; k < 8; k++) addParticle(Math.random() * W, -20, false);
      startLoop();
    }
    for (let i = 0; i < 12; i++) setTimeout(() => spawnIcon("heart"), i * 120);
  }

  /* ======================================================
     MUSIK
     ====================================================== */
  const audio = $("#bgm");
  const musicBtn = $("#musicBtn");
  const musicState = $("#musicState");
  audio.src = CFG.music.src;
  audio.volume = CFG.music.volume ?? 0.7;

  function syncMusicUI() {
    const playing = !audio.paused;
    musicBtn.classList.toggle("is-playing", playing);
    musicBtn.setAttribute("aria-pressed", String(playing));
    musicState.textContent = playing ? "Sedang diputar" : "Jeda";
  }
  async function playMusic() {
    try { await audio.play(); }
    catch (err) { toast("Musik belum bisa diputar. Ketuk tombol musik, atau cek file di assets/music/"); }
    syncMusicUI();
  }
  audio.addEventListener("play", syncMusicUI);
  audio.addEventListener("pause", syncMusicUI);
  audio.addEventListener("error", () => toast("File musik tidak ditemukan. Taruh lagu di assets/music/ lalu cocokkan namanya di config.js"));
  musicBtn.addEventListener("click", () => { audio.paused ? playMusic() : audio.pause(); });

  /* ======================================================
     WELCOME → SITUS UTAMA
     ====================================================== */
  const welcome = $("#welcome"), curtain = $("#curtain"), site = $("#site"), openBtn = $("#openBtn");
  let opened = false;

  openBtn.addEventListener("click", async () => {
    if (opened) return; opened = true;
    openBtn.disabled = true;
    playMusic();                               // dipanggil langsung dari klik → lolos autoplay policy

    const r = openBtn.getBoundingClientRect();
    curtain.style.setProperty("--cx", (r.left + r.width / 2) + "px");
    curtain.style.setProperty("--cy", (r.top + r.height / 2) + "px");
    confettiBurst(r.left + r.width / 2, r.top + r.height / 2, 60);
    curtain.classList.add("is-open");

    await sleep(reduceMotion ? 50 : 1250);
    welcome.classList.add("is-gone");
    welcome.hidden = true;
    site.hidden = false;
    document.body.classList.remove("is-locked");
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      site.classList.add("is-visible");
      moveGlider($(".tab.is-active"));
      measureLetter();
    });

    await sleep(500);
    curtain.classList.add("is-leaving");
    await sleep(reduceMotion ? 50 : 1000);
    curtain.hidden = true;
  });

  /* ======================================================
     NAVIGASI & REVEAL
     ====================================================== */
  const navLinks = $$("#nav a");
  const sections = ["gallery", "letter", "closing"].map((id) => document.getElementById(id));

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.target === e.target.id));
    });
  }, { rootMargin: "-40% 0px -50% 0px" });
  sections.forEach((s) => navObserver.observe(s));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); } });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  /* ======================================================
     GALERI
     ====================================================== */
  const photos = CFG.photos;
  const ROT = [-4, 3, -2, 5, -5, 2, -3, 4];

  /* Polaroid */
  const polaroidWrap = $("#polaroids");
  photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.style.setProperty("--rot", ROT[i % ROT.length] + "deg");
    fig.style.setProperty("--i", i);
    fig.setAttribute("aria-label", "Perbesar foto: " + p.caption);
    const box = document.createElement("div"); box.className = "polaroid__img";
    box.appendChild(makeImg(p.src, p.caption));
    const cap = document.createElement("figcaption"); cap.className = "polaroid__cap"; cap.textContent = p.caption;
    fig.append(box, cap);
    clickable(fig, () => openLightbox(i));
    polaroidWrap.appendChild(fig);
  });

  /* Kolase */
  const collageWrap = $("#collage");
  const SPANS = ["span-b", "", "span-h", "span-w", "", "span-h", "", "span-w"];
  photos.forEach((p, i) => {
    const d = document.createElement("div");
    d.className = "collage__item " + SPANS[i % SPANS.length];
    d.style.setProperty("--i", i);
    d.setAttribute("aria-label", "Perbesar foto: " + p.caption);
    d.appendChild(makeImg(p.src, p.caption));
    clickable(d, () => openLightbox(i));
    collageWrap.appendChild(d);
  });

  /* Slideshow */
  const stage = $("#slideStage"), slideCap = $("#slideCaption"), dotsWrap = $("#slideDots");
  let slideIndex = 0, slideTimer = null, slidePaused = false;
  photos.forEach((p, i) => {
    const img = makeImg(p.src, p.caption);
    img.loading = "eager";
    stage.appendChild(img);
    const dot = document.createElement("button");
    dot.type = "button"; dot.setAttribute("aria-label", "Foto " + (i + 1));
    dot.addEventListener("click", () => { goSlide(i); restartSlideTimer(); });
    dotsWrap.appendChild(dot);
  });
  function goSlide(i) {
    slideIndex = (i + photos.length) % photos.length;
    $$("img", stage).forEach((im, k) => im.classList.toggle("is-active", k === slideIndex));
    $$("button", dotsWrap).forEach((d, k) => d.classList.toggle("is-active", k === slideIndex));
    slideCap.style.opacity = 0;
    setTimeout(() => { slideCap.textContent = photos[slideIndex].caption; slideCap.style.opacity = 1; }, 220);
  }
  function restartSlideTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      const visible = $("#view-slideshow").classList.contains("is-active") && !document.hidden;
      if (visible && !slidePaused && !lightbox.classList.contains("is-open")) goSlide(slideIndex + 1);
    }, 4500);
  }
  $(".slideshow__nav.prev").addEventListener("click", () => { goSlide(slideIndex - 1); restartSlideTimer(); });
  $(".slideshow__nav.next").addEventListener("click", () => { goSlide(slideIndex + 1); restartSlideTimer(); });
  stage.addEventListener("mouseenter", () => (slidePaused = true));
  stage.addEventListener("mouseleave", () => (slidePaused = false));
  let touchX = null, swiped = false;
  stage.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; swiped = false; slidePaused = true; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    slidePaused = false;
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) { swiped = true; goSlide(slideIndex + (dx < 0 ? 1 : -1)); restartSlideTimer(); }
    touchX = null;
  });
  stage.addEventListener("click", () => { if (!swiped) openLightbox(slideIndex); swiped = false; });
  goSlide(0); restartSlideTimer();

  /* Tab tampilan */
  const tabs = $$(".tab"), glider = $(".tabs__glider");
  function moveGlider(btn) {
    if (!btn) return;
    glider.style.width = btn.offsetWidth + "px";
    glider.style.transform = `translateX(${btn.offsetLeft}px)`;
  }
  tabs.forEach((btn) => btn.addEventListener("click", () => {
    tabs.forEach((t) => { const on = t === btn; t.classList.toggle("is-active", on); t.setAttribute("aria-selected", String(on)); });
    $$(".view").forEach((v) => v.classList.toggle("is-active", v.id === "view-" + btn.dataset.view));
    moveGlider(btn);
  }));
  window.addEventListener("resize", () => moveGlider($(".tab.is-active")));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveGlider($(".tab.is-active")));

  /* ======================================================
     LIGHTBOX
     ====================================================== */
  const lightbox = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCaption");
  let lbIndex = 0, lbTouchX = null;

  function showLb(i) {
    lbIndex = (i + photos.length) % photos.length;
    lbImg.onerror = () => { lbImg.onerror = null; lbImg.src = FALLBACK_IMG; };
    lbImg.src = photos[lbIndex].src;
    lbImg.alt = photos[lbIndex].caption;
    lbCap.textContent = photos[lbIndex].caption;
    const fig = $(".lightbox__fig");
    fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = "";
  }
  function openLightbox(i) {
    showLb(i);
    lightbox.hidden = false;
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => showLb(lbIndex - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbIndex + 1));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  lightbox.addEventListener("touchstart", (e) => { lbTouchX = e.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (e) => {
    if (lbTouchX === null) return;
    const dx = e.changedTouches[0].clientX - lbTouchX;
    if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
    lbTouchX = null;
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
  });

  /* ======================================================
     UCAPAN — typing animation
     ====================================================== */
  const letterBody = $("#letterBody"), letterSign = $(".letter__sign"), replayBtn = $("#replayLetter");
  const paragraphs = CFG.letter.paragraphs.map(fill);
  let typingToken = 0, letterStarted = false;

  /* Ukur tinggi teks penuh agar halaman tidak "melompat" saat mengetik */
  function measureLetter() {
    letterBody.style.minHeight = "";
    letterBody.innerHTML = paragraphs.map((t) => `<p>${t}</p>`).join("");
    letterBody.style.visibility = "hidden";
    const h = letterBody.offsetHeight;
    letterBody.style.minHeight = h + "px";
    letterBody.innerHTML = "";
    letterBody.style.visibility = "";
  }
  window.addEventListener("resize", () => { if (!letterStarted || letterSign.classList.contains("show")) { if (!site.hidden) measureLetter(); if (letterSign.classList.contains("show")) renderLetterInstant(); } });

  function renderLetterInstant() {
    letterBody.innerHTML = paragraphs.map((t) => `<p>${t}</p>`).join("");
  }

  async function typeLetter() {
    const token = ++typingToken;
    letterSign.classList.remove("show"); replayBtn.classList.remove("show");
    letterBody.innerHTML = "";
    if (reduceMotion) {
      renderLetterInstant(); letterSign.classList.add("show"); replayBtn.classList.add("show"); return;
    }
    for (const text of paragraphs) {
      const p = document.createElement("p");
      p.classList.add("typing");
      letterBody.appendChild(p);
      for (let i = 0; i < text.length; i++) {
        if (token !== typingToken) return;
        p.textContent += text[i];
        const ch = text[i];
        let d = 18 + Math.random() * 22;
        if (",;".includes(ch)) d += 110;
        if (".!?".includes(ch)) d += 280;
        await sleep(d);
      }
      p.classList.remove("typing");
      await sleep(450);
    }
    if (token !== typingToken) return;
    letterSign.classList.add("show");
    await sleep(700);
    replayBtn.classList.add("show");
  }
  replayBtn.addEventListener("click", typeLetter);

  new IntersectionObserver((entries, obs) => {
    entries.forEach((e) => { if (e.isIntersecting && !letterStarted) { letterStarted = true; typeLetter(); obs.disconnect(); } });
  }, { threshold: 0.35 }).observe($("#letterCard"));

  /* ======================================================
     PENUTUP
     ====================================================== */
  let closingShown = false;
  new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting && !closingShown) { closingShown = true; setTimeout(confettiShow, 500); } });
  }, { threshold: 0.45 }).observe($(".closing__inner"));

  $("#confettiBtn").addEventListener("click", (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    confettiBurst(r.left + r.width / 2, r.top, 120);
    confettiShow();
  });
  $("#backTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
})();
