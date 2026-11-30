document.addEventListener("DOMContentLoaded", () => {
  // 1. Inisialisasi Animate On Scroll (AOS)
  AOS.init({
    duration: 650,
    once: true,
    easing: "ease-out-cubic",
  });

  // 2. Konstanta LocalStorage
  const STORAGE_KEY = "cekwajar_history_v2";
  const MAX_HISTORY_ITEMS = 12;

  // 3. Navigasi Tab Utama
  const methodTabs = document.querySelectorAll(".method-tab");
  const panelGraham = document.getElementById("panel-graham");
  const panelRelative = document.getElementById("panel-relative");
  const panelDcf = document.getElementById("panel-dcf");
  const btnBackGraham = document.getElementById("btn-back-graham");

  // 4. Elemen DOM Graham Number
  const grahamForm = document.getElementById("graham-form");
  const grahamTicker = document.getElementById("graham-ticker");
  const grahamPrice = document.getElementById("graham-price");
  const grahamEps = document.getElementById("graham-eps");
  const grahamBvps = document.getElementById("graham-bvps");
  const grahamMos = document.getElementById("graham-mos");
  const grahamMosValue = document.getElementById("graham-mos-value");
  const grahamError = document.getElementById("graham-error");
  const grahamErrorText = document.getElementById("graham-error-text");

  const grahamPlaceholder = document.getElementById("graham-placeholder");
  const grahamResult = document.getElementById("graham-result");
  const grahamResTicker = document.getElementById("graham-res-ticker");
  const grahamResBadge = document.getElementById("graham-res-badge");
  const grahamResFair = document.getElementById("graham-res-fair");
  const grahamResDiff = document.getElementById("graham-res-diff");
  const grahamResMarket = document.getElementById("graham-res-market");
  const grahamResMos = document.getElementById("graham-res-mos");
  const grahamResRatio = document.getElementById("graham-res-ratio");
  const grahamResBar = document.getElementById("graham-res-bar");
  const grahamResExp = document.getElementById("graham-res-exp");

  // 5. Elemen DOM PER / PBV Band
  let currentRelMode = "per"; // 'per' atau 'pbv'
  const relModeBtns = document.querySelectorAll(".rel-mode-btn");
  const relForm = document.getElementById("relative-form");
  const relTicker = document.getElementById("rel-ticker");
  const relPrice = document.getElementById("rel-price");
  const relFundamental = document.getElementById("rel-fundamental");
  const relFundamentalLabel = document.getElementById("rel-fundamental-label");
  const relFundamentalIcon = document.getElementById("rel-fundamental-icon");
  const relFundamentalHint = document.getElementById("rel-fundamental-hint");
  const relMeanRatio = document.getElementById("rel-mean-ratio");
  const relRatioLabel = document.getElementById("rel-ratio-label");
  const relRatioHint = document.getElementById("rel-ratio-hint");
  const relMos = document.getElementById("rel-mos");
  const relMosValue = document.getElementById("rel-mos-value");
  const relError = document.getElementById("rel-error");
  const relErrorText = document.getElementById("rel-error-text");

  const relPlaceholder = document.getElementById("rel-placeholder");
  const relResult = document.getElementById("rel-result");
  const relResMethodTag = document.getElementById("rel-res-method-tag");
  const relResTicker = document.getElementById("rel-res-ticker");
  const relResBadge = document.getElementById("rel-res-badge");
  const relResFair = document.getElementById("rel-res-fair");
  const relResDiff = document.getElementById("rel-res-diff");
  const relCurrentRatioTitle = document.getElementById(
    "rel-current-ratio-title",
  );
  const relResCurrentRatio = document.getElementById("rel-res-current-ratio");
  const relResMos = document.getElementById("rel-res-mos");
  const relResRatio = document.getElementById("rel-res-ratio");
  const relResBar = document.getElementById("rel-res-bar");
  const relResExp = document.getElementById("rel-res-exp");

  // 6. Elemen DOM Watchlist / Riwayat
  const navHistoryCount = document.getElementById("nav-history-count");
  const watchlistEmpty = document.getElementById("watchlist-empty");
  const watchlistGrid = document.getElementById("watchlist-grid");
  const btnClearHistory = document.getElementById("btn-clear-history");

  // 7. Helper Format & Parse Angka Indonesia
  const formatRibuan = (angka) => {
    return new Intl.NumberFormat("id-ID", {
      maximumFractionDigits: 2,
    }).format(angka);
  };

  const formatInputString = (angka, allowDecimal = false) => {
    if (allowDecimal) {
      const parts = String(angka).split(".");
      const intFormatted = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      return parts[1] ? `${intFormatted},${parts[1]}` : intFormatted;
    }
    return String(Math.round(angka)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  };

  const parseAngka = (str) => {
    if (!str) return NaN;
    const cleaned = str.replace(/\./g, "").replace(",", ".");
    return parseFloat(cleaned);
  };

  const attachAutoFormat = (inputEl, allowDecimal = false) => {
    inputEl.addEventListener("input", () => {
      let raw = inputEl.value;
      if (allowDecimal) {
        raw = raw.replace(/[^0-9,-]/g, "");
        const parts = raw.split(",");
        const intPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        inputEl.value =
          parts.length > 1 ? `${intPart},${parts[1].slice(0, 2)}` : intPart;
      } else {
        raw = raw.replace(/\D/g, "");
        inputEl.value = raw.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
      }
    });
  };

  // Pasang auto-format pada semua input angka
  attachAutoFormat(grahamPrice, false);
  attachAutoFormat(grahamEps, true);
  attachAutoFormat(grahamBvps, true);

  attachAutoFormat(relPrice, false);
  attachAutoFormat(relFundamental, true);
  attachAutoFormat(relMeanRatio, true);

  // 8. Navigasi Tab Utama
  const switchMethod = (methodKey) => {
    methodTabs.forEach((tab) => {
      const isSelected = tab.dataset.method === methodKey;
      if (isSelected) {
        tab.classList.add(
          "bg-sage-500",
          "text-white",
          "border-sage-500",
          "shadow-sm",
          "font-semibold",
        );
        tab.classList.remove(
          "bg-white",
          "text-muted",
          "border-cream-200",
          "font-medium",
        );
      } else {
        tab.classList.remove(
          "bg-sage-500",
          "text-white",
          "border-sage-500",
          "shadow-sm",
          "font-semibold",
        );
        tab.classList.add(
          "bg-white",
          "text-muted",
          "border-cream-200",
          "font-medium",
        );
      }
    });

    panelGraham.classList.add("hidden");
    panelRelative.classList.add("hidden");
    panelDcf.classList.add("hidden");

    if (methodKey === "graham") {
      panelGraham.classList.remove("hidden");
    } else if (methodKey === "relative") {
      panelRelative.classList.remove("hidden");
    } else {
      panelDcf.classList.remove("hidden");
    }
  };

  methodTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchMethod(tab.dataset.method));
  });

  btnBackGraham.addEventListener("click", () => switchMethod("graham"));

  // 9. Switch Sub-Mode PER vs PBV Band
  const switchRelMode = (mode) => {
    currentRelMode = mode;
    relError.classList.add("hidden");

    relModeBtns.forEach((btn) => {
      const isActive = btn.dataset.relMode === mode;
      if (isActive) {
        btn.classList.add(
          "bg-white",
          "text-charcoal",
          "shadow-sm",
          "font-semibold",
        );
        btn.classList.remove("text-muted", "font-medium");
      } else {
        btn.classList.remove(
          "bg-white",
          "text-charcoal",
          "shadow-sm",
          "font-semibold",
        );
        btn.classList.add("text-muted", "font-medium");
      }
    });

    if (mode === "per") {
      relFundamentalLabel.innerHTML =
        'EPS (Laba per Saham) <span class="text-terracotta-500">*</span>';
      relFundamentalIcon.className = "fa-solid fa-sack-dollar";
      relFundamental.placeholder = "Contoh: 445";
      relFundamentalHint.textContent =
        "Gunakan EPS tahunan (Annualized / TTM).";

      relRatioLabel.innerHTML =
        'Rata-rata PER Historis (x) <span class="text-terracotta-500">*</span>';
      relMeanRatio.placeholder = "Contoh: 22,5";
      relRatioHint.textContent =
        "Cek garis Mean PE Band 3–5 tahun di aplikasi.";
    } else {
      relFundamentalLabel.innerHTML =
        'BVPS (Nilai Buku per Saham) <span class="text-terracotta-500">*</span>';
      relFundamentalIcon.className = "fa-solid fa-book-open";
      relFundamental.placeholder = "Contoh: 2.150";
      relFundamentalHint.textContent =
        "Ekuitas dibagi total lembar saham beredar.";

      relRatioLabel.innerHTML =
        'Rata-rata PBV Historis (x) <span class="text-terracotta-500">*</span>';
      relMeanRatio.placeholder = "Contoh: 4,2";
      relRatioHint.textContent =
        "Cek garis Mean PBV Band 3–5 tahun (ideal untuk saham bank).";
    }
  };

  relModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchRelMode(btn.dataset.relMode));
  });

  // 10. Manajemen LocalStorage (Riwayat & Watchlist)
  const getHistory = () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  };

  const saveHistory = (items) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error("Gagal menyimpan ke LocalStorage:", err);
    }
  };

  const addToHistory = (entry) => {
    let history = getHistory();
    const normalizedTicker = entry.ticker.toUpperCase();

    // Update jika kombinasi ticker + metode sudah ada
    let existingPinned = false;
    if (normalizedTicker !== "SAHAM PILIHAN") {
      const existingIndex = history.findIndex(
        (item) =>
          item.ticker.toUpperCase() === normalizedTicker &&
          item.method === entry.method,
      );
      if (existingIndex !== -1) {
        existingPinned = history[existingIndex].pinned || false;
        history.splice(existingIndex, 1);
      }
    }

    const newItem = {
      id: Date.now().toString(),
      pinned: existingPinned,
      timestamp: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }),
      ...entry,
    };

    history.unshift(newItem);
    history.sort((a, b) => Number(b.pinned) - Number(a.pinned));
    if (history.length > MAX_HISTORY_ITEMS) {
      history = history.slice(0, MAX_HISTORY_ITEMS);
    }

    saveHistory(history);
    renderWatchlist();
  };

  const togglePinItem = (id) => {
    const history = getHistory().map((item) =>
      item.id === id ? { ...item, pinned: !item.pinned } : item,
    );
    history.sort((a, b) => Number(b.pinned) - Number(a.pinned));
    saveHistory(history);
    renderWatchlist();
  };

  const deleteHistoryItem = (id) => {
    const history = getHistory().filter((item) => item.id !== id);
    saveHistory(history);
    renderWatchlist();
  };

  const loadHistoryItemToForm = (item) => {
    if (item.method === "graham") {
      switchMethod("graham");
      grahamTicker.value = item.ticker === "SAHAM PILIHAN" ? "" : item.ticker;
      grahamPrice.value = formatInputString(item.currentPrice, false);
      grahamEps.value = formatInputString(item.eps, true);
      grahamBvps.value = formatInputString(item.bvps, true);
      grahamMos.value = String(item.mosPercent);
      grahamMosValue.textContent = `${item.mosPercent}%`;
      calculateGraham(false);
    } else {
      switchMethod("relative");
      switchRelMode(item.relMode || "per");
      relTicker.value = item.ticker === "SAHAM PILIHAN" ? "" : item.ticker;
      relPrice.value = formatInputString(item.currentPrice, false);
      relFundamental.value = formatInputString(item.fundamentalVal, true);
      relMeanRatio.value = formatInputString(item.meanRatio, true);
      relMos.value = String(item.mosPercent);
      relMosValue.textContent = `${item.mosPercent}%`;
      calculateRelative(false);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Sangat Undervalue":
        return "bg-sage-100 text-sage-700";
      case "Undervalue":
        return "bg-sage-50 text-sage-600 border border-sage-200";
      case "Fair Value":
        return "bg-amberwarm-100 text-amberwarm-600";
      default:
        return "bg-terracotta-100 text-terracotta-600";
    }
  };

  const getMethodLabel = (item) => {
    if (item.method === "graham") return "Graham";
    return item.relMode === "pbv" ? "PBV Band" : "PER Band";
  };

  const renderWatchlist = () => {
    const history = getHistory();

    if (history.length > 0) {
      navHistoryCount.textContent = history.length;
      navHistoryCount.classList.remove("hidden");
      watchlistEmpty.classList.add("hidden");
      watchlistGrid.classList.remove("hidden");
      btnClearHistory.classList.remove("hidden");
    } else {
      navHistoryCount.classList.add("hidden");
      watchlistEmpty.classList.remove("hidden");
      watchlistGrid.classList.add("hidden");
      btnClearHistory.classList.add("hidden");
      return;
    }

    watchlistGrid.innerHTML = "";

    history.forEach((item) => {
      const card = document.createElement("div");
      card.className = `watchlist-card bg-white rounded-2xl p-4 border ${
        item.pinned ? "border-sage-500 bg-sage-50/20" : "border-cream-200"
      } shadow-soft flex flex-col justify-between cursor-pointer`;

      const badgeClass = getStatusStyle(item.status);
      const pinIconClass = item.pinned
        ? "fa-solid fa-star text-amberwarm-600"
        : "fa-regular fa-star text-muted hover:text-charcoal";

      card.innerHTML = `
        <div>
          <div class="flex items-start justify-between gap-2 mb-3">
            <div>
              <div class="flex items-center gap-1.5 flex-wrap">
                <span class="font-bold text-sm text-charcoal">${item.ticker}</span>
                <span class="text-[10px] px-1.5 py-0.2 rounded bg-cream-100 text-muted font-semibold">${getMethodLabel(item)}</span>
                ${
                  item.pinned
                    ? '<span class="text-[10px] px-1.5 py-0.2 rounded bg-amberwarm-100 text-amberwarm-600 font-semibold">Watchlist</span>'
                    : ""
                }
              </div>
              <span class="text-[10px] text-muted">${item.timestamp}</span>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" class="btn-pin p-1.5 rounded-lg hover:bg-cream-100 transition-colors cursor-pointer" title="Sematkan ke Watchlist">
                <i class="${pinIconClass} text-xs"></i>
              </button>
              <button type="button" class="btn-delete p-1.5 rounded-lg text-muted hover:text-terracotta-600 hover:bg-terracotta-100/60 transition-colors cursor-pointer" title="Hapus">
                <i class="fa-solid fa-xmark text-xs"></i>
              </button>
            </div>
          </div>

          <div class="mb-3">
            <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${badgeClass}">
              ${item.status}
            </span>
          </div>
        </div>

        <div class="pt-3 border-t border-cream-100 grid grid-cols-2 gap-2 text-xs">
          <div>
            <span class="text-[10px] text-muted block">Harga Pasar</span>
            <strong class="text-charcoal font-semibold">Rp ${formatRibuan(item.currentPrice)}</strong>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-muted block">Harga Wajar</span>
            <strong class="text-sage-700 font-bold">Rp ${formatRibuan(Math.round(item.fairValue))}</strong>
          </div>
        </div>
      `;

      card.addEventListener("click", (e) => {
        if (e.target.closest(".btn-pin") || e.target.closest(".btn-delete"))
          return;
        loadHistoryItemToForm(item);
      });

      card.querySelector(".btn-pin").addEventListener("click", (e) => {
        e.stopPropagation();
        togglePinItem(item.id);
      });

      card.querySelector(".btn-delete").addEventListener("click", (e) => {
        e.stopPropagation();
        deleteHistoryItem(item.id);
      });

      watchlistGrid.appendChild(card);
    });
  };

  btnClearHistory.addEventListener("click", () => {
    saveHistory([]);
    renderWatchlist();
  });

  // 11. Helper Klasifikasi Status Valuasi Bersama
  const evaluateStatus = (currentPrice, fairValue, safeBuyPrice) => {
    const diffPercent = ((fairValue - currentPrice) / fairValue) * 100;
    if (currentPrice <= safeBuyPrice) {
      return { status: "Sangat Undervalue", diffPercent };
    }
    if (currentPrice < fairValue) {
      return { status: "Undervalue", diffPercent };
    }
    if (Math.abs(diffPercent) <= 3) {
      return { status: "Fair Value", diffPercent };
    }
    return { status: "Overvalue", diffPercent };
  };

  const applyBadgeAndBarStyle = (
    status,
    diffPercent,
    badgeEl,
    diffEl,
    barEl,
  ) => {
    if (status === "Sangat Undervalue") {
      badgeEl.className =
        "px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-sage-100 text-sage-700";
      badgeEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> Sangat Undervalue`;
      diffEl.className = "text-xs font-semibold text-sage-600";
      diffEl.textContent = `Diskon ${Math.abs(diffPercent).toFixed(1)}%`;
      barEl.className =
        "h-full rounded-full transition-all duration-500 bg-sage-500";
    } else if (status === "Undervalue") {
      badgeEl.className =
        "px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-sage-50 text-sage-600 border border-sage-200";
      badgeEl.innerHTML = `<i class="fa-solid fa-thumbs-up"></i> Undervalue`;
      diffEl.className = "text-xs font-semibold text-sage-600";
      diffEl.textContent = `Diskon ${Math.abs(diffPercent).toFixed(1)}%`;
      barEl.className =
        "h-full rounded-full transition-all duration-500 bg-sage-500";
    } else if (status === "Fair Value") {
      badgeEl.className =
        "px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-amberwarm-100 text-amberwarm-600";
      badgeEl.innerHTML = `<i class="fa-solid fa-equals"></i> Fair Value`;
      diffEl.className = "text-xs font-semibold text-amberwarm-600";
      diffEl.textContent = `Wajar`;
      barEl.className =
        "h-full rounded-full transition-all duration-500 bg-amberwarm-600";
    } else {
      badgeEl.className =
        "px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 bg-terracotta-100 text-terracotta-600";
      badgeEl.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> Overvalue`;
      diffEl.className = "text-xs font-semibold text-terracotta-600";
      diffEl.textContent = `Premium +${Math.abs(diffPercent).toFixed(1)}%`;
      barEl.className =
        "h-full rounded-full transition-all duration-500 bg-terracotta-500";
    }
  };

  // =========================================================================
  // 12. LOGIKA GRAHAM NUMBER
  // =========================================================================
  grahamMos.addEventListener("input", () => {
    grahamMosValue.textContent = `${grahamMos.value}%`;
  });

  document.getElementById("btn-sample-graham").addEventListener("click", () => {
    grahamError.classList.add("hidden");
    grahamTicker.value = "ASII";
    grahamPrice.value = "4.850";
    grahamEps.value = "815";
    grahamBvps.value = "5.120";
    grahamMos.value = "25";
    grahamMosValue.textContent = "25%";
    calculateGraham(true);
  });

  document.getElementById("btn-reset-graham").addEventListener("click", () => {
    grahamForm.reset();
    grahamMos.value = "25";
    grahamMosValue.textContent = "25%";
    grahamError.classList.add("hidden");
    grahamResult.classList.add("hidden");
    grahamPlaceholder.classList.remove("hidden");
  });

  const calculateGraham = (shouldSave = true) => {
    grahamError.classList.add("hidden");

    const ticker = grahamTicker.value.trim().toUpperCase() || "SAHAM PILIHAN";
    const currentPrice = parseAngka(grahamPrice.value);
    const eps = parseAngka(grahamEps.value);
    const bvps = parseAngka(grahamBvps.value);
    const mosPercent = parseFloat(grahamMos.value);

    if (isNaN(currentPrice) || currentPrice <= 0) {
      grahamErrorText.textContent =
        "Masukkan harga saham saat ini yang valid (lebih dari 0).";
      grahamError.classList.remove("hidden");
      return;
    }
    if (isNaN(eps) || eps <= 0 || isNaN(bvps) || bvps <= 0) {
      grahamErrorText.textContent =
        "EPS dan BVPS harus bernilai positif. Rumus Graham Number tidak dapat digunakan untuk perusahaan yang sedang merugi atau ekuitas negatif.";
      grahamError.classList.remove("hidden");
      return;
    }

    const fairValue = Math.sqrt(22.5 * eps * bvps);
    const safeBuyPrice = fairValue * (1 - mosPercent / 100);
    const priceToFairRatio = (currentPrice / fairValue) * 100;
    const { status, diffPercent } = evaluateStatus(
      currentPrice,
      fairValue,
      safeBuyPrice,
    );

    grahamPlaceholder.classList.add("hidden");
    grahamResult.classList.remove("hidden");

    grahamResTicker.textContent = ticker;
    grahamResFair.textContent = `Rp ${formatRibuan(Math.round(fairValue))}`;
    grahamResMarket.textContent = `Rp ${formatRibuan(currentPrice)}`;
    grahamResMos.textContent = `Rp ${formatRibuan(Math.round(safeBuyPrice))}`;

    const clampedBar = Math.min(Math.max(priceToFairRatio, 8), 100);
    grahamResBar.style.width = `${clampedBar}%`;
    grahamResRatio.textContent = `${Math.round(priceToFairRatio)}% dari Harga Wajar`;

    applyBadgeAndBarStyle(
      status,
      diffPercent,
      grahamResBadge,
      grahamResDiff,
      grahamResBar,
    );

    if (status === "Sangat Undervalue") {
      grahamResExp.innerHTML = `<strong>Menarik!</strong> Harga pasar <strong>${ticker}</strong> (Rp ${formatRibuan(
        currentPrice,
      )}) berada di bawah harga beli aman setelah diskon Margin of Safety ${mosPercent}%. Potensi kenaikan sekitar <strong>${Math.abs(
        diffPercent,
      ).toFixed(1)}%</strong> menuju harga wajarnya.`;
    } else if (status === "Undervalue") {
      grahamResExp.innerHTML = `<strong>Cukup Murah.</strong> Harga pasar <strong>${ticker}</strong> lebih rendah <strong>${Math.abs(
        diffPercent,
      ).toFixed(
        1,
      )}%</strong> dibanding harga wajarnya, namun belum menyentuh target diskon aman Rp ${formatRibuan(
        Math.round(safeBuyPrice),
      )}.`;
    } else if (status === "Fair Value") {
      grahamResExp.innerHTML = `<strong>Harga Pas.</strong> Harga pasar <strong>${ticker}</strong> saat ini sudah mencerminkan nilai wajar Graham Number-nya.`;
    } else {
      grahamResExp.innerHTML = `<strong>Cenderung Mahal.</strong> Harga pasar <strong>${ticker}</strong> berada <strong>${Math.abs(
        diffPercent,
      ).toFixed(1)}% lebih tinggi</strong> dari batas wajar Graham Number.`;
    }

    if (shouldSave) {
      addToHistory({
        method: "graham",
        ticker,
        currentPrice,
        eps,
        bvps,
        mosPercent,
        fairValue,
        status,
      });
    }
  };

  grahamForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateGraham(true);
  });

  // =========================================================================
  // 13. LOGIKA PER BAND & PBV BAND
  // =========================================================================
  relMos.addEventListener("input", () => {
    relMosValue.textContent = `${relMos.value}%`;
  });

  document
    .getElementById("btn-sample-relative")
    .addEventListener("click", () => {
      relError.classList.add("hidden");
      if (currentRelMode === "per") {
        relTicker.value = "ICBP";
        relPrice.value = "10.850";
        relFundamental.value = "620";
        relMeanRatio.value = "21,5";
      } else {
        relTicker.value = "BBRI";
        relPrice.value = "4.650";
        relFundamental.value = "2.180";
        relMeanRatio.value = "2,55";
      }
      relMos.value = "20";
      relMosValue.textContent = "20%";
      calculateRelative(true);
    });

  document
    .getElementById("btn-reset-relative")
    .addEventListener("click", () => {
      relForm.reset();
      relMos.value = "20";
      relMosValue.textContent = "20%";
      relError.classList.add("hidden");
      relResult.classList.add("hidden");
      relPlaceholder.classList.remove("hidden");
    });

  const calculateRelative = (shouldSave = true) => {
    relError.classList.add("hidden");

    const ticker = relTicker.value.trim().toUpperCase() || "SAHAM PILIHAN";
    const currentPrice = parseAngka(relPrice.value);
    const fundamentalVal = parseAngka(relFundamental.value);
    const meanRatio = parseAngka(relMeanRatio.value);
    const mosPercent = parseFloat(relMos.value);
    const ratioName = currentRelMode === "per" ? "PER" : "PBV";

    if (isNaN(currentPrice) || currentPrice <= 0) {
      relErrorText.textContent =
        "Masukkan harga saham saat ini yang valid (lebih dari 0).";
      relError.classList.remove("hidden");
      return;
    }
    if (
      isNaN(fundamentalVal) ||
      fundamentalVal <= 0 ||
      isNaN(meanRatio) ||
      meanRatio <= 0
    ) {
      relErrorText.textContent =
        currentRelMode === "per"
          ? "EPS dan rata-rata PER historis harus bernilai positif."
          : "BVPS dan rata-rata PBV historis harus bernilai positif.";
      relError.classList.remove("hidden");
      return;
    }

    // Rumus: Harga Wajar = Fundamental (EPS/BVPS) * Rata-rata Rasio Historis (Mean PER/PBV)
    const fairValue = fundamentalVal * meanRatio;
    const safeBuyPrice = fairValue * (1 - mosPercent / 100);
    const currentActualRatio = currentPrice / fundamentalVal;
    const priceToFairRatio = (currentPrice / fairValue) * 100;
    const { status, diffPercent } = evaluateStatus(
      currentPrice,
      fairValue,
      safeBuyPrice,
    );

    relPlaceholder.classList.add("hidden");
    relResult.classList.remove("hidden");

    relResMethodTag.textContent = `${ratioName} Band Valuation`;
    relResTicker.textContent = ticker;
    relResFair.textContent = `Rp ${formatRibuan(Math.round(fairValue))}`;
    relCurrentRatioTitle.textContent = `${ratioName} Sekarang vs Mean`;
    relResCurrentRatio.textContent = `${currentActualRatio.toFixed(2)}x / ${meanRatio.toFixed(2)}x`;
    relResMos.textContent = `Rp ${formatRibuan(Math.round(safeBuyPrice))}`;

    const clampedBar = Math.min(Math.max(priceToFairRatio, 8), 100);
    relResBar.style.width = `${clampedBar}%`;
    relResRatio.textContent = `${Math.round(priceToFairRatio)}% dari Harga Wajar`;

    applyBadgeAndBarStyle(
      status,
      diffPercent,
      relResBadge,
      relResDiff,
      relResBar,
    );

    if (status === "Sangat Undervalue") {
      relResExp.innerHTML = `<strong>Diskon Historis Lebar!</strong> Saat ini <strong>${ticker}</strong> diperdagangkan di <strong>${ratioName} ${currentActualRatio.toFixed(
        2,
      )}x</strong> (jauh di bawah rata-rata historisnya ${meanRatio.toFixed(
        2,
      )}x) dan sudah masuk area beli aman setelah Margin of Safety ${mosPercent}%.`;
    } else if (status === "Undervalue") {
      relResExp.innerHTML = `<strong>Di Bawah Rata-rata Historis.</strong> Valuasi <strong>${ticker}</strong> (${ratioName} ${currentActualRatio.toFixed(
        2,
      )}x) lebih murah <strong>${Math.abs(diffPercent).toFixed(
        1,
      )}%</strong> dari rata-rata historisnya (${meanRatio.toFixed(2)}x), namun belum menyentuh harga aman Rp ${formatRibuan(
        Math.round(safeBuyPrice),
      )}.`;
    } else if (status === "Fair Value") {
      relResExp.innerHTML = `<strong>Sesuai Kebiasaan Pasar.</strong> Valuasi <strong>${ticker}</strong> (${ratioName} ${currentActualRatio.toFixed(
        2,
      )}x) berada tepat di sekitar rata-rata historisnya (${meanRatio.toFixed(2)}x).`;
    } else {
      relResExp.innerHTML = `<strong>Lebih Mahal dari Historisnya.</strong> Saat ini <strong>${ticker}</strong> dihargai pada <strong>${ratioName} ${currentActualRatio.toFixed(
        2,
      )}x</strong>, atau <strong>${Math.abs(diffPercent).toFixed(
        1,
      )}% di atas</strong> rata-rata historisnya (${meanRatio.toFixed(2)}x).`;
    }

    if (shouldSave) {
      addToHistory({
        method: "relative",
        relMode: currentRelMode,
        ticker,
        currentPrice,
        fundamentalVal,
        meanRatio,
        mosPercent,
        fairValue,
        status,
      });
    }
  };

  relForm.addEventListener("submit", (e) => {
    e.preventDefault();
    calculateRelative(true);
  });

  // Render riwayat tersimpan saat halaman dibuka
  renderWatchlist();
});
