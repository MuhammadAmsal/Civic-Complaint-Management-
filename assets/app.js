/* Karachi Awaaz — shared behaviour: icons, English/Urdu switch, theme, map, page demos.
   Everything here is front-end only. Sample data is clearly sample data. */
(function () {
  "use strict";

  /* ---------- storage helpers (may throw in private windows) ---------- */
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- icons ---------- */
  var ICONS = {
    drain: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M8 6v12M12 6v12M16 6v12"/>',
    water: '<path d="M12 3c3.5 4.2 6 7 6 10.2A6 6 0 0 1 6 13.2C6 10 8.5 7.2 12 3z"/>',
    flame: '<path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.2.8 2 1.6 2.4C10.2 8.2 10.6 5.6 12 3z"/>',
    bolt: '<path d="M13 2 5 13.5h6L10 22l8-11.5h-6z"/>',
    trash: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/>',
    road: '<path d="M8 3 4 21M16 3l4 18M12 5v3M12 11v3M12 17v3"/>',
    lamp: '<path d="M7 21h10M12 21V10"/><path d="M5 10h14l-2-6H7z"/>',
    traffic: '<rect x="8" y="2.5" width="8" height="19" rx="3"/><circle cx="12" cy="7.5" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="12" cy="16.5" r="1.4"/>',
    warn: '<path d="M12 3 2.5 20h19z"/><path d="M12 10v4M12 17v.5"/>',
    park: '<path d="M12 21v-6"/><path d="M12 15c-4 0-6-2.5-6-5.5S8.5 4 12 3c3.5 1 6 3.5 6 6.5S16 15 12 15z"/>',
    dots: '<circle cx="6" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="18" cy="12" r="1.5"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    camera: '<path d="M4 8h3l1.5-2.5h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 21h4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    okc: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.5 4-6 8-6s7 1.5 8 6"/>',
    home: '<path d="M3 11 12 3l9 8v10h-6v-6H9v6H3z"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
    chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
    logout: '<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    thumb: '<path d="M7 11v9H4v-9zM7 11l4-8c1.5 0 2.500 1 2.200 2.600L12.700 9H19a2 2 0 0 1 2 2.300l-1.200 6.500A2 2 0 0 1 17.800 19H7"/>',
    shield: '<path d="M12 3 4.500 6v6c0 4.500 3 7.500 7.500 9 4.500-1.500 7.500-4.500 7.500-9V6z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
    moon: '<path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M19 5l-1.500 1.500M6.500 17.500 5 19"/>',
    phone: '<path d="M6 3h4l1.500 5-2.500 1.500a11 11 0 0 0 5.500 5.500L16 12.500l5 1.500v4a2 2 0 0 1-2 2A16 16 0 0 1 4 5a2 2 0 0 1 2-2z"/>',
    rain: '<path d="M7 15a4.500 4.500 0 0 1 .5-9 6 6 0 0 1 11 2A3.500 3.500 0 0 1 17.500 15z"/><path d="M8 18l-1 3M12 18l-1 3M16 18l-1 3"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    filter: '<path d="M4 5h16l-6 8v6l-4-2v-4z"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    merge: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.500"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    building: '<path d="M4 21V4h10v17M14 9h6v12M8 8h2M8 12h2M8 16h2M17 13h.01M17 17h.01M3 21h18"/>',
    users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20c.8-4 3.200-5.500 6.500-5.500s5.700 1.500 6.500 5.500M16 5a3.500 3.500 0 0 1 0 6.500M18 14.700c2 .7 3.200 2.300 3.500 5.300"/>',
    megaphone: '<path d="M3 10v4h4l8 5V5L7 10zM18 9a4 4 0 0 1 0 6"/>',
    star: '<path d="m12 3 2.700 5.600 6.100.900-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.900z"/>',
    eye: '<path d="M2 12s3.500-7 10-7 10 7 10 7-3.500 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
  };
  function icon(name) {
    return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || ICONS.dots) + '</svg>';
  }
  function paintIcons(root) {
    (root || document).querySelectorAll("i[data-i]").forEach(function (el) {
      var wrap = document.createElement("span");
      wrap.style.display = "contents";
      wrap.innerHTML = icon(el.getAttribute("data-i"));
      el.replaceWith(wrap.firstChild);
    });
  }

  /* ---------- language: English <-> Urdu ---------- */
  var UR = window.UR_DICT || {};
  var lang = "en";
  function T(s) { return lang === "ur" && UR[s] ? UR[s] : s; }
  window.T = T;
  function applyLang(l) {
    lang = l;
    var html = document.documentElement;
    html.lang = l; html.dir = l === "ur" ? "rtl" : "ltr";
    document.querySelectorAll("[data-t]").forEach(function (el) {
      if (!el.dataset.en) el.dataset.en = el.textContent.trim();
      el.textContent = l === "ur" && UR[el.dataset.en] ? UR[el.dataset.en] : el.dataset.en;
    });
    ["placeholder", "aria-label", "title"].forEach(function (attr) {
      document.querySelectorAll("[data-t-" + attr + "]").forEach(function (el) {
        var k = "data-en-" + attr;
        if (!el.hasAttribute(k)) el.setAttribute(k, el.getAttribute(attr) || "");
        var en = el.getAttribute(k);
        el.setAttribute(attr, l === "ur" && UR[en] ? UR[en] : en);
      });
    });
    var lb = document.getElementById("langBtn");
    if (lb) lb.querySelector("span").textContent = l === "ur" ? "English" : "اردو";
    store.set("ka-lang", l);
    document.dispatchEvent(new CustomEvent("langchange", { detail: l }));
  }

  /* ---------- theme ---------- */
  function applyTheme(t) {
    if (t) document.documentElement.setAttribute("data-theme", t);
    store.set("ka-theme", t || "");
    var b = document.getElementById("themeBtn");
    if (b) b.innerHTML = icon((t || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "sun" : "moon");
  }

  /* ---------- toast ---------- */
  function toast(msg) {
    var el = document.createElement("div");
    el.className = "toast"; el.setAttribute("role", "status"); el.textContent = T(msg);
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2600);
  }
  window.toast = toast;

  /* ---------- Karachi schematic map (no tiles, so it works offline) ---------- */
  var AREAS = [
    { n: "Baldia", x: 78, y: 255 }, { n: "SITE", x: 150, y: 212 }, { n: "Orangi", x: 118, y: 148 },
    { n: "Lyari", x: 178, y: 288 }, { n: "Saddar", x: 240, y: 296 }, { n: "Clifton", x: 262, y: 328 },
    { n: "DHA", x: 340, y: 336 }, { n: "North Nazimabad", x: 240, y: 150 }, { n: "Gulshan-e-Iqbal", x: 335, y: 210 },
    { n: "Gulistan-e-Johar", x: 398, y: 242 }, { n: "Korangi", x: 456, y: 302 }, { n: "Landhi", x: 530, y: 268 },
    { n: "Malir", x: 478, y: 196 }
  ];
  window.KARACHI_AREAS = AREAS.map(function (a) { return a.n; });
  function nearestArea(x, y) {
    var best = AREAS[0], d = 1e9;
    AREAS.forEach(function (a) { var k = (a.x - x) * (a.x - x) + (a.y - y) * (a.y - y); if (k < d) { d = k; best = a; } });
    return best.n;
  }
  function renderMap(el, opts) {
    opts = opts || {};
    var ns = "http://www.w3.org/2000/svg";
    var s = '<svg viewBox="0 0 600 400" role="img" aria-label="' + T("Schematic map of Karachi") + '">' +
      '<defs><radialGradient id="hg-' + el.id + '"><stop offset="0" stop-color="#D6453D" stop-opacity=".75"/><stop offset=".55" stop-color="#F4A300" stop-opacity=".35"/><stop offset="1" stop-color="#F4A300" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="600" height="400" class="land" style="stroke:none"/>' +
      '<path class="sea" d="M0 332 C80 312 120 352 200 342 C260 334 300 362 360 352 C440 338 500 300 600 312 L600 400 L0 400Z"/>' +
      '<text class="sea-label" x="60" y="382">' + T("Arabian Sea") + '</text>';
    AREAS.forEach(function (a) { s += '<text class="area" x="' + a.x + '" y="' + a.y + '" text-anchor="middle">' + T(a.n) + '</text>'; });
    (opts.heat || []).forEach(function (h) { s += '<circle cx="' + h[0] + '" cy="' + h[1] + '" r="' + (26 + h[2] * 4) + '" fill="url(#hg-' + el.id + ')"/>'; });
    s += '<g id="pins-' + el.id + '">';
    (opts.pins || []).forEach(function (p) { s += pinSvg(p[0], p[1]); });
    s += '</g></svg><span class="kmap-note">' + T("Schematic map, not to scale") + '</span>';
    el.innerHTML = s;
    if (opts.picker) {
      el.classList.add("picker");
      el.addEventListener("click", function (e) {
        var svg = el.querySelector("svg"), r = svg.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width * 600, y = (e.clientY - r.top) / r.height * 400;
        if (y > 330 + Math.sin(x / 40) * 8 && y > 340) { toast("That point is in the sea. Pick a spot on land."); return; }
        el.querySelector("#pins-" + el.id).innerHTML = pinSvg(x, y);
        opts.picker(nearestArea(x, y), x, y);
      });
    }
  }
  function pinSvg(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle class="pin-ring" r="10"/><circle class="pin-dot" r="7"/></g>';
  }
  window.renderMap = renderMap;

  /* ---------- shared category data ---------- */
  var CATS = [
    { k: "sewer", i: "drain", n: "Sewerage and drainage", d: "KWSC or district municipal corporation", sla: "48 hours", subs: ["Overflowing manhole", "Blocked drain", "Open manhole", "Stormwater clogging"], crit: "Open manhole" },
    { k: "water", i: "water", n: "Water supply", d: "KWSC", sla: "72 hours", subs: ["No water supply", "Low pressure", "Contaminated water", "Pipe leakage"] },
    { k: "power", i: "bolt", n: "Electricity", d: "K-Electric", sla: "24 hours", subs: ["Power outage", "Hanging or sparking wire", "Damaged pole", "Transformer fault"], crit: "Hanging or sparking wire" },
    { k: "gas", i: "flame", n: "Gas", d: "SSGC", sla: "48 hours", subs: ["Low pressure", "No gas supply", "Gas leakage"], crit: "Gas leakage" },
    { k: "garbage", i: "trash", n: "Garbage and sanitation", d: "SSWMB or district municipal corporation", sla: "48 hours", subs: ["Uncollected waste", "Burning garbage", "Dead animal", "Overflowing bin"] },
    { k: "road", i: "road", n: "Roads and footpaths", d: "KMC or district municipal corporation", sla: "7 days", subs: ["Pothole", "Broken road", "Missing manhole cover", "Encroachment"] },
    { k: "light", i: "lamp", n: "Streetlights", d: "KMC or district municipal corporation", sla: "5 days", subs: ["Light not working", "Flickering light", "Damaged pole"] },
    { k: "traffic", i: "traffic", n: "Traffic", d: "Traffic Police", sla: "5 days", subs: ["Signal fault", "Illegal parking", "Congestion hotspot", "Missing signage"] },
    { k: "hazard", i: "warn", n: "Public safety hazards", d: "KMC or relevant district", sla: "6 hours", subs: ["Fallen tree", "Dangerous building", "Open nullah"], crit: "Open nullah" },
    { k: "park", i: "park", n: "Parks and public spaces", d: "KMC parks department", sla: "14 days", subs: ["Damaged equipment", "Encroachment", "Poor maintenance"] },
    { k: "other", i: "dots", n: "Something else", d: "Admin team sorts it to the right department", sla: "Set after review", subs: ["Other problem"], wide: true }
  ];
  window.CATS = CATS;

  /* ---------- page: shared chrome ---------- */
  function chrome() {
    paintIcons();
    var page = document.body.dataset.page;
    document.querySelectorAll("[data-nav]").forEach(function (a) { if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); });
    var mb = document.querySelector(".menu-btn"), nav = document.querySelector(".nav");
    if (mb && nav) mb.addEventListener("click", function () { var o = nav.classList.toggle("open"); mb.setAttribute("aria-expanded", o); });
    var st = document.querySelector(".side-toggle"), side = document.querySelector(".side"), scrim = document.querySelector(".scrim");
    if (st && side) {
      var close = function () { side.classList.remove("open"); scrim && scrim.classList.remove("show"); };
      st.addEventListener("click", function () { side.classList.add("open"); scrim && scrim.classList.add("show"); });
      scrim && scrim.addEventListener("click", close);
    }
    var lb = document.getElementById("langBtn");
    if (lb) lb.addEventListener("click", function () { applyLang(lang === "ur" ? "en" : "ur"); });
    var tb = document.getElementById("themeBtn");
    var saved = store.get("ka-theme");
    if (saved) document.documentElement.setAttribute("data-theme", saved);
    if (tb) { applyTheme(saved || ""); tb.addEventListener("click", function () {
      var cur = document.documentElement.getAttribute("data-theme") || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
      applyTheme(cur === "dark" ? "light" : "dark"); }); }
    applyLang(store.get("ka-lang") === "ur" ? "ur" : "en");
    var mon = document.getElementById("monsoonBanner");
    if (mon && store.get("ka-monsoon") === "1") mon.classList.add("on");
  }

  /* ---------- page: home (category tiles) ---------- */
  function pageHome() {
    var g = document.getElementById("catGrid");
    CATS.forEach(function (c) {
      var a = document.createElement("a");
      a.className = "cat-tile" + (c.wide ? " wide" : ""); a.href = "report.html?cat=" + c.k;
      a.innerHTML = '<span class="cat-ico">' + icon(c.i) + '</span><span><span class="name" data-t>' + c.n + '</span><br><span class="who" data-t>' + c.d + '</span></span>';
      g.appendChild(a);
    });
    renderMap(document.getElementById("homeMap"), { heat: [[120, 150, 4], [180, 288, 5], [456, 302, 3], [335, 210, 2]], pins: [[178, 290], [240, 150], [330, 215], [118, 150]] });
  }

  /* ---------- page: report ---------- */
  function pageReport() {
    var state = { cat: null, sub: "", area: "", files: 0 };
    var grid = document.getElementById("catGrid"), subSel = document.getElementById("sub"), areaSel = document.getElementById("area");
    var nearbyBox = document.getElementById("nearby"), crit = document.getElementById("critNote");
    CATS.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "cat-tile" + (c.wide ? " wide" : ""); b.dataset.k = c.k; b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<span class="cat-ico">' + icon(c.i) + '</span><span class="name" data-t>' + c.n + '</span>';
      b.addEventListener("click", function () { choose(c.k); });
      grid.appendChild(b);
    });
    AREAS.forEach(function (a) { var o = document.createElement("option"); o.value = a.n; o.dataset.t = ""; o.textContent = a.n; areaSel.appendChild(o); });
    function choose(k) {
      state.cat = CATS.filter(function (c) { return c.k === k; })[0];
      grid.querySelectorAll(".cat-tile").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.k === k); });
      subSel.innerHTML = "";
      state.cat.subs.forEach(function (s) { var o = document.createElement("option"); o.value = s; o.textContent = T(s); o.dataset.raw = s; subSel.appendChild(o); });
      update();
    }
    function update() {
      var c = state.cat, sub = subSel.options[subSel.selectedIndex];
      var isCrit = c && sub && c.crit && sub.dataset.raw === c.crit;
      crit.classList.toggle("show", !!isCrit);
      document.getElementById("sumCat").textContent = c ? T(c.n) : "-";
      document.getElementById("sumArea").textContent = state.area ? T(state.area) : "-";
      document.getElementById("sumPhotos").textContent = state.files;
      var to = document.getElementById("routeTo"), sla = document.getElementById("routeSla");
      if (c) { to.textContent = T(c.d); sla.textContent = T("Response target") + ": " + T(isCrit ? "Within 2 hours" : c.sla); }
      else { to.textContent = T("Pick a category first"); sla.textContent = ""; }
      nearbyBox.innerHTML = "";
      if (c && state.area && c.k !== "other") {
        document.getElementById("nearbyWrap").hidden = false;
        [[c.subs[0], "2 days ago", 14], [c.subs[Math.min(1, c.subs.length - 1)], "5 hours ago", 6]].forEach(function (n) {
          var d = document.createElement("div"); d.className = "nearby-item";
          d.innerHTML = '<div><div class="t1" style="font-weight:600"></div><div class="small muted"></div></div>';
          d.querySelector(".t1").textContent = T(n[0]) + " · " + T(state.area);
          d.querySelector(".small").textContent = T(n[1]) + " · " + n[2] + " " + T("people affected");
          var b = document.createElement("button"); b.type = "button"; b.className = "btn btn-ghost btn-sm";
          b.innerHTML = icon("thumb") + '<span>' + T("Me too") + '</span>';
          b.addEventListener("click", function () { b.disabled = true; b.querySelector("span").textContent = T("Added"); toast("Your support was added to the existing complaint."); });
          d.appendChild(b); nearbyBox.appendChild(d);
        });
      } else document.getElementById("nearbyWrap").hidden = true;
    }
    subSel.addEventListener("change", update);
    areaSel.addEventListener("change", function () { state.area = areaSel.value; update(); });
    document.addEventListener("langchange", function () { if (state.cat) { var cur = subSel.selectedIndex; choose(state.cat.k); subSel.selectedIndex = cur; update(); } else update(); });
    renderMap(document.getElementById("pickMap"), { picker: function (area) { state.area = area; areaSel.value = area; document.getElementById("pinned").textContent = T("Pin placed near") + " " + T(area); update(); } });
    var desc = document.getElementById("desc"), cnt = document.getElementById("count");
    desc.addEventListener("input", function () { cnt.textContent = desc.value.length + " / 600"; });
    var dz = document.getElementById("drop"), fi = document.getElementById("files"), th = document.getElementById("thumbs");
    dz.addEventListener("click", function () { fi.click(); });
    dz.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fi.click(); } });
    ["dragover", "dragenter"].forEach(function (ev) { dz.addEventListener(ev, function (e) { e.preventDefault(); dz.classList.add("over"); }); });
    ["dragleave", "drop"].forEach(function (ev) { dz.addEventListener(ev, function () { dz.classList.remove("over"); }); });
    dz.addEventListener("drop", function (e) { e.preventDefault(); add(e.dataTransfer.files); });
    fi.addEventListener("change", function () { add(fi.files); });
    function add(list) {
      Array.prototype.slice.call(list).slice(0, 4 - state.files).forEach(function (f) {
        if (!/^image\//.test(f.type)) return;
        var r = new FileReader();
        r.onload = function () { var im = new Image(); im.src = r.result; im.alt = f.name; th.appendChild(im); var addPhoto=function(data){window.KA_REPORT_PHOTOS=window.KA_REPORT_PHOTOS||[];if(window.KA_REPORT_PHOTOS.length<4)window.KA_REPORT_PHOTOS.push(data);}; im.onload=function(){try{var canvas=document.createElement("canvas"),scale=Math.min(1,1000/Math.max(im.naturalWidth,im.naturalHeight));canvas.width=Math.round(im.naturalWidth*scale);canvas.height=Math.round(im.naturalHeight*scale);canvas.getContext("2d").drawImage(im,0,0,canvas.width,canvas.height);addPhoto(canvas.toDataURL("image/jpeg",.72));}catch(e){addPhoto(r.result);}}; if(im.complete&&im.naturalWidth)im.onload(); state.files++; update(); };
        r.readAsDataURL(f);
      });
    }
    document.getElementById("reportForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var err = document.getElementById("formErr"), msgs = [];
      if (!state.cat) msgs.push("Choose a category.");
      if (!state.area) msgs.push("Drop a pin on the map or choose an area.");
      if (desc.value.trim().length < 15) msgs.push("Describe the problem in at least 15 characters.");
      if (msgs.length) { err.textContent = msgs.map(T).join(" "); err.classList.add("show"); err.scrollIntoView({ block: "center" }); return; }
      err.classList.remove("show");
      var id = window.KA_LAST_CREATED_ID || ("KHI-" + new Date().getFullYear() + "-" + String(Math.floor(100000 + Math.random() * 899999)));
      document.getElementById("newId").textContent = id;
      document.getElementById("trackLink").href = "track.html?id=" + id;
      document.getElementById("doneModal").classList.add("show");
      document.getElementById("modalTo").textContent = T(state.cat.d);
    });
    var q = new URLSearchParams(location.search).get("cat");
    if (q) choose(q);
    update();
  }

  /* ---------- page: track ---------- */
  function pageTrack() {
    var form = document.getElementById("trackForm"), input = document.getElementById("tid"), out = document.getElementById("result"), err = document.getElementById("tErr");
    function show(id) {
      if (!/^KHI-\d{4}-\d{6}$/i.test(id.trim())) { out.hidden = true; err.classList.add("show"); return; }
      err.classList.remove("show"); out.hidden = false;
      document.querySelectorAll(".tid-out").forEach(function (e) { e.textContent = id.trim().toUpperCase(); });
    }
    form.addEventListener("submit", function (e) { e.preventDefault(); show(input.value); });
    var q = new URLSearchParams(location.search).get("id");
    if (q) input.value = q;
    show(input.value);
    var cf = document.getElementById("confirmFix"), ro = document.getElementById("reopen"), fb = document.getElementById("fbMsg");
    var rating = 0;
    document.querySelectorAll(".star").forEach(function (s) {
      s.addEventListener("click", function () { rating = +s.dataset.v; document.querySelectorAll(".star").forEach(function (o) { o.setAttribute("aria-pressed", +o.dataset.v <= rating); o.style.color = +o.dataset.v <= rating ? "var(--accent)" : "var(--muted)"; }); });
    });
    cf.addEventListener("click", function () { fb.textContent = T("Thank you. The complaint is now closed."); fb.className = "badge b-done"; toast("Complaint closed. Thank you for confirming."); });
    ro.addEventListener("click", function () { fb.textContent = T("Reopened. The department head has been notified."); fb.className = "badge b-bad"; toast("Complaint reopened with higher priority."); });
    renderMap(document.getElementById("trackMap"), { pins: [[178, 290]] });
  }

  /* ---------- page: login ---------- */
  function pageLogin() {
    var tabs = document.querySelectorAll(".tab"), panels = { login: document.getElementById("loginPanel"), register: document.getElementById("registerPanel") };
    tabs.forEach(function (t) { t.addEventListener("click", function () {
      tabs.forEach(function (o) { o.setAttribute("aria-selected", o === t); });
      Object.keys(panels).forEach(function (k) { panels[k].hidden = k !== t.dataset.p; });
    }); });
    document.getElementById("loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = document.getElementById("email").value.trim(), pw = document.getElementById("pw").value, er = document.getElementById("lErr");
      if (!/^\S+@\S+\.\S+$/.test(email) || pw.length < 6) { er.classList.add("show"); return; }
      er.classList.remove("show");
      location.href = document.getElementById("role").value + ".html";
    });
    document.getElementById("regForm").addEventListener("submit", function (e) { e.preventDefault(); toast("Account created. Redirecting to your dashboard."); setTimeout(function () { location.href = "citizen.html"; }, 900); });
  }

  /* ---------- page: department ---------- */
  function pageDept() {
    if (window.KA_LOCAL_DB) return; // The local database layer owns department actions and status persistence.
    var rows = document.querySelectorAll("#queue tbody tr"), panel = document.getElementById("detail"), empty = document.getElementById("detailEmpty");
    function open(tr) {
      rows.forEach(function (r) { r.classList.toggle("sel", r === tr); });
      empty.hidden = true; panel.hidden = false;
      panel.dataset.row = tr.dataset.id;
      document.getElementById("dId").textContent = tr.dataset.id;
      document.getElementById("dTitle").textContent = tr.dataset.title;
      document.getElementById("dArea").textContent = tr.dataset.area;
      document.getElementById("dAge").textContent = tr.dataset.age;
      document.getElementById("dBy").textContent = tr.dataset.by;
      document.getElementById("dSup").textContent = tr.dataset.sup;
    }
    rows.forEach(function (tr) { tr.addEventListener("click", function () { open(tr); }); tr.tabIndex = 0; tr.addEventListener("keydown", function (e) { if (e.key === "Enter") open(tr); }); });
    function setStatus(txt, cls, msg) {
      var tr = document.querySelector('#queue tr[data-id="' + panel.dataset.row + '"]'); if (!tr) return;
      var b = tr.querySelector(".status"); b.className = "badge status " + cls; b.textContent = T(txt); b.dataset.t = txt; b.dataset.en = txt; toast(msg);
    }
    document.getElementById("bAccept").addEventListener("click", function () { setStatus("Accepted", "b-new", "Complaint accepted. The citizen has been notified."); });
    document.getElementById("bAssign").addEventListener("click", function () { var s = document.getElementById("assignTo"); setStatus("Assigned", "b-progress", "Assigned to " + s.value + "."); });
    document.getElementById("bDone").addEventListener("click", function () { setStatus("Resolved", "b-done", "Marked resolved. The citizen will be asked to confirm."); });
    document.getElementById("bReject").addEventListener("click", function () { setStatus("Rejected", "b-bad", "Complaint rejected. The citizen receives your reason."); });
    var chips = document.querySelectorAll("#filters .chip");
    chips.forEach(function (c) { c.addEventListener("click", function () {
      chips.forEach(function (o) { o.setAttribute("aria-pressed", o === c); });
      rows.forEach(function (r) { r.hidden = c.dataset.f !== "all" && r.dataset.sla !== c.dataset.f; });
    }); });
    renderMap(document.getElementById("deptMap"), { pins: [[178, 290], [240, 296], [78, 255], [150, 212], [262, 328]] });
    open(rows[0]);
  }

  /* ---------- page: admin ---------- */
  function pageAdmin() {
    var sw = document.getElementById("monsoonSw"), mon = document.getElementById("monsoonBanner");
    sw.checked = store.get("ka-monsoon") === "1"; mon.classList.toggle("on", sw.checked);
    sw.addEventListener("change", function () { store.set("ka-monsoon", sw.checked ? "1" : "0"); mon.classList.toggle("on", sw.checked); toast(sw.checked ? "Monsoon mode is on for all pages." : "Monsoon mode is off."); });
    renderMap(document.getElementById("heatMap"), { heat: [[118, 150, 5], [178, 288, 6], [75, 255, 4], [456, 302, 4], [335, 210, 3], [240, 296, 2], [398, 242, 3]] });
    document.querySelectorAll("[data-toast]").forEach(function (b) { b.addEventListener("click", function () { toast(b.dataset.toast); b.disabled = true; }); });
  }

  /* ---------- page: citizen ---------- */
  function pageCitizen() {
    document.querySelectorAll(".me-too").forEach(function (b) { b.addEventListener("click", function () { b.disabled = true; b.querySelector("span").textContent = T("Added"); toast("Your support was added."); }); });
    document.querySelectorAll("#notifs .dot-unread").forEach(function (d) { d.addEventListener("click", function () { d.remove(); }); });
    document.getElementById("markRead").addEventListener("click", function () { document.querySelectorAll("#notifs .dot-unread").forEach(function (d) { d.remove(); }); toast("All notifications marked as read."); });
  }

  /* ---------- page: transparency ---------- */
  function pageTransparency() {
    renderMap(document.getElementById("heatMap"), { heat: [[118, 150, 5], [178, 288, 6], [75, 255, 4], [456, 302, 4], [335, 210, 3], [240, 296, 2], [398, 242, 3]] });
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.dataset.page;
    var fn = (window.KA_PAGE_HANDLERS && window.KA_PAGE_HANDLERS[page]) || { home: pageHome, report: pageReport, track: pageTrack, login: pageLogin, department: pageDept, admin: pageAdmin, citizen: pageCitizen, transparency: pageTransparency }[page];
    if (fn) fn();
    chrome();
  });
})();
