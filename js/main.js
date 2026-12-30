function switchBlogPost(postId, btnEl) {
  const container = document.getElementById("resource-blog");
  if (!container) return;

  container.querySelectorAll(".blog-standalone-article").forEach(function (article) {
    article.classList.toggle("is-active", article.id === postId);
  });

  container.querySelectorAll(".blog-tab-btn").forEach(function (btn) {
    btn.classList.toggle("is-active", btn === btnEl);
  });
}

(function () {
  // 1. 深色／淺色主題切換與記憶
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const themeText = document.getElementById("theme-text");

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (theme === "dark") {
      themeIcon.textContent = "☀️";
      themeText.textContent = "淺色";
    } else {
      themeIcon.textContent = "🌙";
      themeText.textContent = "深色";
    }
  }

  const savedTheme = localStorage.getItem("studio-theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    applyTheme(savedTheme);
  }

  themeToggle.addEventListener("click", function () {
    const current = root.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("studio-theme", next);
  });

  // 2. 手機版漢堡選單開合
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // 3. 專案卡片展開與收起
  document.querySelectorAll(".project-header").forEach(function (header) {
    header.addEventListener("click", function () {
      const card = header.closest(".project-card");
      const hint = header.querySelector(".project-hint");
      const isOpen = card.classList.toggle("is-open");
      header.setAttribute("aria-expanded", String(isOpen));
      if (hint) {
        hint.textContent = isOpen ? "點擊收起內容" : "點擊展開詳情";
      }
    });
  });

  // 4. 一鍵複製信箱
  function bindCopyButton(btnId, textToCopy) {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.addEventListener("click", function () {
      navigator.clipboard.writeText(textToCopy).then(function () {
        const originalText = btn.textContent;
        btn.textContent = "已複製 ✓";
        setTimeout(function () {
          btn.textContent = originalText;
        }, 1800);
      });
    });
  }

  bindCopyButton("copy-email-btn", "yunxingzhuang@gmail.com");

  // 5. 閒置 8 秒可愛柴犬 + 雲端內嵌播放器彩蛋
  const shiba = document.getElementById("shiba-peek");
  const shibaDogImg = document.getElementById("shiba-dog-img");
  const shibaBubble = document.getElementById("shiba-bubble");
  const discCard = document.getElementById("shiba-disc-card");
  let idleTimer;

  function startIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(function () {
      if (shiba) shiba.classList.add("is-awake");
    }, 8000);
  }

  function toggleDisc() {
    const isOpen = discCard.classList.toggle("is-open");
    shibaBubble.style.display = isOpen ? "none" : "block";
  }

  if (shibaDogImg && shibaBubble && discCard) {
    shibaDogImg.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleDisc();
    });
    shibaBubble.addEventListener("click", function (e) {
      e.stopPropagation();
      toggleDisc();
    });
  }

  startIdleTimer();

  // 6. 自動更新頁尾年份
  document.getElementById("current-year").textContent = new Date().getFullYear();

  // 7. 首頁照片輪播與圓點指示
  const show = document.querySelector(".hero-showcase");
  if (show) {
    const slides = Array.from(show.querySelectorAll(".hero-showcase-slide"));
    const prevBtn = document.getElementById("hero-prev");
    const nextBtn = document.getElementById("hero-next");
    let currentIndex = 0;
    let autoTimer;

    const dots = document.createElement("div");
    dots.className = "hero-dots";
    const dotEls = slides.map(function (_, idx) {
      const dot = document.createElement("span");
      dot.setAttribute("aria-label", "切換到第 " + (idx + 1) + " 張照片");
      dot.addEventListener("click", function () {
        goToSlide(idx);
      });
      dots.appendChild(dot);
      return dot;
    });
    show.appendChild(dots);

    function updateSlides() {
      slides.forEach(function (slide, idx) {
        slide.classList.toggle("is-active", idx === currentIndex);
      });
      dotEls.forEach(function (dot, idx) {
        dot.classList.toggle("is-active", idx === currentIndex);
      });
    }

    function resetAutoPlay() {
      clearInterval(autoTimer);
      autoTimer = setInterval(function () {
        currentIndex = (currentIndex + 1) % slides.length;
        updateSlides();
      }, 10000);
    }

    function goToSlide(index) {
      currentIndex = (index + slides.length) % slides.length;
      updateSlides();
      resetAutoPlay();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goToSlide(currentIndex - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goToSlide(currentIndex + 1);
      });
    }

    updateSlides();
    resetAutoPlay();
  }

  document.querySelectorAll("img").forEach(function (img) {
    if (!img.closest(".hero-showcase")) img.setAttribute("loading", "lazy");
  });

  // 8. 捲動淡入動畫
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const targets = document.querySelectorAll(
      ".bento-card, .member-card, .partner-card, .project-card, .award-item, .contact-card, .resource-item, .sponsor-box"
    );
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        el.classList.add("is-visible");
        io.unobserve(el);
        setTimeout(function () {
          el.classList.remove("reveal", "is-visible");
        }, 700);
      });
    }, { threshold: 0.12 });

    targets.forEach(function (el) {
      el.classList.add("reveal");
      io.observe(el);
    });
  }

  // 9. 自動從 Google 試算表 API 載入活動紀錄
  const ACTIVITY_API_URL = "https://script.google.com/macros/s/AKfycbyPi3c30xYxaT93pFP_2SBjmWG5OXZ5Ah86Vn5i6Z9Ss2X2WKusVEmrtAbvtvF1IjCxPg/exec";
  const activityListEl = document.getElementById("activity-list");

  // 把 Google Drive 連結轉成可直接顯示的縮圖網址
  function toDriveImageUrl(url) {
    if (!url) return "";
    const match = String(url).match(/[?&]id=([a-zA-Z0-9_-]+)/) || String(url).match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match && match[1]) {
      return "https://drive.google.com/thumbnail?id=" + match[1] + "&sz=w1000";
    }
    return String(url).trim();
  }

  if (activityListEl && ACTIVITY_API_URL) {
    fetch(ACTIVITY_API_URL)
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP 錯誤碼：" + res.status);
        return res.json();
      })
      .then(function (data) {
        const events = Array.isArray(data) ? data : (data.events || []);

        // 只顯示「公開上官網」（若欄位為空也先略過或依需求調整）
        const visibleEvents = events.filter(function (item) {
          const status = String(item["公開狀態"] || "").trim();
          return status === "" || status === "公開上官網";
        });

        if (visibleEvents.length === 0) {
          activityListEl.innerHTML =
            '<p style="grid-column: span 12; color: var(--text-muted);">目前尚無已發布的活動紀錄。</p>';
          return;
        }

        activityListEl.innerHTML = visibleEvents.map(function (item) {
          const title = item["活動／紀錄標題"] || item.title || "未命名活動";
          const category = item["活動分類"] || "";
          const rawDate = item["活動日期（開始日期）"] || item.date || "";
          const dateText = rawDate ? String(rawDate).slice(0, 10) : "";
          const location = item["活動地點／形式"] || "";
          const award = item["名次／獎項"] || "";
          const desc = item["詳細活動敘述"] || item.description || "";
          const tagsRaw = item["標籤（tags）"] || "";
          const tags = tagsRaw
            ? String(tagsRaw).split(",").map(function (t) { return t.trim(); }).filter(Boolean)
            : [];

          // 合併「照片」與「照片連結（可貼多張）」兩個欄位
          const allPhotosRaw = [item["照片"], item["照片連結（可貼多張）"]].filter(Boolean).join(",");
          const photoUrls = allPhotosRaw
            ? allPhotosRaw.split(",").map(function (u) { return toDriveImageUrl(u.trim()); }).filter(Boolean)
            : [];

          const photosHtml = photoUrls.length > 0
            ? '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-top: 14px;">' +
                photoUrls.map(function (src) {
                  return '<img src="' + src + '" alt="' + title + ' 活動照片" style="width: 100%; height: 180px; object-fit: cover; border-radius: 10px; border: 1px solid var(--border);" loading="lazy" onerror="this.style.display=\'none\';" />';
                }).join("") +
              '</div>'
            : "";

          const tagsHtml = tags.length > 0
            ? '<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px;">' +
                tags.map(function (tag) {
                  return '<span style="font-size: 0.78rem; padding: 3px 10px; border-radius: 999px; background: var(--accent-soft, rgba(107,142,130,0.14)); color: var(--accent); font-weight: 600;">#' + tag + '</span>';
                }).join("") +
              '</div>'
            : "";

          const metaParts = [category, dateText, location, award].filter(Boolean);

          return (
            '<article class="bento-card col-6">' +
              '<div class="bento-header" style="margin-bottom: 8px;">' +
                '<h3 class="bento-title">' + title + '</h3>' +
              '</div>' +
              (metaParts.length > 0
                ? '<p style="font-size: 0.86rem; color: var(--accent); font-weight: 700; margin-bottom: 10px;">' + metaParts.join("｜") + '</p>'
                : "") +
              '<div class="story-text"><p>' + desc + '</p></div>' +
              tagsHtml +
              photosHtml +
            '</article>'
          );
        }).join("");
      })
      .catch(function (err) {
        console.error("載入活動失敗：", err);
        activityListEl.innerHTML =
          '<p style="grid-column: span 12; color: var(--danger);">載入失敗：' + err.message + '</p>';
      });
  }
})();
