/* =========================================================
   KONFIGURASI UTAMA (EDIT TEKS, FOTO, VIDEO & LAGU DI SINI)
   ========================================================= */
const CONFIG = {
  namaPacar: "Sayang",
  namaPengirim: "Ilham",
  tanggalSpesial: "6 Desember 2026",
  tanggalTargetISO: "2026-12-06", // Format YYYY-MM-DD untuk hitung mundur otomatis

  introSubtitle: "Ada sedikit sesuatu yang aku susun pelan pelan khusus buat kamu.",
  heroKicker: "Buat yang paling aku sayang,",
  taglineHero: "Makasih yaa sayanggg masih terus bareng-bareng sampai hari ini.",

  // Opsional: foto utama di kanan atas (misal: "assets/cover.jpg"). Kosongkan "" jika belum ada.
  fotoCover: "",
  captionCover: "terus bareng-bareng ya.",
  quoteCover: "Satu hari khusus buat ngerayain orang yang tiap hari nya diabisin bareng akuu.",

  // 1. Kilas Balik Kecil (6 Box menyilang: baris atas 1 foto + 2 video, baris bawah 2 foto + 1 video)
  kenangan: [
    {
      frame: "CLIP 01",
      tanggal: "",
      caption: "",
      videoUrl: "assets/klip-1.mp4"
    },
    {
      frame: "FOTO 01",
      tanggal: "",
      caption: "",
      fotoUrl: "assets/foto-1.jpg",
      fotoPos: "center 24%"
    },
    {
      frame: "CLIP 02",
      tanggal: "",
      caption: "",
      videoUrl: "assets/klip-2.mp4"
    },
    {
      frame: "FOTO 02",
      tanggal: "",
      caption: "",
      fotoUrl: "assets/foto-2.jpg",
      fotoPos: "center 40%"
    },
    {
      frame: "CLIP 03",
      tanggal: "",
      caption: "",
      videoUrl: "assets/klip-3.mp4"
    },
    {
      frame: "FOTO 03",
      tanggal: "",
      caption: "",
      fotoUrl: "assets/foto-3.jpg",
      fotoPos: "center 52%"
    }
  ],

  // 2. Video Spesial
  videoSpesial: {
    judulSection: "Sebenernya banyak video lain, tapi aku cari mukaa kamu lucuu lucuu ajaa liatnyaa ehehe",
    tanggal: "02.12.2026",
    videoType: "mp4", // "mp4" atau "embed"
    videoUrl: "WhatsApp Video 2026-12-02 at 11.13.02.mp4",
    caption: "Terima kasih buat cerita di dalamnya yaa sayangg akuu."
  },

  // 3. Surat Utama (Setiap item array = 1 paragraf)
  suratCinta: {
    sapaan: "Hallo sayang aku,",
    paragraf: [
      "Selamat ulang tahun ya sayangg, nyangka gasii bakall sejauh ini AHAHAHA, Makasih banyak yaa udah selalu bareng bareng walaupun kamu sering kesell ke aku, makasih juga kamu masih terus bertahan sama aku. dipikir pikir kita ini udah lama jugaa lohh, setiap hari bareng, hampir semua hall pun kita selalu bareng.",
      "aku berharap semoga di umur kamu yang baru ini, kamu semakin dewasa, semakin ngertii, jadi lebih baik, di kelilingi orang orang baik, kepala 2 loh ini hehehe. pokoknya harapan aku cuman mau kamu jadi yang terbaik buat diri kamu, buat aku, dan buat keluarga kamu, Amin.",
      "capee yaa sebenernya ngejalanin 20 tahun ini... tapi kamu keren bangett, kamu masih bertahan. aku tau cape nya kamu, aku juga tau gimana kamu bertahan, gimana kamu berkorban buat keluarga dan itu beneran keren bangett sayangg, bahkan aku pun belum tentu bisa se kuatt dan se ikhlas kamuu.",
      "tadi nya niat aku mau buatin tulis tangan surat ini, tapii biar bedaa dehh masa copas kek kamu kemaren",
      "sekali lagi aku ucapin selamat ulang tahun yaa sayangg, doa terbaik selalu buat kamuu.",
      "sebenernya nyangka gaa nyangka jugaa yaa kita sejauh ini, kayaknyaa niat awalnya gaa begini ini dehh... bareng bareng teruss yaa, Love You Sayangg Akuu🤍🤍🤍"
      ],
    penutup: "Ilham"
  },

  // 4. Pesan Setelah Lilin Ditiup
  pesanTiupLilin: "Semoga semua harapanmu di umur yang baru ini terwujud satu per satu ya sayangg. Aamiin!",

  // 5. Tiket Agenda / Kado Hari Ini
  voucherKado: [
    {
      kode: "Jam 12.30",
      kategori: "FOTOBOOTH",
      judul: "Foto di momenku",
      deskripsi: "Seperti biasa di awali dengan fotoo."
    },
     {
      kode: "Jam 2",
      kategori: "MAKAN & NGOPS",
      judul: "FLORDELI",
      deskripsi: "Ini tempat yang kamu pengen kesana tapi gajadi jadii...."
    },
    {
      kode: "Jam 5",
      kategori: "BIOSKOP",
      judul: "Nonton 3726 MDPL",
      deskripsi: "Kayaknya pas aja momennya kalau kita nonton hari ini."
    },
  ],

  // 6. Musik Latar: Monokrom — Tulus (file lokal di folder assets/)
  musikUrl: "assets/monokrom.mp3",
  spotifyTrackId: "2dIBMHByUGcNPzmYBJ6OAj"
};

