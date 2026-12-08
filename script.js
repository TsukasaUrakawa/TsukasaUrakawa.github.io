document.addEventListener("DOMContentLoaded", () => {
  const shelvesContainer = document.getElementById("shelves-container");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const bookModal = document.getElementById("book-modal");
  const modalBackdrop = document.getElementById("modal-backdrop");
  const closeBookBtn = document.getElementById("close-book-btn");
  const pageLeft = document.getElementById("page-left");
  const pageRight = document.getElementById("page-right");
  const prevBookBtn = document.getElementById("prev-book-btn");
  const nextBookBtn = document.getElementById("next-book-btn");
  const bookPagination = document.getElementById("book-pagination");

  // 貸出カード関連
  const cardStatusBtn = document.getElementById("card-status-btn");
  const cardModal = document.getElementById("card-modal");
  const cardBackdrop = document.getElementById("card-backdrop");
  const closeCardBtn = document.getElementById("close-card-btn");
  const stampGrid = document.getElementById("stamp-grid");
  const readCounter = document.getElementById("read-counter");
  const completeBanner = document.getElementById("complete-banner");

  // サウンド・デバッグモード
  const soundToggleBtn = document.getElementById("sound-toggle-btn");
  const soundState = document.getElementById("sound-state");
  const debugToggleBtn = document.getElementById("debug-toggle-btn");
  const debugState = document.getElementById("debug-state");

  let currentBookIndex = -1;
  let soundEnabled = false;
  let audioCtx = null;
  const readBooks = new Set(JSON.parse(localStorage.getItem("lounge_read_books") || "[]"));

  // ===== Web Audio API による控えめな紙・木の効果音 =====
  function playSoftTick(freq = 520, duration = 0.04) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(140, audioCtx.currentTime + duration);

      gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (_) {
      // オーディオ制限時は無視
    }
  }

  // ===== 書架と本の描画 =====
  function renderShelves() {
    shelvesContainer.innerHTML = "";

    SHELVES_DATA.forEach((shelf) => {
      const shelfBooks = BOOKS_DATA.filter((b) => b.shelfId === shelf.id);
      const section = document.createElement("section");
      section.className = "shelf-unit";
      section.dataset.shelfId = shelf.id;

      section.innerHTML = `
        <div class="shelf-header">
          <div>
            <span class="shelf-code">${shelf.code}</span>
            <h2 class="shelf-name">${shelf.name}</h2>
          </div>
          <p class="shelf-desc">${shelf.description}</p>
        </div>
        <div class="books-row"></div>
        <div class="shelf-board" aria-hidden="true"></div>
      `;

      const row = section.querySelector(".books-row");

      shelfBooks.forEach((book) => {
        const globalIdx = BOOKS_DATA.findIndex((b) => b.id === book.id);
        const btn = document.createElement("button");
        btn.className = "book-spine";
        if (readBooks.has(book.id)) btn.classList.add("is-read");
        btn.dataset.bookId = book.id;
        btn.dataset.category = book.category;
        btn.style.height = `${book.height}px`;
        btn.style.width = `${book.width}px`;
        btn.style.setProperty("--spine-bg", book.spineBg);
        btn.style.setProperty("--spine-text", book.spineText);
        btn.setAttribute("aria-label", `${book.title} を開く`);

        btn.innerHTML = `
          <span class="spine-tooltip">${book.title} — クリックして開く</span>
          <span class="spine-code">${book.code}</span>
          <span class="spine-title">${book.spineTitle}</span>
          <span class="spine-badge">${book.badge}</span>
        `;

        btn.addEventListener("mouseenter", () => playSoftTick(640, 0.025));
        btn.addEventListener("click", () => openBook(globalIdx));

        row.appendChild(btn);
      });

      shelvesContainer.appendChild(section);
    });
  }

  // ===== 本を開く（見開きモーダル） =====
  function openBook(index) {
    if (index < 0 || index >= BOOKS_DATA.length) return;
    currentBookIndex = index;
    const book = BOOKS_DATA[index];

    playSoftTick(380, 0.07);

    // 読了スタンプ記録
    readBooks.add(book.id);
    localStorage.setItem("lounge_read_books", JSON.stringify([...readBooks]));
    updateReadStatus();

    // 左ページ生成
    let mediaHTML = "";
    if (book.images && book.images.length > 0) {
      const thumbs =
        book.images.length > 1
          ? `<div class="media-thumbs">
              ${book.images
                .map(
                  (img, i) =>
                    `<button type="button" class="media-thumb-btn ${i === 0 ? "active" : ""}" data-src="${img.src}">${img.label}</button>`
                )
                .join("")}
            </div>`
          : "";
      mediaHTML = `
        <div>
          <div class="book-media-frame">
            <img id="active-book-img" src="${book.images[0].src}" alt="${book.title}" />
          </div>
          ${thumbs}
        </div>
      `;
    }

    const tagsHTML = book.tags.map((t) => `<span class="book-tag"># ${t}</span>`).join("");

    pageLeft.innerHTML = `
      <div>
        <span class="book-meta-code">ARCHIVE CODE : ${book.code} / ${book.badge}</span>
        <h2 class="book-detail-title">${book.title}</h2>
        <p class="book-detail-subtitle">${book.subtitle}</p>
      </div>
      ${mediaHTML}
      <div class="tag-list">${tagsHTML}</div>
    `;

    // 画像切り替えボタンイベント
    const thumbBtns = pageLeft.querySelectorAll(".media-thumb-btn");
    const activeImg = pageLeft.querySelector("#active-book-img");
    thumbBtns.forEach((tb) => {
      tb.addEventListener("click", () => {
        thumbBtns.forEach((b) => b.classList.remove("active"));
        tb.classList.add("active");
        if (activeImg) activeImg.src = tb.dataset.src;
        playSoftTick(560, 0.03);
      });
    });

    // 右ページ生成
    const sectionsHTML = book.sections
      .map((sec) => {
        if (sec.list) {
          return `
            <div class="page-section">
              <h3>${sec.heading}</h3>
              <ul>${sec.list.map((item) => `<li>${item}</li>`).join("")}</ul>
            </div>
          `;
        }
        return `
          <div class="page-section">
            <h3>${sec.heading}</h3>
            <p>${sec.body}</p>
          </div>
        `;
      })
      .join("");

    const linksHTML =
      book.links && book.links.length > 0
        ? `<div class="action-links">
            ${book.links
              .map(
                (l) =>
                  `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="book-action-link ${l.primary ? "" : "secondary"}">${l.label} ↗</a>`
              )
              .join("")}
          </div>`
        : "";

    pageRight.innerHTML = `${sectionsHTML}${linksHTML}`;
    bookPagination.textContent = `${index + 1} / ${BOOKS_DATA.length}`;

    bookModal.classList.add("open");
    bookModal.setAttribute("aria-hidden", "false");
  }

  function closeBook() {
    bookModal.classList.remove("open");
    bookModal.setAttribute("aria-hidden", "true");
    playSoftTick(300, 0.05);
  }

  // ===== 読了スタンプ・貸出カード更新 =====
  function updateReadStatus() {
    readCounter.textContent = `${readBooks.size} / ${BOOKS_DATA.length}`;
    document.querySelectorAll(".book-spine").forEach((el) => {
      if (readBooks.has(el.dataset.bookId)) {
        el.classList.add("is-read");
      }
    });

    stampGrid.innerHTML = BOOKS_DATA.map((b) => {
      const done = readBooks.has(b.id);
      return `
        <div class="stamp-cell ${done ? "stamped" : ""}">
          <div class="mono-small">${b.code}</div>
          <strong>${b.title}</strong>
          <div class="stamp-mark">${done ? "● READ" : "○ UNREAD"}</div>
        </div>
      `;
    }).join("");

    if (readBooks.size >= BOOKS_DATA.length) {
      completeBanner.classList.remove("hidden");
    }
  }

  // ===== 索引フィルター =====
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.dataset.filter;
      playSoftTick(500, 0.03);

      document.querySelectorAll(".book-spine").forEach((spine) => {
        if (filter === "all" || spine.dataset.category === filter) {
          spine.classList.remove("dimmed");
        } else {
          spine.classList.add("dimmed");
        }
      });
    });
  });

  // ===== イベント登録 =====
  closeBookBtn.addEventListener("click", closeBook);
  modalBackdrop.addEventListener("click", closeBook);

  prevBookBtn.addEventListener("click", () => {
    const prev = (currentBookIndex - 1 + BOOKS_DATA.length) % BOOKS_DATA.length;
    openBook(prev);
  });

  nextBookBtn.addEventListener("click", () => {
    const next = (currentBookIndex + 1) % BOOKS_DATA.length;
    openBook(next);
  });

  cardStatusBtn.addEventListener("click", () => {
    cardModal.classList.add("open");
    cardModal.setAttribute("aria-hidden", "false");
  });
  closeCardBtn.addEventListener("click", () => {
    cardModal.classList.remove("open");
    cardModal.setAttribute("aria-hidden", "true");
  });
  cardBackdrop.addEventListener("click", () => {
    cardModal.classList.remove("open");
    cardModal.setAttribute("aria-hidden", "true");
  });

  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundState.textContent = soundEnabled ? "ON" : "OFF";
    soundToggleBtn.setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) playSoftTick(660, 0.05);
  });

  debugToggleBtn.addEventListener("click", () => {
    const isDebug = document.body.classList.toggle("debug-mode");
    debugState.textContent = isDebug ? "ARCHITECT" : "LOUNGE";
    debugToggleBtn.setAttribute("aria-pressed", String(isDebug));
  });

  // キーボード操作（ESC・矢印キー）
  document.addEventListener("keydown", (e) => {
    if (bookModal.classList.contains("open")) {
      if (e.key === "Escape") closeBook();
      if (e.key === "ArrowLeft") prevBookBtn.click();
      if (e.key === "ArrowRight") nextBookBtn.click();
    } else if (cardModal.classList.contains("open") && e.key === "Escape") {
      cardModal.classList.remove("open");
    }
  });

  // ===== 背景の空間パーティクル＆FPS計測（Canvas） =====
  const canvas = document.getElementById("lounge-canvas");
  const ctx = canvas.getContext("2d");
  const debugFps = document.getElementById("debug-fps");
  const debugCursor = document.getElementById("debug-cursor");

  let particles = [];
  let mouse = { x: -1000, y: -1000 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = Array.from({ length: 28 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25
    }));
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (debugCursor) {
      debugCursor.textContent = `POS: ${e.clientX}, ${e.clientY}`;
    }
  });

  let lastTime = performance.now();
  let frameCount = 0;

  function animate(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 淡い建築グリッド線
    ctx.strokeStyle = document.body.classList.contains("debug-mode")
      ? "rgba(37, 99, 235, 0.08)"
      : "rgba(29, 29, 27, 0.03)";
    ctx.lineWidth = 1;
    const step = 80;
    for (let x = 0; x < canvas.width; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // 空間に漂う光の粒子
    ctx.fillStyle = "rgba(180, 165, 140, 0.35)";
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      const dx = mouse.x - p.x;
      const dy = mouse.y - p.y;
      const dist = Math.hypot(dx, dy);
      if (dist < 140) {
        p.x -= dx * 0.008;
        p.y -= dy * 0.008;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    frameCount++;
    if (now - lastTime >= 500) {
      const fps = Math.round((frameCount * 1000) / (now - lastTime));
      if (debugFps) debugFps.textContent = `FPS: ${fps}`;
      frameCount = 0;
      lastTime = now;
    }

    requestAnimationFrame(animate);
  }

  resizeCanvas();
  renderShelves();
  updateReadStatus();
  requestAnimationFrame(animate);
});
