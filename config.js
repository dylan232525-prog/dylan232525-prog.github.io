// ============================================================
//  网站所有内容都在这个文件里。改这里 = 改网站。
// ============================================================

window.SITE = {
  name: "Dylan Li",                       // ← 你的英文名
  role: "Automotive Photographer",
  location: "Los Angeles, CA",
  email: "dylan232525@gmail.com",           // ← 接收询价的邮箱
  instagram: "dylanontherunn",                 // ← 不带 @

  formspreeId: "xgaaqbea",   // Formspree 表单 ID(询价发到 dylan232525@gmail.com)。留空则改用 FormSubmit
  calLink: "dylanontherun/15min",   // Cal.com 预约链接(cal.com/ 后面的部分),联系页嵌入预约日历
  calendlyUrl: "",   // ← Calendly 链接(备用,有 calLink 时不用)

  heroImage: "images/hero.jpg",     // ← 首页大图,例如 "images/hero.jpg"。留空显示占位
  heroLine: "Your car, shot like a campaign.",

  intro:
    "I'm a Los Angeles–based automotive photographer working across LA and the Bay Area. " +
    "I shoot for private owners who want their car captured the way they see it, " +
    "for Turo hosts who need listings that stand out, " +
    "and for dealerships and brands that need images that sell — delivered fast.",

  aboutPhoto: "images/about-dylan.jpg",    // About 页你本人的照片

  // ---------- 首页 ----------
  // 项目聚焦:首页单独展示一个项目
  spotlight: {
    project: "maserati-grecale-sf",
    main: "images/grecale-01.jpg",
    thumbs: ["images/grecale-04.jpg", "images/grecale-05.jpg"],
    story: "One car, two bridges. A deep blue Grecale under the Golden Gate's steel arch at Fort Point, then out on the pier beneath the Bay Bridge — San Francisco's two icons in one set.",
  },

  ctaImage: "images/c8-04.jpg",   // 预约区的背景照片

  services: [
    { img: "images/bmw740i-02.jpg", title: "Private Owners", text: "Rolling shots, detail sets and location shoots for your car — from daily drivers to garage queens." },
    { img: "images/cle-05.jpg", title: "Dealers & Brands", text: "Inventory, launch and campaign imagery for dealerships, tuners and automotive brands." },
    { img: "images/supra-01.jpg", title: "Rolling Shots", text: "Car-to-car motion work on freeways, bridges and city streets — the car the way it looks moving." },
  ],

  process: [
    { step: "Inquiry", text: "Tell me about your car or project — dates, location and what the images are for." },
    { step: "Plan", text: "We hop on a quick call, lock in the concept, locations and timing, and I send a quote." },
    { step: "Shoot", text: "Golden hour, city streets, garage or track — I handle the logistics so you can enjoy the day." },
    { step: "Deliver", text: "Edited, high-resolution images in a private online gallery, typically within 5–7 days." },
  ],

  testimonials: [
    { quote: "Placeholder — paste a real client quote here. Short and specific works best.", who: "Client Name", what: "Porsche 911 owner" },
    { quote: "Placeholder — e.g. what it was like to work with you and how the photos were used.", who: "Client Name", what: "Dealership, Los Angeles" },
    { quote: "Placeholder — a Turo host or brand contact.", who: "Client Name", what: "Turo host" },
  ],

  // ---------------- 报价 Rates 页 ----------------
  // 改价格只改这里。offer 到 until 日期后自动隐藏。
  rates: {
    intro: "Photo & video for tint, ceramic, wrap & detail shops and dealerships.",
    offer: {
      title: "December Founding Offer",
      until: "2026-12-31",
      lines: [
        "Free test shoot before you sign: 1 vehicle for shops, 3 cars for dealerships.",
        "First 3 shops on a monthly plan: first month <b>$350</b> (reg. $450). Ends Dec 31, 2026.",
      ],
    },
    shops: {
      title: "For Shops", sub: "Tint · Ceramic · Wrap · Detail",
      plans: [
        { name: "Single Shoot", price: "$149", unit: "vehicle", items: ["15 edited photos", "1 before/after Reel (up to 30s)", "48-hour delivery", "No commitment"] },
        { name: "Monthly Starter", price: "$450", unit: "month", popular: true, items: ["4 vehicles per month", "4 Reels + 60 edited photos", "48-hour delivery", "3-month minimum"] },
        { name: "Monthly Premium", price: "$700", unit: "month", items: ["8 vehicles per month", "8 Reels + 120 edited photos", "Google Business photo uploads", "Priority booking", "3-month minimum"] },
      ],
    },
    dealers: {
      title: "For Dealerships", sub: "Inventory & social",
      rows: [
        { name: "Inventory Standard", desc: "25–30 photos · consistent angle set · 24-hour delivery", price: "$30", unit: "car" },
        { name: "Inventory Premium", desc: "40+ photos · 30–45s walkaround video", price: "$45", unit: "car" },
        { name: "Volume Rate", desc: "20+ cars per month · weekly scheduled lot visit · Standard package", price: "$25", unit: "car" },
        { name: "Hero Car Reel", desc: "Cinematic 30s Reel for a featured vehicle", price: "$120" },
      ],
    },
    addons: [
      { name: "Rush delivery", note: "Same or next day", price: "+$40" },
      { name: "Extra Reel", price: "$75" },
      { name: "Extra 10 photos", price: "$40" },
    ],
    terms: [
      "Monthly plans: first month paid at signing, then billed on the 1st",
      "Dealerships billed weekly",
      "2 rounds of edits included",
      "Licensed for your marketing; may appear in my portfolio",
      "Vehicles should be washed before the shoot",
      "One-time shoots: 50% deposit to book",
      "Book at least 48 hours ahead",
      "Rain? One free reschedule",
      "Payment: Zelle or Venmo",
      "No travel fee within 20 miles of Temple City",
      "Rates valid through Jan 31, 2027",
    ],
  },

  // ---------------- 作品项目 ----------------
  // category: "automotive" 或 "sports"
  // cover: 封面图; photos: 项目里的照片
  // 真实照片写法:横图 { src: "images/xxx.jpg", wide: true },竖图 { src: "images/xxx.jpg" }
  // 照片还没放进来时,写 { ph: "3/2" }(横)或 { ph: "4/5" }(竖)会显示占位框
  projects: [
    {
      slug: "corvette-c8-alameda", category: "automotive",
      title: "Corvette C8", subtitle: "Private owner · Turo host", location: "San Francisco, CA", year: 2026,
      summary: "A blacked-out C8 at golden hour on the old naval air station, with the USS Hornet as the backdrop.",
      cover: { src: "images/c8-02.jpg", wide: true, pos: "50% 72%" },   // pos = 首页大图裁切时对准车身的位置
      photos: [
        { src: "images/c8-04.jpg", wide: true },
        { src: "images/c8-03.jpg", wide: true },
        { src: "images/c8-07.jpg", wide: true },   // 大灯特写
        { src: "images/c8-01.jpg", wide: true },
        { src: "images/c8-02.jpg", wide: true },
        { src: "images/c8-05.jpg", wide: true },
        { src: "images/c8-06.jpg", wide: true },
      ],
    },
    {
      slug: "mercedes-cle-amg-sf", category: "automotive",
      title: "Mercedes CLE AMG", subtitle: "Private owner · Turo host", location: "San Francisco, CA", year: 2026,
      summary: "Top up, top down and into dusk — a CLE cabriolet on the waterfront under the Bay Bridge.",
      cover: { src: "images/cle-05.jpg", wide: true },
      photos: [
        { src: "images/cle-04.jpg", wide: true },
        { src: "images/cle-05.jpg", wide: true },
        { src: "images/cle-06.jpg", wide: true },
        { src: "images/cle-03.jpg", wide: true },
        { src: "images/cle-01.jpg", wide: true },
        { src: "images/cle-07.jpg", wide: true },
      ],
    },
    {
      slug: "temple-city-hoco-2025", category: "sports", hidden: true,   // 体育暂时隐藏,以后删掉 hidden 即可恢复
      title: "Homecoming Night", subtitle: "Athlete & family · Football", location: "Temple City High School", year: 2025,
      summary: "Temple City vs. South Pasadena under the lights — the 2025 homecoming game, shot for a player and his family.",
      cover: { src: "images/hoco25-02.jpg", pos: "50% 62%" },
      hero: { src: "images/hoco25-02.jpg", pos: "50% 52%" },
      banner: { src: "images/hoco25-02.jpg", pos: "50% 36%" },   // 首页体育横幅的裁切位置
      photos: [
        { src: "images/hoco25-01.jpg" },
        { src: "images/hoco25-02.jpg" },
        { src: "images/hoco25-03.jpg" },
        { src: "images/hoco25-04.jpg" },
        { src: "images/hoco25-05.jpg" },
        { src: "images/hoco25-06.jpg" },
      ],
    },
    {
      slug: "tesla-model-3-performance-la", category: "automotive",
      title: "Tesla Model 3", subtitle: "Private owner · Turo host", location: "Los Angeles, CA", year: 2026,
      summary: "Red under concrete — a Model 3 Performance lit in an empty underground garage after dark, then on the street beneath downtown's overpasses.",
      cover: { src: "images/tesla-04.jpg", wide: true },
      photos: [
        { src: "images/tesla-01.jpg", wide: true },
        { src: "images/tesla-02.jpg", wide: true },
        { src: "images/tesla-03.jpg", wide: true },
        { src: "images/tesla-04.jpg", wide: true },
        { src: "images/tesla-05.jpg", wide: true },
      ],
    },
    {
      slug: "maserati-grecale-sf", category: "automotive",
      title: "Maserati Grecale", subtitle: "Private owner · Turo host", location: "San Francisco, CA", year: 2026,
      summary: "Blue Grecale under the steel arch of the Golden Gate at Fort Point, then out on the pier beneath the Bay Bridge.",
      cover: { src: "images/grecale-01.jpg", wide: true },
      photos: [
        { src: "images/grecale-01.jpg", wide: true },
        { src: "images/grecale-04.jpg", wide: true },
        { src: "images/grecale-03.jpg", wide: true },
        { src: "images/grecale-02.jpg", wide: true },
        { src: "images/grecale-06.jpg", pair: true },   // pair: true = 竖图和下一张横图并排一行,等高不裁切
        { src: "images/grecale-05.jpg", wide: true },
      ],
    },
    {
      slug: "soccer-athlete", category: "sports", hidden: true,   // hidden: true = 暂时不在网站上显示
      title: "On the Pitch", subtitle: "Athlete portraits", location: "Carson, CA", year: 2025,
      summary: "Action and portrait set for a club athlete.",
      cover: { ph: "3/2" },
      photos: [{ ph: "4/5" }, { ph: "4/5" }, { ph: "3/2" }, { ph: "3/2" }],
    },
    {
      slug: "toyota-gr-rolling", category: "automotive",
      title: "Toyota GR", subtitle: "Private owners · Rolling shots", location: "Los Angeles, CA", year: 2026,
      summary: "A GR Supra and a GR86, car-to-car at blue hour — across the 6th Street Viaduct and out on the freeway.",
      cover: { src: "images/gr86-01.jpg", pos: "50% 57%" },   // pos = 竖图裁切时对准车身的位置
      photos: [
        { src: "images/supra-01.jpg" },
        { src: "images/supra-02.jpg" },
        { src: "images/gr86-01.jpg" },
        { src: "images/gr86-02.jpg" },
      ],
    },
    {
      slug: "bmw-740i-dtla", category: "automotive",
      title: "BMW 740i", subtitle: "Private owner · Turo host", location: "DTLA", year: 2026,
      summary: "Golden hour against the downtown skyline, then after dark in the garage — a full listing and social set for a Turo host's 740i.",
      cover: { src: "images/bmw740i-01.jpg", wide: true },
      photos: [
        { src: "images/bmw740i-02.jpg", wide: true },
        { src: "images/bmw740i-03.jpg", wide: true },
        { src: "images/bmw740i-01.jpg", wide: true },
        { src: "images/bmw740i-07.jpg" },
        { src: "images/bmw740i-05.jpg", wide: true },
        { src: "images/bmw740i-06.jpg", wide: true },
        { src: "images/bmw740i-04.jpg", wide: true },
      ],
    },
  ],
};