/* =========================================================
   INISIALISASI & RENDER HALAMAN
   ========================================================= */
let customAudio = null;
let isMusicPlaying = false;

document.addEventListener("DOMContentLoaded", () => {
  renderKonten();
  setupCountdownBadge();
  setupAmplopPembuka();
  setupVideoPlaybackSync();
  setupKueUlangTahun();
  setupTiketKlaim();
  setupMusicBox();
  setupLightbox();
  setupScrollReveal();
});

function renderKonten() {
  // Intro & Header
  setText("intro-recipient", CONFIG.namaPacar);
  setText("intro-subtitle", CONFIG.introSubtitle);
  setText("intro-sender", CONFIG.namaPengirim.toUpperCase());

  setText("hero-date", CONFIG.tanggalSpesial.toUpperCase());
  setText("hero-kicker", CONFIG.heroKicker);
  setText("hero-name", CONFIG.namaPacar);
  setText("hero-tagline", CONFIG.taglineHero);
  setText("cover-caption-text", CONFIG.captionCover);
  setText("letter-date-label", CONFIG.tanggalSpesial);
  setText("footer-text", `Dibuat khusus buat tanggal ${CONFIG.tanggalSpesial} — dari ${CONFIG.namaPengirim}.`);

  // Cover Polaroid Slot (tetap tampilkan tulisan di dalam frame meski ada foto)
  const coverSlot = document.getElementById("cover-media-slot");
  const hasCoverPhoto = Boolean(CONFIG.fotoCover);
  const coverPhotoHtml = hasCoverPhoto
    ? `<img class="cover-bg-photo" src="${escapeAttr(CONFIG.fotoCover)}" alt="Foto berdua" data-caption="${escapeAttr(CONFIG.captionCover)}" />`
    : "";

  coverSlot.innerHTML = `
    <div class="cover-art-card ${hasCoverPhoto ? "has-photo" : ""}">
      ${coverPhotoHtml}
      <div class="cover-art-top">
        <span>ISSUE NO. 01</span>
        <span>DEC 2026</span>
      </div>
      <div class="cover-art-center">
        <svg viewBox="0 0 80 80" fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="34" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 4"/>
          <path d="M40 56 C40 56 22 44.5 22 32.5 C22 26.5 26.8 22 32.5 22 C36 22 38.6 23.8 40 26.3 C41.4 23.8 44 22 47.5 22 C53.2 22 58 26.5 58 32.5 C58 44.5 40 56 40 56 Z" stroke="currentColor" stroke-width="1.8" fill="rgba(166, 52, 88, 0.16)"/>
        </svg>
        <p class="cover-art-quote">“${escapeHtml(CONFIG.quoteCover)}”</p>
      </div>
      <div class="cover-art-top">
        <span>FOR: ${escapeHtml(CONFIG.namaPacar.toUpperCase())}</span>
        <span>BY: ${escapeHtml(CONFIG.namaPengirim.toUpperCase())}</span>
      </div>
    </div>
  `;

  // Render Film Contact Sheet (Kenangan: foto & klip video menyilang)
  const timelineEl = document.getElementById("timeline-container");
  CONFIG.kenangan.forEach(item => {
    const frame = document.createElement("figure");
    frame.className = "film-frame";

    let mediaHtml = "";
    if (item.videoUrl) {
      mediaHtml = `
        <video class="frame-video" autoplay muted loop playsinline preload="auto">
          <source src="${escapeAttr(item.videoUrl)}" type="video/mp4" />
          Browser kamu belum mendukung pemutaran video.
        </video>
      `;
    } else if (item.fotoUrl) {
      const posStyle = item.fotoPos ? ` style="object-position: ${escapeAttr(item.fotoPos)};"` : "";
      mediaHtml = `<img src="${escapeAttr(item.fotoUrl)}" alt="${escapeAttr(item.caption)}" data-caption="${escapeAttr(item.caption)}"${posStyle} />`;
    } else {
      mediaHtml = `
        <div class="frame-journal-placeholder">
          <svg class="frame-journal-icon" viewBox="0 0 36 36" fill="none" aria-hidden="true">
            <rect x="4" y="9" width="28" height="20" rx="3" stroke="currentColor" stroke-width="1.6"/>
            <circle cx="18" cy="19" r="5.5" stroke="currentColor" stroke-width="1.6"/>
            <path d="M12 9L14 6H22L24 9" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
          </svg>
          <span class="frame-journal-title">${escapeHtml(item.judulSlot || item.tanggal)}</span>
        </div>
      `;
    }

    frame.innerHTML = `
      <div class="frame-meta">
        <span>${escapeHtml(item.frame || "FILM")}</span>
        <span>${escapeHtml(item.tanggal)}</span>
      </div>
      <div class="frame-media">${mediaHtml}</div>
      <figcaption class="frame-caption">${escapeHtml(item.caption)}</figcaption>
    `;
    timelineEl.appendChild(frame);
  });

  // Render Video Spesial
  setText("video-section-title", CONFIG.videoSpesial.judulSection);
  setText("video-date-stamp", CONFIG.videoSpesial.tanggal || "SPECIAL REEL");
  setText("video-caption", CONFIG.videoSpesial.caption);

  const videoWrapper = document.getElementById("video-wrapper");
  if (CONFIG.videoSpesial.videoUrl) {
    if (CONFIG.videoSpesial.videoType === "embed") {
      videoWrapper.innerHTML = `<iframe src="${escapeAttr(CONFIG.videoSpesial.videoUrl)}" allowfullscreen allow="autoplay; encrypted-media"></iframe>`;
    } else {
      videoWrapper.innerHTML = `
        <video id="special-video" controls playsinline preload="metadata">
          <source src="${escapeAttr(CONFIG.videoSpesial.videoUrl)}" type="video/mp4" />
          Browser kamu belum mendukung pemutaran video.
        </video>
      `;
    }
  } else {
    videoWrapper.innerHTML = `<p style="padding: 40px; color: #aaa;">Video belum ditambahkan.</p>`;
  }

  // Render Surat
  setText("letter-greeting", CONFIG.suratCinta.sapaan);
  setText("letter-sign", CONFIG.suratCinta.penutup);
  const letterBodyEl = document.getElementById("letter-body");
  CONFIG.suratCinta.paragraf.forEach(teks => {
    const p = document.createElement("p");
    p.textContent = teks;
    letterBodyEl.appendChild(p);
  });

  // Render Tiket Kado
  const voucherEl = document.getElementById("vouchers-container");
  CONFIG.voucherKado.forEach(item => {
    const ticket = document.createElement("div");
    ticket.className = "ticket-card";
    ticket.innerHTML = `
      <div class="ticket-main">
        <div class="ticket-meta">
          <span class="mono-tag">${escapeHtml(item.kategori)}</span>
          <span class="ticket-serial">${escapeHtml(item.kode)}</span>
        </div>
        <h3 class="ticket-title">${escapeHtml(item.judul)}</h3>
        <p class="ticket-desc">${escapeHtml(item.deskripsi)}</p>
      </div>
      <div class="ticket-stub">
        <span class="ticket-admit">ADMIT TWO</span>
        <button type="button" class="ticket-claim-btn">Klaim Tiket</button>
      </div>
    `;
    voucherEl.appendChild(ticket);
  });
}

