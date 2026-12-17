(() => {
  "use strict";

  const SITE = window.SITE || {};
  const WA = String(SITE.wa || "").replace(/\D/g, "");
  const waUrl = (text) =>
    `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (id) => document.getElementById(id);

  // Jika nomor belum diisi di config.js, hentikan klik dan beri tahu (bukan membuka link rusak)
  const needNumber = (e) => {
    if (WA) return false;
    e.preventDefault();
    alert("Nomor WhatsApp belum diatur. Isi 'wa' di public/config.js.");
    return true;
  };
  if (!WA)
    console.warn("Nomor WhatsApp belum diisi: atur 'wa' di public/config.js");

  // 1. Semua tombol WhatsApp langsung membuka draft chat ke nomor di config.js
  //    Teks draft diambil dari atribut data-wa-text pada tiap tombol.
  document.querySelectorAll("[data-wa-link]").forEach((a) => {
    a.href = waUrl(a.dataset.waText || "Halo Temanin IT, saya mau konsultasi.");
    a.target = "_blank";
    a.rel = "noopener";
    a.addEventListener("click", needNumber);
  });
  const ig = SITE.instagram || "temaninit";
  document.querySelectorAll("[data-ig-link]").forEach((a) => {
    a.href = `https://instagram.com/${ig}`;
    a.textContent = `Instagram @${ig}`;
  });

  // 2. Menu HP: tombol hamburger menempel di kanan atas layar (selalu terlihat saat scroll)
  const MENU_ICON = "M4 7h16M4 12h16M4 17h16";
  const CLOSE_ICON = "M6 6l12 12M18 6L6 18";
  function isMenuOpen() {
    return $("mobile-menu").dataset.open === "true";
  }
  function setMenu(open) {
    const panel = $("mobile-menu");
    if (open) {
      const r = $("menu-btn").getBoundingClientRect();
      panel.style.top = `${Math.round(r.bottom + 8)}px`;
    }
    panel.dataset.open = String(open);
    $("menu-btn").setAttribute("aria-expanded", String(open));
    $("menu-btn").setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
    $("menu-icon").setAttribute("d", open ? CLOSE_ICON : MENU_ICON);
  }
  $("menu-btn").addEventListener("click", () => setMenu(!isMenuOpen()));
  $("mobile-menu")
    .querySelectorAll("a")
    .forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", (e) => {
    if (isMenuOpen() && !e.target.closest("#mobile-menu, #menu-btn"))
      setMenu(false);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });

  // 3. Header, garis kemajuan scroll, tombol WhatsApp melayang
  const header = $("site-header");
  const progress = $("progress");
  const fab = $("fab");
  let ticking = false;
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const dy = y - lastY;
    header.dataset.scrolled = String(y > 10);
    // HP: header ikut tergulung bersama halaman (hamburger tetap menempel).
    // Desktop: header menempel, sembunyi saat scroll turun dan muncul lagi saat scroll naik.
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    if (isMenuOpen() && Math.abs(dy) > 8) setMenu(false);
    if (!desktop || y <= 120 || dy < -6) header.dataset.hidden = "false";
    else if (dy > 6 && !isMenuOpen()) header.dataset.hidden = "true";
    if (Math.abs(dy) > 6) lastY = y;
    progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
    fab.dataset.show = String(y > 300);
    ticking = false;
  };
  window.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true },
  );
  onScroll();
  // Pengguna keyboard: header selalu muncul saat fokus ada di dalamnya
  header.addEventListener("focusin", () => (header.dataset.hidden = "false"));

  // 4. Terminal di laptop hero (mengetik sendiri)
  const term = $("term");
  const script = [
    { p: true, t: "diagnosa laptop --keluhan lemot" },
    { t: "memeriksa penyimpanan ... ok" },
    { t: "memeriksa program startup ... ketemu" },
    { p: true, t: "estimasi biaya dan waktu" },
    { t: "disepakati dulu, baru dikerjakan" },
    { p: true, t: "temanin sampai beres" },
  ];
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const paint = (done, partial) => {
    term.textContent = "";
    const rows = script.slice(0, done).map((l) => ({ ...l }));
    if (done < script.length) rows.push({ ...script[done], t: partial });
    rows.forEach((l, i) => {
      const row = document.createElement("div");
      if (l.p) {
        const pr = document.createElement("span");
        pr.className = "text-amber";
        pr.textContent = "> ";
        row.appendChild(pr);
      } else {
        row.className = "text-white/60";
      }
      row.appendChild(document.createTextNode(l.t));
      if (i === rows.length - 1) {
        const c = document.createElement("span");
        c.className = "cursor text-amber";
        c.textContent = "_";
        row.appendChild(c);
      }
      term.appendChild(row);
    });
  };
  if (term && !reduce) {
    (async () => {
      for (;;) {
        for (let i = 0; i < script.length; i++) {
          for (let c = 0; c <= script[i].t.length; c++) {
            paint(i, script[i].t.slice(0, c));
            await sleep(c === 0 ? 350 : 28);
          }
        }
        paint(script.length);
        await sleep(3200);
      }
    })();
  }

  // 5. Parallax halus pada ilustrasi hero (hanya perangkat dengan mouse)
  const art = $("hero-art");
  if (art && !reduce && window.matchMedia("(hover: hover)").matches) {
    const els = [...art.querySelectorAll("[data-depth]")];
    art.addEventListener("pointermove", (e) => {
      const r = art.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      els.forEach((el) => {
        const d = Number(el.dataset.depth);
        el.style.transform = `translate3d(${x * d}px, ${y * d}px, 0)`;
      });
    });
    art.addEventListener("pointerleave", () =>
      els.forEach((el) => (el.style.transform = "")),
    );
  }

  // 6. "Masalahmu apa?"
  const problems = [
    {
      label: "Laptop lemot",
      service: "Diagnosa dan troubleshooting",
      note: "Penyebabnya bisa penyimpanan penuh, program startup berlebihan, atau perangkat perlu dibersihkan dan di-upgrade. Kita cek dulu sebelum menyarankan apa pun.",
    },
    {
      label: "Tidak mau menyala",
      service: "Diagnosa dan troubleshooting",
      note: "Bisa dari adaptor, baterai, RAM, atau hal lain. Perlu diperiksa langsung supaya tidak menebak-nebak.",
    },
    {
      label: "WiFi bermasalah",
      service: "Diagnosa dan troubleshooting",
      note: "Dicek dulu apakah masalahnya ada di perangkat, driver, atau jaringannya.",
    },
    {
      label: "Mau instal ulang",
      service: "Servis PC dan laptop",
      note: "Sistem dan aplikasi yang kamu butuhkan dipasang ulang. Backup data penting dulu ya.",
    },
    {
      label: "Butuh website",
      service: "Website dan landing page",
      note: "Ceritakan usahamu, lalu kita tentukan halaman dan fitur yang benar-benar perlu.",
    },
    {
      label: "Butuh aplikasi atau sistem",
      service: "Sistem sederhana",
      note: "Untuk pencatatan data, stok, atau pemesanan usaha kecil. Fitur dan batas revisi ditulis jelas di awal.",
    },
    {
      label: "Tugas IT bikin bingung",
      service: "Bimbingan tugas IT",
      note: "Kamu dibimbing memahami konsepnya dan mencari penyebab error. Tugasnya tetap kamu yang mengerjakan.",
    },
  ];
  const chips = $("finder-chips");
  const result = $("finder-result");
  $("finder-wa").addEventListener("click", needNumber);
  problems.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    b.textContent = p.label;
    b.className =
      "min-h-[48px] rounded-full border-2 border-navy bg-white px-6 text-base font-semibold transition hover:-translate-y-0.5 hover:border-amber aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white";
    b.addEventListener("click", () => {
      [...chips.children].forEach((c) =>
        c.setAttribute("aria-pressed", String(c === b)),
      );
      $("finder-service").textContent = p.service;
      $("finder-note").textContent = p.note;
      $("finder-wa").href = waUrl(
        `Halo Temanin IT, masalah saya: ${p.label.toLowerCase()}.\nSepertinya butuh: ${p.service}.`,
      );
      result.classList.remove("hidden");
      $("f-service").value = p.service;
    });
    chips.appendChild(b);
  });

  // 7. Filter layanan
  const filterBtns = document.querySelectorAll("[data-filter]");
  const cards = document.querySelectorAll("[data-cat]");
  filterBtns.forEach((btn) =>
    btn.addEventListener("click", () => {
      const f = btn.dataset.filter;
      filterBtns.forEach((b) =>
        b.setAttribute("aria-pressed", String(b === btn)),
      );
      cards.forEach((c) =>
        c.classList.toggle("hidden", f !== "all" && c.dataset.cat !== f),
      );
    }),
  );
  const serviceSelect = $("f-service");

  // 8. Menu aktif saat scroll dan animasi muncul
  const navLinks = document.querySelectorAll("[data-nav]");
  const spy = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((l) => {
          if (l.getAttribute("href") === `#${en.target.id}`)
            l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      }),
    { rootMargin: "-45% 0px -50% 0px" },
  );
  document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));

  const reveal = new IntersectionObserver(
    (entries) =>
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          reveal.unobserve(en.target);
        }
      }),
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

  // 9. Testimoni dengan foto, masalah, dan hasil (data dari testimonials.js)
  const list = Array.isArray(window.TESTIMONIALS) ? window.TESTIMONIALS : [];
  if (list.length) {
    $("testi-empty").classList.add("hidden");
    const slider = $("testi-slider");
    slider.classList.remove("hidden");
    let i = 0;
    let photos = [];
    const dots = $("testi-dots");
    const lightbox = $("lightbox");

    const showPhoto = (k) => {
      const ph = photos[k];
      const img = $("testi-photo");
      img.src = ph.src;
      img.alt = ph.alt || `Foto servis untuk ${list[i].name || "pelanggan"}`;
      $("testi-photo-label").textContent = ph.label || "";
      $("testi-photo-label").classList.toggle("hidden", !ph.label);
      [...$("testi-thumbs").children].forEach((t, n) =>
        t.setAttribute("aria-current", String(n === k)),
      );
    };

    const show = (n) => {
      i = (n + list.length) % list.length;
      const t = list[i];
      photos = Array.isArray(t.photos)
        ? t.photos.filter((p) => p && p.src)
        : [];
      $("testi-demo").classList.toggle("hidden", !t.demo);
      if (t.demo)
        console.warn(
          "Testimoni contoh masih aktif: ganti isi public/testimonials.js dengan data asli sebelum online.",
        );
      $("testi-media").classList.toggle("hidden", photos.length === 0);
      $("testi-grid").classList.toggle("md:grid-cols-2", photos.length > 0);
      $("testi-service").textContent = t.service || "";
      $("testi-service").classList.toggle("hidden", !t.service);
      $("testi-problem").textContent = t.problem || "";
      $("testi-problem-wrap").classList.toggle("hidden", !t.problem);
      $("testi-text").textContent = t.text || t.result || "";
      $("testi-name").textContent = t.name || "";
      $("testi-role").textContent = t.role || "";
      $("testi-avatar").textContent = (t.name || "?")
        .trim()
        .charAt(0)
        .toUpperCase();

      const thumbs = $("testi-thumbs");
      thumbs.textContent = "";
      thumbs.classList.toggle("hidden", photos.length < 2);
      photos.forEach((ph, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute(
          "aria-label",
          `Lihat foto ${k + 1}${ph.label ? `: ${ph.label}` : ""}`,
        );
        b.className =
          "h-16 w-20 flex-none overflow-hidden rounded-xl opacity-60 ring-2 ring-transparent transition aria-[current=true]:opacity-100 aria-[current=true]:ring-amber hover:opacity-100";
        const im = document.createElement("img");
        im.src = ph.src;
        im.alt = "";
        im.loading = "lazy";
        im.className = "h-full w-full object-cover";
        b.appendChild(im);
        b.addEventListener("click", () => showPhoto(k));
        thumbs.appendChild(b);
      });
      if (photos.length) showPhoto(0);
      [...dots.children].forEach((d, k) =>
        d.setAttribute("aria-current", String(k === i)),
      );
    };

    // Perbesar foto
    $("testi-photo-btn").addEventListener("click", () => {
      $("lightbox-img").src = $("testi-photo").src;
      $("lightbox-img").alt = $("testi-photo").alt;
      lightbox.showModal();
    });
    $("lightbox-close").addEventListener("click", () => lightbox.close());
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });

    list.forEach((_, k) => {
      const d = document.createElement("button");
      d.type = "button";
      d.setAttribute("aria-label", `Testimoni ${k + 1}`);
      d.className =
        "h-3 w-3 rounded-full bg-navy/25 transition-all aria-[current=true]:w-9 aria-[current=true]:bg-amber";
      d.addEventListener("click", () => show(k));
      dots.appendChild(d);
    });
    $("testi-prev").addEventListener("click", () => show(i - 1));
    $("testi-next").addEventListener("click", () => show(i + 1));
    if (list.length < 2)
      slider.querySelector("[data-testi-nav]").classList.add("hidden");
    show(0);
  }

  // 10. Form kontak -> draft pesan WhatsApp
  $("contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    if (needNumber(e)) return;
    const name = $("f-name").value.trim();
    const msg = $("f-msg").value.trim();
    const text =
      `Halo Temanin IT, saya ${name}.\nSaya butuh: ${serviceSelect.value}.` +
      (msg ? `\n\nDetail:\n${msg}` : "");
    window.open(waUrl(text), "_blank", "noopener");
  });

  // 11. Tahun di footer
  $("year").textContent = new Date().getFullYear();
})();
