(() => {
  const S = window.SITE;
  S.projects = S.projects.filter(p => !p.hidden);   // hidden: true 的项目暂不显示
  const page = document.body.dataset.page;
  const $ = (q, el = document) => el.querySelector(q);
  const app = $("#app");
  const CAT = { automotive: "Automotive", sports: "Sports" };

  // ---------- helpers ----------
  const media = (p, alt = "") =>
    p && p.src
      ? `<img src="${p.src}" alt="${alt}" loading="lazy"${p.pos ? ` style="object-position:${p.pos}"` : ""} />`
      : `<div class="ph" style="aspect-ratio:${(p && p.ph) || "3/2"}"></div>`;
  const projUrl = p => `project.html?p=${encodeURIComponent(p.slug)}`;

  const observe = sel => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(sel).forEach((el, i) => { el.style.transitionDelay = `${(i % 2) * 90}ms`; io.observe(el); });
  };

  const card = p => `
    <a class="card" href="${projUrl(p)}">
      <div class="media">${media(p.cover, p.title)}</div>
      <span class="tag">${CAT[p.category]}</span>
      <div class="info"><h3>${p.title}</h3><small>${p.subtitle} · ${p.location}</small></div>
    </a>`;

  // ---------- shell: nav + footer ----------
  const links = [["index.html", "Home", "home"], ["work.html", "Work", "work"], ["rates.html", "Rates", "rates"], ["about.html", "About", "about"]];
  document.body.insertAdjacentHTML("afterbegin", `
    <header class="nav ${page === "home" ? "" : "solid"}" id="nav">
      <div class="wrap">
        <a class="brand" href="index.html">${S.name}</a>
        <button class="burger" aria-label="Menu">☰</button>
        <nav>
          ${links.map(([h, t, k]) => `<a href="${h}" class="${page === k || (k === "work" && page === "project") ? "on" : ""}">${t}</a>`).join("")}
          <a href="contact.html" class="cta ${page === "contact" ? "on" : ""}">Book a Shoot</a>
        </nav>
      </div>
    </header>`);
  document.body.insertAdjacentHTML("beforeend", `
    <footer><div class="wrap">
      <span>© ${new Date().getFullYear()} ${S.name} — ${S.role}, ${S.location}</span>
      <span><a href="mailto:${S.email}">${S.email}</a>${S.instagram ? ` · <a href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">Instagram</a>` : ""}</span>
    </div></footer>`);
  const nav = $("#nav");
  $(".burger").onclick = () => nav.classList.toggle("menu");
  if (page === "home") {
    const f = () => nav.classList.toggle("solid", scrollY > 60);
    addEventListener("scroll", f, { passive: true }); f();
  }

  // ---------- pages ----------
  const ctaBand = `
    <section class="band reveal${S.ctaImage ? " photo" : ""}">${S.ctaImage ? `<img class="band-bg" src="${S.ctaImage}" alt="" loading="lazy" />` : ""}<div class="wrap">
      <span class="eyebrow">Book a shoot</span>
      <h2>Got a car worth shooting?</h2>
      <p>Tell me what you have in mind — I'll get back to you within 24 hours.</p>
      <a class="btn solid" href="contact.html">Start an Inquiry →</a>
    </div></section>`;

  const quotes = () => `
    <section><div class="wrap">
      <div class="head"><h2>Kind words</h2></div>
      <div class="quotes">${S.testimonials.map(t => `
        <div class="quote reveal"><p>${t.quote}</p><b>${t.who}</b><span>${t.what}</span></div>`).join("")}</div>
    </div></section>`;

  const steps = () => `
    <div class="steps">${S.process.map(s => `<div class="step reveal"><h3>${s.step}</h3><p>${s.text}</p></div>`).join("")}</div>`;

  // 首页项目聚焦
  const spotlight = () => {
    const sp = S.spotlight, p = sp && S.projects.find(x => x.slug === sp.project);
    if (!p) return "";
    return `
        <section style="padding-top:0"><div class="wrap">
          <div class="spot">
            <a class="spot-main reveal" href="${projUrl(p)}"><img src="${sp.main}" alt="${p.title}" loading="lazy" /></a>
            <div class="spot-side reveal">
              <span class="eyebrow">Spotlight</span>
              <h2>${p.title}</h2>
              <p>${sp.story}</p>
              <small>${p.subtitle} · ${p.location}</small>
              <div class="spot-thumbs">${(sp.thumbs || []).map(t => `<a href="${projUrl(p)}"><img src="${t}" alt="" loading="lazy" /></a>`).join("")}</div>
              <a class="link-arrow" href="${projUrl(p)}">View project →</a>
            </div>
          </div>
        </div></section>`;
  };

  const pages = {
    home() {
      document.title = `${S.name} — ${S.role} | ${S.location}`;
      const featured = (c, n) => S.projects.filter(p => p.category === c).slice(0, n).map(card).join("");
      // 开场动画:从站外进来(或刷新)时播放;站内点回首页不播。网址加 ?intro 可强制播放
      const internal = document.referrer && new URL(document.referrer).origin === location.origin;
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce && (!internal || location.search.includes("intro"))) document.documentElement.classList.add("intro");
      let li = 0;
      const letters = S.name.split(" ").map(w => `<span class="word">${[...w].map(ch => `<span class="ch"><i style="--i:${li++}">${ch}</i></span>`).join("")}</span>`).join(" ");
      app.innerHTML = `
        <section class="hero" style="padding:0">
          <div class="media">${S.heroImage ? `<img src="${S.heroImage}" alt="" />` : `<div class="ph"></div>`}</div>
          <div class="veil"></div>
          <div class="scroll-cue" aria-hidden="true"><span><em>Scroll</em><b></b></span></div>
          <div class="wrap">
            <div>
              <span class="eyebrow">${S.role} · ${S.location}</span>
              <h1 aria-label="${S.name}">${letters}</h1>
              <p class="line">${S.heroLine}</p>
            </div>
            <div class="actions"><a class="btn" href="work.html">View Work</a><a class="btn solid" href="contact.html">Book a Shoot</a></div>
          </div>
        </section>

        <section><div class="wrap">
          <div class="head"><div><span class="eyebrow">Selected</span><h2>Recent Work</h2></div><a class="link-arrow" href="work.html">All work →</a></div>
          <div class="cards feature">${S.projects.filter(p => p.category === "automotive").slice(0, 5).map(card).join("")}</div>
        </div></section>

        ${spotlight()}

        <section style="padding-top:0"><div class="wrap">
          <div class="head"><div><span class="eyebrow">Services</span><h2>What I shoot</h2></div></div>
          <div class="svc-grid">${S.services.map((s, i) => `
            <div class="svc reveal">
              ${s.img ? `<img src="${s.img}" alt="" loading="lazy" />` : ""}
              <div class="svc-text"><span class="n">0${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></div>
            </div>`).join("")}</div>
        </div></section>

        <section style="padding-top:0"><div class="wrap">
          <div class="head"><div><span class="eyebrow">Process</span><h2>How it works</h2></div></div>
          ${steps()}
        </div></section>

        ${ctaBand}`;   // Kind words 暂时不显示,有真实评价后加回 ${quotes()}
    },

    work() {
      document.title = `Work — ${S.name}`;
      const cats = Object.keys(CAT).filter(c => S.projects.some(p => p.category === c));   // 只显示有作品的分类
      app.innerHTML = `
        <div class="wrap page-top"><span class="eyebrow">Portfolio</span><h1>Work</h1></div>
        <section style="padding-top:20px"><div class="wrap">
          <div class="head" style="margin-bottom:30px">
            ${cats.length > 1 ? `<div class="filters">
              <button data-f="all">All</button>${cats.map(c => `<button data-f="${c}">${CAT[c]}</button>`).join("")}
            </div>` : "<div></div>"}
            <span class="muted" id="count"></span>
          </div>
          <div class="cards" id="cards"></div>
        </div></section>
        ${ctaBand}`;
      const render = f => {
        const list = S.projects.filter(p => f === "all" || p.category === f);
        $("#cards").innerHTML = list.map(card).join("");
        $("#count").textContent = `${list.length} project${list.length === 1 ? "" : "s"}`;
        document.querySelectorAll(".filters button").forEach(b => b.classList.toggle("on", b.dataset.f === f));
        observe(".card");
      };
      if ($(".filters")) $(".filters").onclick = e => { const b = e.target.closest("button"); if (b) { history.replaceState(null, "", b.dataset.f === "all" ? "work.html" : "#" + b.dataset.f); render(b.dataset.f); } };
      render(cats.includes(location.hash.slice(1)) ? location.hash.slice(1) : "all");
    },

    project() {
      const slug = new URLSearchParams(location.search).get("p");
      const i = Math.max(0, S.projects.findIndex(p => p.slug === slug));
      const p = S.projects[i];
      const prev = S.projects[(i - 1 + S.projects.length) % S.projects.length];
      const next = S.projects[(i + 1) % S.projects.length];
      document.title = `${p.title} — ${S.name}`;
      const isWide = ph => ph.ph ? ph.ph === "3/2" || ph.ph === "16/9" : ph.wide;
      // portraits sit in pairs; a portrait without a partner is centered on its own row
      const layout = []; let open = -1;
      const inPair = k => p.photos[k].pair || (k > 0 && p.photos[k - 1].pair);
      p.photos.forEach((ph, k) => {
        if (isWide(ph) || inPair(k)) { if (open >= 0) { layout[open] = "solo"; open = -1; } layout[k] = "wide"; }
        else if (open >= 0) { layout[k] = ""; open = -1; } else { layout[k] = ""; open = k; }
      });
      if (open >= 0) layout[open] = "solo";
      app.innerHTML = `
        <div class="proj-hero"><div class="media">${media(p.hero || p.cover, p.title)}</div></div>
        <div class="wrap">
          <div class="proj-meta">
            <div><span class="eyebrow">${CAT[p.category]}</span><h1>${p.title}</h1></div>
            <div><p>${p.summary}</p>
              <div class="facts">
                <div><small>Client</small>${p.subtitle}</div>
                <div><small>Location</small>${p.location}</div>
                <div><small>Year</small>${p.year}</div>
              </div>
            </div>
          </div>
          <div class="gallery">${p.photos.map((ph, k) => {
            const cell = (x, i, extra = "") => `<div class="g ${extra}" data-k="${i}" ${x.ph ? `style="aspect-ratio:${x.ph}"` : ""}>${media(x, `${p.title} ${i + 1}`)}</div>`;
            const ratio = x => x.ratio || (isWide(x) ? 1.5 : 2 / 3);
            if (k > 0 && p.photos[k - 1].pair) return "";
            if (ph.pair && p.photos[k + 1]) {
              const nx = p.photos[k + 1];
              return `<div class="duo"><div class="duo-cell" style="--r:${ratio(ph)}">${cell(ph, k)}</div><div class="duo-cell" style="--r:${ratio(nx)}">${cell(nx, k + 1)}</div></div>`;
            }
            return cell(ph, k, layout[k]);
          }).join("")}
          </div>
          <div class="proj-nav">
            <a href="${projUrl(prev)}"><small>← Previous</small><span>${prev.title}</span></a>
            <a href="${projUrl(next)}"><small>Next →</small><span>${next.title}</span></a>
          </div>
        </div>
        <div style="height:60px"></div>
        ${ctaBand}`;
      observe(".g");
      lightbox(p.photos);
    },

    about() {
      document.title = `About — ${S.name}`;
      app.innerHTML = `
        <div class="wrap page-top"><span class="eyebrow">About</span><h1>${S.name}</h1></div>
        <section style="padding-top:30px"><div class="wrap about-grid">
          <div class="media reveal">${S.aboutPhoto ? `<img src="${S.aboutPhoto}" alt="${S.name}" />` : `<div class="ph" style="height:100%"></div>`}</div>
          <div class="reveal">
            <p>${S.intro}</p>
            <div class="services" style="grid-template-columns:1fr">${S.services.map((s, i) => `
              <div class="service" style="border-right:0;border-bottom:1px solid var(--line);padding:22px 0"><span class="n">0${i + 1}</span><h3>${s.title}</h3><p>${s.text}</p></div>`).join("")}</div>
          </div>
        </div></section>
        <section style="padding-top:0"><div class="wrap">
          <div class="head"><div><span class="eyebrow">How it works</span><h2>From inquiry to delivery</h2></div></div>
          ${steps()}
        </div></section>
        ${ctaBand}`;   // Kind words 暂时不显示,有真实评价后加回 ${quotes()}
    },

    rates() {
      const R = S.rates;
      document.title = `Rates — ${S.name}`;
      const offerOn = R.offer && new Date() <= new Date(R.offer.until + "T23:59:59");
      const unit = u => u ? `<span class="unit">/ ${u}</span>` : "";
      const head = (n, t, sub) => `<div class="rate-head"><span class="num">${n}</span><h2>${t}</h2>${sub ? `<span class="sub">${sub}</span>` : ""}</div>`;
      app.innerHTML = `
        <div class="wrap page-top"><span class="eyebrow">Rates · ${S.location}</span><h1>Rates</h1>
          <p>${R.intro}</p></div>
        <section class="rates" style="padding-top:20px"><div class="wrap">
          ${offerOn ? `<div class="offer reveal"><h3>${R.offer.title}</h3>${R.offer.lines.map(l => `<p>${l}</p>`).join("")}</div>` : ""}

          ${head("01", R.shops.title, R.shops.sub)}
          <div class="plans">${R.shops.plans.map(p => `
            <div class="plan reveal${p.popular ? " pop" : ""}">
              ${p.popular ? `<span class="badge">Popular</span>` : ""}
              <h3>${p.name}</h3>
              <div class="price">${p.price}${unit(p.unit)}</div>
              <ul>${p.items.map(i => `<li>${i}</li>`).join("")}</ul>
            </div>`).join("")}
          </div>

          ${head("02", R.dealers.title, R.dealers.sub)}
          <div class="rate-rows">${R.dealers.rows.map(r => `
            <div class="rate-row reveal"><div><h3>${r.name}</h3><p>${r.desc}</p></div><div class="price">${r.price}${unit(r.unit)}</div></div>`).join("")}
          </div>

          ${head("03", "Add-ons")}
          <div class="addons">${R.addons.map(a => `
            <div class="addon reveal"><div><b>${a.name}</b>${a.note ? `<small>${a.note}</small>` : ""}</div><span>${a.price}</span></div>`).join("")}
          </div>

          <div class="terms reveal"><h3>Terms</h3><ul>${R.terms.map(t => `<li>${t}</li>`).join("")}</ul></div>

          <div class="rate-cta reveal">
            <div><h3>Try a free test shoot first</h3><p>Private owner or something custom? Get in touch for a quote.</p></div>
            <div class="actions"><a class="btn solid" href="contact.html">Book a Shoot →</a>${S.instagram ? `<a class="btn" href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">DM on Instagram</a>` : ""}</div>
          </div>
        </div></section>`;
    },

    contact() {
      document.title = `Book a Shoot — ${S.name}`;
      app.innerHTML = `
        <div class="wrap page-top"><span class="eyebrow">Book a shoot</span><h1>Let's talk</h1>
          <p>Fill in a few details and I'll reply within 24 hours with ideas and a quote — or grab a quick call below.</p></div>
        <section style="padding-top:30px"><div class="wrap contact-grid">
          <form class="form" id="form">
            <div class="row">
              <label>Name<input name="name" required /></label>
              <label>Email<input name="email" type="email" required /></label>
            </div>
            <div class="row">
              <label>Shoot type
                <select name="type" required>
                  <option value="">Select…</option>
                  <option>Private car shoot</option>
                  <option>Tint / wrap / detail shop</option>
                  <option>Dealership / brand</option>
                  <option>Rolling shots</option>
                  <option>Turo / rental listing</option>
                  <option>Other</option>
                </select>
              </label>
              <label>Phone (optional)<input name="phone" type="tel" /></label>
            </div>
            <div class="row">
              <label>Car<input name="subject" placeholder="e.g. 2024 911 GT3" /></label>
              <label>Preferred date<input name="date" type="date" /></label>
            </div>
            <label>Budget
              <select name="budget">
                <option value="">Prefer not to say</option>
                <option>Under $500</option>
                <option>$500 – $1,000</option>
                <option>$1,000 – $2,500</option>
                <option>$2,500+</option>
              </select>
            </label>
            <label>Tell me more<textarea name="message" rows="5" required placeholder="Location ideas, how you'll use the photos, anything else…"></textarea></label>
            <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off" />
            <button class="btn solid" type="submit">Send Inquiry →</button>
            <p class="form-note" id="note"></p>
          </form>

          <div class="side">
            <div class="box">
              <h3>Prefer to talk first?</h3>
              <p>Book a free 15-minute call to go over your idea, dates and pricing.</p>
              <div id="cal">${S.calLink ? `<div id="cal-inline" class="cal-inline"></div>` : S.calendlyUrl
                ? `<div class="calendly-inline-widget" data-url="${S.calendlyUrl}?hide_gdpr_banner=1&background_color=121214&text_color=f3f1ec&primary_color=e3a548"></div>`
                : `<div class="cal-ph">Calendly booking calendar appears here once connected.</div>`}</div>
            </div>
            <div class="box direct">
              <h3>Direct</h3>
              <a href="mailto:${S.email}">${S.email}</a>
              ${S.instagram ? `<a href="https://instagram.com/${S.instagram}" target="_blank" rel="noopener">@${S.instagram}</a>` : ""}
              <a>${S.location}</a>
            </div>
          </div>
        </div></section>`;

      if (S.calLink) {
        // Cal.com 官方嵌入代码
        (function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); } else p(cal, ar); return; } p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
        Cal("init", { origin: "https://cal.com" });
        Cal("inline", { elementOrSelector: "#cal-inline", calLink: S.calLink, config: { theme: "dark", layout: "month_view" } });
        Cal("ui", { theme: "dark", cssVarsPerTheme: { dark: { "cal-brand": "#e3a548" } }, hideEventTypeDetails: true, layout: "month_view" });
      } else if (S.calendlyUrl) {
        const s = document.createElement("script");
        s.src = "https://assets.calendly.com/assets/external/widget.js"; s.async = true;
        document.body.appendChild(s);
      }

      const form = $("#form"), note = $("#note");
      form.addEventListener("submit", async e => {
        e.preventDefault();
        const data = new FormData(form);
        if (data.get("_gotcha")) return;
        const btn = form.querySelector("button[type=submit]");
        const fields = {
          Name: data.get("name"), Email: data.get("email"), "Shoot type": data.get("type"),
          Phone: data.get("phone") || "-", Car: data.get("subject") || "-",
          "Preferred date": data.get("date") || "-", Budget: data.get("budget") || "-", Message: data.get("message"),
        };
        const subject = `New shoot inquiry — ${data.get("type")} — ${data.get("name")}`;
        // Send straight from the page — the client never has to open an email app
        const endpoint = S.formspreeId ? `https://formspree.io/f/${S.formspreeId}` : `https://formsubmit.co/ajax/${S.email}`;
        const payload = S.formspreeId
          ? { ...fields, _subject: subject, _replyto: data.get("email") }
          : { ...fields, _subject: subject, _replyto: data.get("email"), _template: "table", _captcha: "false" };
        note.className = "form-note"; note.textContent = "Sending…"; btn.disabled = true;
        try {
          const r = await fetch(endpoint, { signal: AbortSignal.timeout(12000), method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload) });
          const j = await r.json().catch(() => ({}));
          if (!r.ok || j.success === "false" || j.success === false) throw 0;
          form.reset(); note.className = "form-note ok"; note.textContent = "Thanks! Your inquiry is in — I'll reply within 24 hours.";
        } catch {
          note.className = "form-note err";
          note.innerHTML = `Something went wrong. Please email me directly at <a href="mailto:${S.email}" style="text-decoration:underline">${S.email}</a>.`;
        } finally { btn.disabled = false; }
      });
    },
  };

  // ---------- lightbox ----------
  function lightbox(photos) {
    document.body.insertAdjacentHTML("beforeend", `
      <div class="lightbox" id="lb" aria-hidden="true">
        <button class="lb-close" aria-label="Close">×</button>
        <button class="lb-prev" aria-label="Previous">‹</button>
        <div class="stage" id="stage"></div>
        <button class="lb-next" aria-label="Next">›</button>
        <div class="count" id="lbCount"></div>
      </div>`);
    const lb = $("#lb"); let idx = 0;
    const show = i => { idx = (i + photos.length) % photos.length; $("#stage").innerHTML = media(photos[idx]); $("#lbCount").textContent = `${idx + 1} / ${photos.length}`; };
    const open = i => { show(i); lb.classList.add("open"); document.body.style.overflow = "hidden"; };
    const close = () => { lb.classList.remove("open"); document.body.style.overflow = ""; };
    document.querySelectorAll(".g").forEach(g => g.onclick = () => open(+g.dataset.k));
    $(".lb-close").onclick = close; $(".lb-prev").onclick = () => show(idx - 1); $(".lb-next").onclick = () => show(idx + 1);
    lb.onclick = e => { if (e.target === lb || e.target.id === "stage") close(); };
    addEventListener("keydown", e => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close(); if (e.key === "ArrowRight") show(idx + 1); if (e.key === "ArrowLeft") show(idx - 1);
    });
    let sx = 0;
    lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(idx + (d < 0 ? 1 : -1)); });
  }

  pages[page]();

  // 首页大图视差:背景比文字滑得慢,名字和按钮随滚动淡出
  const hero = $(".hero");
  if (hero && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const m = $(".media", hero), w = $(".wrap", hero), cue = $(".scroll-cue", hero);
    let ticking = false;
    const update = () => {
      ticking = false;
      const y = scrollY, h = hero.offsetHeight;
      if (y > h) return;
      m.style.transform = `translate3d(0, ${y * 0.35}px, 0)`;
      w.style.opacity = Math.max(0, 1 - y / (h * 0.5));
      w.style.transform = `translate3d(0, ${y * -0.12}px, 0)`;
      if (cue) cue.style.opacity = Math.max(0, 1 - y / 120);
    };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  observe(".card");
  observe(".reveal");
})();