function setupCountdownBadge() {
  const badge = document.getElementById("countdown-badge");
  if (!badge || !CONFIG.tanggalTargetISO) return;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [year, month, day] = CONFIG.tanggalTargetISO.split("-").map(Number);
  const target = new Date(year, month - 1, day);
  const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    badge.textContent = "HARI INI HARIMU";
  } else if (diffDays > 0) {
    badge.textContent = `H-${diffDays} MENUJU HARI H`;
  } else {
    badge.textContent = "SPECIAL ARCHIVE";
  }
}

/* =========================================================
   1. AMPLOP PEMBUKA
   ========================================================= */
function setupAmplopPembuka() {
  const openBtn = document.getElementById("open-envelope-btn");
  const introScreen = document.getElementById("intro-screen");
  const mainContent = document.getElementById("main-content");
  const musicWidget = document.getElementById("music-widget");

  const openEnvelope = () => {
    if (introScreen.classList.contains("opening")) return;
    introScreen.classList.add("opening");

    // Mulai lagu Monokrom langsung saat amplop diklik (dalam user gesture)
    if (CONFIG.musikUrl && !isMusicPlaying) {
      startMusic();
    }

    setTimeout(() => {
      introScreen.classList.add("hidden");
      mainContent.classList.remove("hidden");
      musicWidget.classList.remove("hidden");
      mountSpotifyPlayerIfNeeded();
      document.querySelectorAll(".frame-video").forEach(v => {
        v.muted = true;
        v.play().catch(() => {});
      });
      launchConfetti();
      window.scrollTo({ top: 0, behavior: "auto" });
      // Trigger reveal check for above-the-fold hero immediately
      document.querySelectorAll(".reveal").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95) {
          el.classList.add("visible");
        }
      });
    }, 450);
  };

  openBtn.addEventListener("click", openEnvelope);
  openBtn.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openEnvelope();
    }
  });
}

/* =========================================================
   2. VIDEO SYNC (JEDA MUSIK SAAT VIDEO UTAMA DIPUTAR)
   ========================================================= */
function setupVideoPlaybackSync() {
  const videoEl = document.getElementById("special-video");
  if (!videoEl) return;
  videoEl.addEventListener("play", () => {
    if (isMusicPlaying) stopMusic();
  });
}

/* =========================================================
   4. KUE ULANG TAHUN, HARAPAN & TIUP LILIN
   ========================================================= */
function setupKueUlangTahun() {
  const room = document.getElementById("candlelight-room");
  const candleBtn = document.getElementById("candle-btn");
  const blowBtn = document.getElementById("blow-btn");
  const relightBtn = document.getElementById("relight-btn");
  const flame = document.getElementById("svg-flame");
  const smoke = document.getElementById("svg-smoke");
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const wishResult = document.getElementById("wish-result");
  const wishSavedNote = document.getElementById("wish-saved-note");
  const wishMsg = document.getElementById("wish-message");
  const instruction = document.getElementById("candle-instruction");

  let blown = false;

  const blowCandle = () => {
    if (blown) return;
    blown = true;

    room.classList.add("blown-out");
    flame.classList.add("hidden");
    smoke.classList.remove("hidden");
    wishForm.classList.add("hidden");

    const customWish = wishInput.value.trim();
    if (customWish) {
      wishSavedNote.textContent = `Harapanmu tersimpan: “${customWish}”`;
      wishSavedNote.classList.remove("hidden");
    } else {
      wishSavedNote.classList.add("hidden");
    }

    instruction.textContent = "Lilin sudah ditiup — semoga semesta mengaminkan.";
    wishMsg.textContent = CONFIG.pesanTiupLilin;
    wishResult.classList.remove("hidden");
    launchConfetti();
  };

  const relightCandle = () => {
    blown = false;
    room.classList.remove("blown-out");
    flame.classList.remove("hidden");
    smoke.classList.add("hidden");
    wishResult.classList.add("hidden");
    wishForm.classList.remove("hidden");
    instruction.textContent = "Tulis doa atau harapan tahun ini (cuma kamu yang baca), lalu pencet lilinnya.";
  };

  candleBtn.addEventListener("click", blowCandle);
  blowBtn.addEventListener("click", blowCandle);
  relightBtn.addEventListener("click", relightCandle);
  wishInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      e.preventDefault();
      blowCandle();
    }
  });
}

/* =========================================================
   5. KLAIM TIKET KADO
   ========================================================= */
function setupTiketKlaim() {
  const tickets = document.querySelectorAll(".ticket-card");
  const claimAllBtn = document.getElementById("claim-all-btn");

  const claimTicket = ticket => {
    if (ticket.classList.contains("claimed")) return false;
    ticket.classList.add("claimed");
    const btn = ticket.querySelector(".ticket-claim-btn");
    btn.textContent = "DIKLAIM ✓";
    return true;
  };

  tickets.forEach(ticket => {
    const btn = ticket.querySelector(".ticket-claim-btn");
    btn.addEventListener("click", () => {
      if (claimTicket(ticket)) {
        launchConfetti();
      }
    });
  });

  if (claimAllBtn) {
    claimAllBtn.addEventListener("click", () => {
      let claimedAny = false;
      tickets.forEach(ticket => {
        if (claimTicket(ticket)) claimedAny = true;
      });
      if (claimedAny) {
        claimAllBtn.textContent = "Semua sudah diklaim ✓";
        launchConfetti();
      }
    });
  }
}

/* =========================================================
   5. KOTAK MUSIK (MONOKROM — TULUS: MP3 LOKAL ATAU SPOTIFY)
   ========================================================= */
function mountSpotifyPlayerIfNeeded() {
  if (CONFIG.musikUrl || !CONFIG.spotifyTrackId) return;
  const slot = document.getElementById("spotify-embed-slot");
  if (!slot || slot.dataset.mounted === "true") return;

  slot.dataset.mounted = "true";
  const trackId = encodeURIComponent(CONFIG.spotifyTrackId);
  slot.innerHTML = `
    <iframe
      src="https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0"
      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"
      title="Monokrom - Tulus"
    ></iframe>
  `;
}

function setupMusicBox() {
  const btn = document.getElementById("music-toggle");
  const drawer = document.getElementById("spotify-drawer");
  const label = document.getElementById("music-label");

  if (!CONFIG.musikUrl) {
    label.textContent = "Putar Monokrom — Tulus";
  }

  btn.addEventListener("click", () => {
    if (CONFIG.musikUrl) {
      if (isMusicPlaying) {
        stopMusic();
      } else {
        startMusic();
      }
      return;
    }

    mountSpotifyPlayerIfNeeded();
    const isHidden = drawer.classList.toggle("hidden");
    btn.classList.toggle("playing", !isHidden);
    label.textContent = isHidden ? "Putar Monokrom — Tulus" : "Tutup Player";
  });
}

function startMusic() {
  const btn = document.getElementById("music-toggle");
  const label = document.getElementById("music-label");
  if (!CONFIG.musikUrl) return;

  if (!customAudio) {
    customAudio = new Audio(CONFIG.musikUrl);
    customAudio.loop = true;
  }
  isMusicPlaying = true;
  btn.classList.add("playing");
  label.textContent = "Jeda Monokrom";

  customAudio.play().catch(() => {
    isMusicPlaying = false;
    btn.classList.remove("playing");
    label.textContent = "Putar Monokrom — Tulus";
  });
}

function stopMusic() {
  const btn = document.getElementById("music-toggle");
  const label = document.getElementById("music-label");
  isMusicPlaying = false;

  if (customAudio) {
    customAudio.pause();
  }
  btn.classList.remove("playing");
  if (CONFIG.musikUrl) {
    label.textContent = "Putar Monokrom — Tulus";
  }
}

/* =========================================================
   7. LIGHTBOX PRATINJAU FOTO
   ========================================================= */
function setupLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCap = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  document.querySelectorAll(".frame-media img, .cover-media-slot img").forEach(img => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxCap.textContent = img.dataset.caption || "";
      lightbox.classList.remove("hidden");
    });
  });

  const closeLightbox = () => lightbox.classList.add("hidden");
  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", e => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });
}

/* =========================================================
   8. CONFETTI & SCROLL REVEAL
   ========================================================= */
function launchConfetti() {
  const canvas = document.getElementById("confetti-canvas");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const width = window.innerWidth;
  const height = window.innerHeight;

  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const colors = ["#A63458", "#E06D53", "#F0B35E", "#FAD4D8", "#7B1E3D"];
  const pieces = Array.from({ length: 65 }, () => ({
    x: Math.random() * width,
    y: Math.random() * -height * 0.6,
    w: Math.random() * 8 + 5,
    h: Math.random() * 4 + 3,
    vy: Math.random() * 2.8 + 2.2,
    vx: Math.random() * 1.6 - 0.8,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.14,
    color: colors[Math.floor(Math.random() * colors.length)]
  }));

  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, width, height);
    pieces.forEach(p => {
      p.y += p.vy;
      p.x += p.vx + Math.sin(frame * 0.04) * 0.45;
      p.rot += p.vRot;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    frame++;
    if (frame < 165) {
      requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, width, height);
    }
  }
  draw();
}

function setupScrollReveal() {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
}

/* =========================================================
   HELPERS
   ========================================================= */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}
