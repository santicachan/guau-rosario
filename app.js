/* GUAU · demo local de Rosario. Sin login: todo se guarda en localStorage. */
(function () {
  "use strict";

  var KEY = "guau-demo-v1";
  var BONE = '<svg viewBox="0 0 64 32" aria-hidden="true"><g fill="#1b6b45"><circle cx="12" cy="9" r="7"/><circle cx="12" cy="23" r="7"/><circle cx="52" cy="9" r="7"/><circle cx="52" cy="23" r="7"/><rect x="10" y="10" width="44" height="12" rx="6"/></g></svg>';

  var PLAZAS = [
    { id: "alem", name: "Plaza Alem", short: "Alem", x: 262, y: 62 },
    { id: "sunchales", name: "Plaza Sunchales", short: "Sunchales", x: 222, y: 132 },
    { id: "colectividades", name: "Parque de las Colectividades", short: "Colectividades", x: 284, y: 190 },
    { id: "sanmartin", name: "Plaza San Martín", short: "San Martín", x: 172, y: 222 },
    { id: "espana", name: "Parque España", short: "España", x: 290, y: 252 },
    { id: "mayo", name: "Plaza 25 de Mayo", short: "25 de Mayo", x: 214, y: 312 },
    { id: "bandera", name: "Parque Nacional a la Bandera", short: "Bandera", x: 292, y: 320 },
    { id: "urquiza", name: "Parque Urquiza", short: "Urquiza", x: 276, y: 402 },
    { id: "independencia", name: "Parque Independencia", short: "Independencia", x: 128, y: 440 }
  ];

  // Perros de la demo (datos de ejemplo).
  var DOGS = [
    { id: "milo", dog: "Milo", human: "Lucía", breed: "Border collie", size: "mediano", energy: "muy activo", photo: "dog2.jpg", badges: ["Colaborador", "Habitual"], plaza: "independencia" },
    { id: "luna", dog: "Luna", human: "Martín", breed: "Mestiza", size: "chico", energy: "juguetón", photo: "dog3.jpg", badges: ["Habitual"], plaza: "independencia" },
    { id: "rocky", dog: "Rocky", human: "Sofía", breed: "Labrador", size: "grande", energy: "tranquilo", photo: "dog5.jpg", badges: ["Del mes"], plaza: "independencia" },
    { id: "nina", dog: "Nina", human: "Diego", breed: "Bulldog francés", size: "chico", energy: "tranquilo", photo: "dog4.jpg", badges: [], plaza: "independencia" },
    { id: "cata", dog: "Cata", human: "Florencia", breed: "Schnauzer", size: "chico", energy: "juguetón", photo: "dog6.jpg", badges: ["Colaborador"], plaza: "espana" },
    { id: "bruno", dog: "Bruno", human: "Pablo", breed: "Golden", size: "grande", energy: "juguetón", photo: "dog1.jpg", badges: ["Habitual", "Del mes"], plaza: "espana" },
    { id: "mora", dog: "Mora", human: "Carla", breed: "Labrador", size: "grande", energy: "tranquilo", photo: "dog5.jpg", badges: ["Habitual"], plaza: "colectividades" },
    { id: "pipa", dog: "Pipa", human: "Joaquín", breed: "Mestiza", size: "chico", energy: "muy activo", photo: "dog3.jpg", badges: [], plaza: "colectividades" },
    { id: "teo", dog: "Teo", human: "Valentina", breed: "Border collie", size: "mediano", energy: "muy activo", photo: "dog2.jpg", badges: ["Colaborador"], plaza: "urquiza" },
    { id: "olivia", dog: "Olivia", human: "Nicolás", breed: "Schnauzer", size: "chico", energy: "tranquilo", photo: "dog6.jpg", badges: [], plaza: "bandera" },
    { id: "simon", dog: "Simón", human: "Agustina", breed: "Golden", size: "grande", energy: "juguetón", photo: "dog1.jpg", badges: ["Habitual"], plaza: "sunchales" },
    { id: "frida", dog: "Frida", human: "Tomás", breed: "Bulldog francés", size: "chico", energy: "juguetón", photo: "dog4.jpg", badges: ["Del mes"], plaza: "alem" },
    { id: "ramon", dog: "Ramón", human: "Julieta", breed: "Labrador", size: "grande", energy: "tranquilo", photo: "dog5.jpg", badges: [], plaza: "sanmartin" }
  ];

  var DAY = {
    independencia: { text: "Sombra linda cerca de la fuente, pasto seco y brisa del río.", by: "Milo", ago: "hace 14 min" },
    espana: { text: "Solcito de tarde, mucha sombra bajo los árboles y agua en el bebedero.", by: "Cata", ago: "hace 25 min" },
    colectividades: { text: "Brisa del río, pasto recién cortado. Ideal para correr.", by: "Mora", ago: "hace 40 min" },
    urquiza: { text: "Tarde fresca, barranca tranquila y pasto seco.", by: "Teo", ago: "hace 1 h" },
    bandera: { text: "Sol pleno, poca sombra. Mejor traer agua.", by: "Olivia", ago: "hace 32 min" },
    sunchales: { text: "Sombra en el sector de juegos, pasto un poco húmedo.", by: "Simón", ago: "hace 50 min" },
    alem: { text: "Tarde templada, bancos a la sombra y mucho verde.", by: "Frida", ago: "hace 18 min" },
    sanmartin: { text: "Tranquila, sombra de los plátanos y palomas de siempre.", by: "Ramón", ago: "hace 1 h" },
    mayo: { text: "Todavía nadie contó cómo está. ¿Nos contás?", by: "", ago: "" }
  };

  var CHATS = {
    independencia: [
      { who: "Lucía · Milo", dog: "dog2.jpg", tx: "¡Buenas! Milo y yo estamos al lado de la fuente 🐾" },
      { who: "Martín · Luna", dog: "dog3.jpg", tx: "Luna trajo la pelota, ¿alguien juega?" },
      { who: "Sofía · Rocky", dog: "dog5.jpg", tx: "Rocky está tirado a la sombra, vengan que hay lugar." }
    ],
    espana: [
      { who: "Florencia · Cata", dog: "dog6.jpg", tx: "Cata ya hizo amigos en el mirador." },
      { who: "Pablo · Bruno", dog: "dog1.jpg", tx: "Bruno anda buscando con quién correr por la bajada." }
    ],
    colectividades: [
      { who: "Carla · Mora", dog: "dog5.jpg", tx: "Estamos frente al río, qué linda tarde." },
      { who: "Joaquín · Pipa", dog: "dog3.jpg", tx: "Pipa no para, ¿quién tiene una soga?" }
    ]
  };

  var FOUNDERS = [
    { plaza: "Parque Independencia", who: "Lucía y Milo" },
    { plaza: "Parque España", who: "Florencia y Cata" },
    { plaza: "Parque de las Colectividades", who: "Carla y Mora" }
  ];

  var view = document.getElementById("view");
  var nav = document.getElementById("nav");
  var toastEl = document.getElementById("toast");

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }
  var state = load();
  state.greeted = state.greeted || {};
  state.chats = state.chats || {};
  state.day = state.day || {};
  state.form = state.form || {};

  var route = { screen: state.user ? "mapa" : "portada", plaza: null };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function plazaById(id) { return PLAZAS.filter(function (p) { return p.id === id; })[0] || PLAZAS[8]; }
  function dogsAt(id) {
    var list = DOGS.filter(function (d) { return d.plaza === id; });
    if (state.user && state.checkin === id) {
      list = list.concat([{ id: "me", dog: state.user.dog, human: state.user.name, breed: state.user.breed, size: state.user.size, energy: state.user.energy, photo: null, badges: myBadges(), plaza: id, me: true }]);
    }
    return list;
  }
  function myBadges() { return state.contributed ? ["Colaborador"] : []; }
  function homeId() { return state.user ? state.user.plaza : "independencia"; }

  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg; toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }

  function topbar() {
    return '<header class="topbar"><div class="logo">' + BONE + '<b>GUAU</b></div>' +
      '<div class="where">' + (state.user ? esc(state.user.dog) + " · " + esc(plazaById(homeId()).short) : "") + '</div></header>';
  }

  /* ---------- Portada ---------- */
  function renderPortada() {
    var f = state.form;
    function seg(name, opts) {
      return '<div class="seg" data-seg="' + name + '">' + opts.map(function (o) {
        return '<button type="button" data-val="' + o + '" aria-pressed="' + (f[name] === o ? "true" : "false") + '">' + o.charAt(0).toUpperCase() + o.slice(1) + "</button>";
      }).join("") + "</div>";
    }
    view.innerHTML =
      '<section class="brand">' + BONE.replace("<svg", '<svg class="bone"') +
        "<h1>GUAU</h1>" +
        '<p class="sub">Esta tarde hay perros en tu plaza. Acá ves cuáles, y hablás con quien los trajo.</p>' +
      "</section>" +
      '<figure class="hero"><img src="assets/hero-dogs.jpg" alt="Dos perros jugando en el pasto de una plaza, a la tarde" width="900" height="675"><figcaption>Tarde de plaza en Rosario</figcaption></figure>' +
      '<div class="features">' +
        feature('<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.8-3.4 3-5 6-5s5.2 1.6 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 15.2c2.9-.4 4.9 1.2 5.5 4.3"/>', "Quién está ahora", "Mirá qué perros andan por tu plaza.") +
        feature('<path d="M4 5h16v11H9l-5 4V5Z"/>', "Chat de la plaza", "Charlás solo con quienes están ahí.") +
        feature('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>', "Cómo está el día", "Una foto de la plaza, firmada por un perro.") +
        feature('<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10"/><path d="M10 9.5V4.5a1.5 1.5 0 0 1 3 0V10"/><path d="M13 10V6a1.5 1.5 0 0 1 3 0v6"/><path d="M16 12.5a1.5 1.5 0 0 1 3 0V15c0 3.9-2.7 6.5-6.5 6.5-3 0-4.4-1.3-5.8-3.6L4.6 14.6a1.5 1.5 0 0 1 2.4-1.8L8.5 14.5"/>', "El saludo", "Si los dos están, se pueden saludar.") +
      "</div>" +
      '<form class="card form-card" id="join" novalidate>' +
        "<h2>Sumá a tu perro</h2>" +
        '<p class="lead">En un minuto estás en la plaza. Sin registro.</p>' +
        '<div class="field"><label for="f-name">Tu nombre</label><input id="f-name" name="name" autocomplete="given-name" value="' + esc(f.name) + '" placeholder="Ana"></div>' +
        '<div class="row2">' +
          '<div class="field"><label for="f-dog">Nombre del perro</label><input id="f-dog" name="dog" value="' + esc(f.dog) + '" placeholder="Tobi"></div>' +
          '<div class="field"><label for="f-breed">Raza</label><input id="f-breed" name="breed" value="' + esc(f.breed) + '" placeholder="Golden"></div>' +
        "</div>" +
        '<div class="field"><span class="lbl">Tamaño</span>' + seg("size", ["chico", "mediano", "grande"]) + "</div>" +
        '<div class="field"><span class="lbl">Energía</span>' + seg("energy", ["tranquilo", "juguetón", "muy activo"]) + "</div>" +
        '<div class="field"><label for="f-plaza">Plaza de siempre</label><select id="f-plaza" name="plaza">' +
          PLAZAS.slice().sort(function (a, b) { return a.short.localeCompare(b.short, "es"); }).map(function (p) {
            return '<option value="' + p.id + '"' + ((f.plaza || "independencia") === p.id ? " selected" : "") + ">" + esc(p.name) + "</option>";
          }).join("") + "</select></div>" +
        '<p class="err" id="form-err" hidden></p>' +
        '<button type="submit" class="btn btn-primary">Sumá a tu perro</button>' +
        '<button type="button" class="btn btn-ghost" id="fill-example">Completar con un ejemplo</button>' +
      "</form>" +
      '<p class="foot">Demo local · Rosario' + (state.user ? ' · <button class="linkbtn" data-go="mapa">Volver al mapa</button>' : "") + "</p>";

    var form = document.getElementById("join");
    form.addEventListener("input", function () { readForm(form); });
    form.addEventListener("change", function () { readForm(form); });
    view.querySelectorAll("[data-seg]").forEach(function (g) {
      g.addEventListener("click", function (e) {
        var b = e.target.closest("button"); if (!b) return;
        g.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        state.form[g.getAttribute("data-seg")] = b.getAttribute("data-val"); save();
      });
    });
    document.getElementById("fill-example").addEventListener("click", function () {
      state.form = { name: "Ana", dog: "Tobi", breed: "Golden", size: "mediano", energy: "juguetón", plaza: "independencia" };
      save(); renderPortada();
      document.getElementById("join").scrollIntoView({ behavior: "smooth", block: "start" });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault(); readForm(form);
      var f = state.form, err = document.getElementById("form-err");
      if (!f.name || !f.dog) { err.textContent = "Contanos tu nombre y el de tu perro."; err.hidden = false; return; }
      if (!f.size || !f.energy) { err.textContent = "Elegí el tamaño y la energía de tu perro."; err.hidden = false; return; }
      state.user = { name: f.name, dog: f.dog, breed: f.breed || "Mestizo", size: f.size, energy: f.energy, plaza: f.plaza || "independencia" };
      state.checkin = state.user.plaza; // ya queda en su plaza de siempre
      state.greeted = {};
      save();
      go("mapa");
      toast("¡Listo, " + state.user.name + "! " + state.user.dog + " ya está en " + plazaById(state.user.plaza).short + ".");
    });
  }
  function feature(icon, title, text) {
    return '<article class="feature"><div class="ico"><svg viewBox="0 0 24 24">' + icon + "</svg></div><h3>" + title + "</h3><p>" + text + "</p></article>";
  }
  function readForm(form) {
    ["name", "dog", "breed", "plaza"].forEach(function (k) {
      var el = form.elements[k]; if (el) state.form[k] = el.value.trim ? el.value.trim() : el.value;
    });
    save();
  }

  /* ---------- Mapa ---------- */
  function renderMapa() {
    var pins = PLAZAS.map(function (p) {
      var n = dogsAt(p.id).length;
      var live = n > 0;
      var home = p.id === homeId();
      var ly = p.id === "independencia" ? p.y + 58 : p.y + 27;
      return '<g class="pin' + (live ? " live" : "") + (home ? " active" : "") + '" data-plaza="' + p.id + '" tabindex="0" role="button" aria-label="' + esc(p.name) + ", " + n + ' perros ahora">' +
        (live ? '<circle class="pulse" cx="' + p.x + '" cy="' + p.y + '" r="15"/>' : "") +
        (home ? '<circle class="home-ring" cx="' + p.x + '" cy="' + p.y + '" r="20"/>' : "") +
        '<circle class="dot" cx="' + p.x + '" cy="' + p.y + '" r="14"/>' +
        '<text class="num" x="' + p.x + '" y="' + p.y + '">' + n + "</text>" +
        '<text class="lbl" x="' + p.x + '" y="' + ly + '">' + esc(p.short) + "</text>" +
      "</g>";
    }).join("");

    var svg =
      '<svg viewBox="0 0 380 540" role="img" aria-label="Mapa de Rosario con sus plazas y el río Paraná al este">' +
        '<defs><linearGradient id="river" x1="0" x2="1"><stop offset="0" stop-color="#cfe0ea"/><stop offset="1" stop-color="#b9d2e0"/></linearGradient></defs>' +
        '<rect width="380" height="540" fill="#f6f1e6"/>' +
        // río Paraná al este
        '<path d="M318 0 C312 70 326 120 312 180 C300 232 322 280 308 336 C296 388 318 440 306 540 L380 540 L380 0 Z" fill="url(#river)"/>' +
        // islas
        '<ellipse cx="352" cy="120" rx="13" ry="44" fill="#d6e3c8"/><ellipse cx="350" cy="330" rx="15" ry="60" fill="#d6e3c8"/><ellipse cx="344" cy="480" rx="12" ry="34" fill="#d6e3c8"/>' +
        // costa
        '<path d="M318 0 C312 70 326 120 312 180 C300 232 322 280 308 336 C296 388 318 440 306 540" fill="none" stroke="#9fbccb" stroke-width="2"/>' +
        // avenidas principales
        '<g stroke="#e7dfcf" stroke-width="6" fill="none" stroke-linecap="round">' +
          '<path d="M0 150 L312 140"/><path d="M0 300 L300 292"/><path d="M0 372 L296 366"/>' +
          '<path d="M150 0 L160 540"/><path d="M236 0 L240 540"/>' +
        "</g>" +
        '<g stroke="#ece5d6" stroke-width="1.5">' +
          '<path d="M0 60 H316 M0 100 H318 M0 200 H306 M0 250 H312 M0 340 H306 M0 420 H306 M0 480 H304"/>' +
          '<path d="M50 0 V540 M100 0 V540 M195 0 V540 M275 0 V540"/>' +
        "</g>" +
        // parques
        '<ellipse cx="128" cy="440" rx="70" ry="58" fill="#cfe0c4"/>' +
        '<ellipse cx="276" cy="402" rx="30" ry="24" fill="#d3e2c8"/>' +
        '<ellipse cx="290" cy="252" rx="22" ry="26" fill="#d3e2c8"/>' +
        '<ellipse cx="284" cy="190" rx="20" ry="18" fill="#d3e2c8"/>' +
        '<ellipse cx="292" cy="320" rx="20" ry="18" fill="#d3e2c8"/>' +
        '<text x="352" y="250" transform="rotate(90 352 250)" font-family="Fraunces, Georgia, serif" font-size="15" fill="#4f7286" text-anchor="middle" letter-spacing="2">Río Paraná</text>' +
        '<text x="18" y="26" font-family="Plus Jakarta Sans, sans-serif" font-size="11" fill="#8a8f82">Rosario</text>' +
        pins +
      "</svg>";

    var pills = PLAZAS.map(function (p) {
      var n = dogsAt(p.id).length;
      return '<button class="pill' + (n ? " live" : "") + '" data-plaza="' + p.id + '">' + esc(p.short) + " <b>" + n + "</b></button>";
    }).join("");

    view.innerHTML = topbar() +
      '<div class="screen-title"><h2>Plazas de Rosario</h2><p>Tocá una plaza y mirá quién está ahora.</p></div>' +
      '<div class="map-wrap">' + svg + "</div>" +
      '<div class="legend"><span><i class="lg"></i>Hay perros ahora</span><span><i class="le"></i>Nadie por ahora</span><span><i class="lh"></i>Tu plaza</span></div>' +
      '<div class="pills">' + pills + "</div>" +
      '<p class="foot"><button class="linkbtn" data-go="portada">Ver portada</button></p>';

    view.querySelectorAll("[data-plaza]").forEach(function (el) {
      function open() { route.plaza = el.getAttribute("data-plaza"); go("plaza"); }
      el.addEventListener("click", open);
      el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  }

  /* ---------- Plaza ---------- */
  function renderPlaza() {
    var id = route.plaza || state.checkin || homeId();
    route.plaza = id;
    var p = plazaById(id);
    var dogs = dogsAt(id);
    var here = state.checkin === id;
    var others = dogs.filter(function (d) { return !d.me; });

    var dogCards = dogs.length ? dogs.map(function (d) {
      var badges = (d.badges || []).map(function (b) {
        var cls = b === "Habitual" ? " hab" : b === "Del mes" ? " mes" : "";
        return '<span class="badge' + cls + '">' + b + "</span>";
      }).join("");
      var action = "";
      if (!d.me) {
        if (!here) action = '<button class="saludar need" data-checkin="' + id + '">Entrá para saludar</button>';
        else if (state.greeted[d.id + "@" + id]) action = '<button class="saludar done" data-greet="' + d.id + '">Saludaste 👋</button>';
        else action = '<button class="saludar" data-greet="' + d.id + '">Saludar</button>';
      }
      var avatar = d.photo ? '<img src="assets/' + d.photo + '" alt="' + esc(d.dog) + '" width="64" height="64" loading="lazy">' : '<div class="ph">' + BONE + "</div>";
      return '<div class="dog">' + avatar +
        '<div><div class="nm">' + esc(d.dog) + (d.me ? ' <span class="tag">vos</span>' : "") + '</div><div class="hm">con ' + esc(d.human) + " · " + esc(d.breed) + "</div>" +
        '<div class="tags"><span class="tag">' + esc(d.size) + '</span><span class="tag">' + esc(d.energy) + "</span>" + badges + "</div></div>" +
        "<div>" + action + "</div></div>";
    }).join("") : '<div class="card empty">Ahora no hay perros acá. Si entrás, sos el primero de la tarde.</div>';

    var day = state.day[id] || DAY[id];
    var daySig = day.by ? 'Subido por <b>' + esc(day.by) + "</b> · " + esc(day.ago) : "Sin novedades todavía";

    var msgs = (CHATS[id] || []).concat(state.chats[id] || []);
    var chatBody = here
      ? '<div class="msgs" id="msgs">' + (msgs.length ? msgs.map(msgHtml).join("") : '<p class="empty">Todavía nadie escribió. Rompé el hielo.</p>') + "</div>" +
        '<form id="chat-form"><input id="chat-in" maxlength="240" placeholder="Escribí algo para la plaza…" autocomplete="off" aria-label="Mensaje"><button class="btn btn-primary btn-sm" type="submit">Enviar</button></form>'
      : '<div class="locked"><p>El chat es solo para quienes están en la plaza.</p><button class="btn btn-primary btn-sm" data-checkin="' + id + '">Entrar a la plaza</button></div>';

    view.innerHTML = topbar() +
      '<div class="plaza-head"><button class="back" data-go="mapa">← Volver al mapa</button>' +
        "<h2>" + esc(p.name) + "</h2>" +
        '<p class="count"><b>' + dogs.length + "</b> " + (dogs.length === 1 ? "perro" : "perros") + " ahora" + (id === homeId() ? " · tu plaza de siempre" : "") + "</p>" +
        '<div class="checkin"><button class="btn ' + (here ? "btn-ghost on" : "btn-primary") + '" data-checkin="' + id + '" data-toggle="1">' + (here ? "✓ Estás en esta plaza · Salir de la plaza" : "Estoy en esta plaza") + "</button></div>" +
      "</div>" +
      '<section class="section"><h3>Perros presentes</h3><p class="hint">El saludo vale si los dos están en la plaza.</p>' + dogCards + "</section>" +
      '<section class="section"><h3>Cómo está el día</h3>' +
        '<div class="card day"><img src="assets/park-day.jpg" alt="Tarde soleada en una plaza con árboles" width="800" height="600" loading="lazy">' +
        '<div class="body"><p class="status">' + esc(day.text) + '</p><p class="sig">' + daySig + "</p>" +
        '<form id="day-form"><input id="day-in" maxlength="120" placeholder="Contá cómo está la plaza…" aria-label="Cómo está el día"><button class="btn btn-clay btn-sm" type="submit">Actualizar cómo está el día</button></form>' +
        "</div></div></section>" +
      '<section class="section"><h3>Chat de la plaza</h3><div class="card chat">' + chatBody + "</div></section>";

    view.querySelectorAll("[data-checkin]").forEach(function (b) {
      b.addEventListener("click", function () {
        var toggle = b.getAttribute("data-toggle");
        if (toggle && state.checkin === id) { state.checkin = null; toast("Saliste de " + p.short + "."); }
        else { state.checkin = id; toast(state.user.dog + " ya está en " + p.short + "."); }
        save(); renderPlaza();
      });
    });
    view.querySelectorAll("[data-greet]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-greet") + "@" + id;
        var d = DOGS.filter(function (x) { return x.id === b.getAttribute("data-greet"); })[0];
        if (state.greeted[k]) { delete state.greeted[k]; }
        else { state.greeted[k] = true; toast("Saludaste a " + d.dog + " y a " + d.human + " 👋"); }
        save(); renderPlaza();
      });
    });
    var dayForm = document.getElementById("day-form");
    dayForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var t = document.getElementById("day-in").value.trim();
      if (!t) { toast("Escribí cómo está la plaza."); return; }
      state.day[id] = { text: t, by: state.user.dog, ago: "recién" };
      state.contributed = true; save(); renderPlaza();
      toast("Gracias, " + state.user.dog + " firmó cómo está el día.");
    });
    var chatForm = document.getElementById("chat-form");
    if (chatForm) {
      var msgsEl = document.getElementById("msgs");
      msgsEl.scrollTop = msgsEl.scrollHeight;
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var inp = document.getElementById("chat-in");
        var t = inp.value.trim(); if (!t) return;
        state.chats[id] = (state.chats[id] || []).concat([{ who: state.user.name + " · " + state.user.dog, tx: t, me: true }]);
        save(); renderPlaza();
        var ni = document.getElementById("chat-in"); if (ni) ni.focus();
      });
    }
  }
  function msgHtml(m) {
    return '<div class="msg' + (m.me ? " me" : "") + '">' + (m.me ? '<div class="ph" style="width:30px;height:30px;border-radius:50%;background:#e3efe6;display:grid;place-items:center"><svg viewBox="0 0 64 32" width="18">' + BONE.replace(/^<svg[^>]*>|<\/svg>$/g, "") + "</svg></div>" : '<img src="assets/' + m.dog + '" alt="" width="30" height="30" loading="lazy">') +
      '<div class="bub"><div class="who">' + esc(m.who) + '</div><div class="tx">' + esc(m.tx) + "</div></div></div>";
  }

  /* ---------- Yo ---------- */
  function renderYo() {
    var u = state.user;
    var greetedCount = Object.keys(state.greeted).length;
    var badges = [
      { n: "Colaborador", e: "🦴", how: "Contaste cómo está el día", on: !!state.contributed },
      { n: "Habitual", e: "🌿", how: "Venís seguido a tu plaza", on: false },
      { n: "Del mes", e: "⭐", how: "La comunidad te elige", on: false }
    ];
    var founders = FOUNDERS.map(function (f) { return '<li><span class="pl">' + f.plaza + '</span><span class="fd">' + f.who + "</span></li>"; }).join("");
    var mine = FOUNDERS.some(function (f) { return f.plaza === plazaById(homeId()).name; });
    if (!mine) founders += '<li><span class="pl">' + esc(plazaById(homeId()).name) + '</span><span class="fd open">Libre: podés ser fundador/a</span></li>';

    view.innerHTML = topbar() +
      '<div class="card profile"><div class="avatar">' + BONE + "</div>" +
        "<h2>" + esc(u.dog) + "</h2>" +
        '<p class="who">con ' + esc(u.name) + " · " + esc(u.breed) + "</p>" +
        '<div class="tags"><span class="tag">' + esc(u.size) + '</span><span class="tag">' + esc(u.energy) + '</span><span class="tag">📍 ' + esc(plazaById(u.plaza).short) + "</span></div>" +
        '<div class="actions"><button class="btn btn-ghost btn-sm" id="edit">Editar perfil</button><button class="btn btn-ghost btn-sm" id="reset">Reiniciar demo</button></div>' +
      "</div>" +
      '<section class="section"><h3>Tus insignias</h3><div class="badges">' + badges.map(function (b) {
        return '<div class="badge-card' + (b.on ? " on" : "") + '"><div class="medal">' + b.e + "</div><b>" + b.n + "</b><small>" + b.how + (b.on ? " ✓" : "") + "</small></div>";
      }).join("") + "</div>" + (greetedCount ? '<p class="note">Saludaste a ' + greetedCount + (greetedCount === 1 ? " perro" : " perros") + " hoy.</p>" : "") + "</section>" +
      '<section class="section"><h3>Fundadores de plaza</h3><div class="card"><ul class="founders">' + founders + "</ul>" +
        '<p class="note">Cada plaza arranca con alguien que la cuida: entra, saluda y cuenta cómo está el día. ¿Te sumás a la tuya?</p></div></section>' +
      '<section class="section"><h3>Costos transparentes</h3><div class="card"><p class="note" style="margin:0 0 6px">Para quienes quieran patrocinar GUAU.</p>' +
        '<table class="costs">' +
          "<tr><td>Hoy (demo)<small>Sin servidores propios ni servicios pagos</small></td><td>$0</td></tr>" +
          "<tr><td>Producción<small>Hosting, base de datos y almacenamiento liviano</small></td><td>USD 0–40/mes</td></tr>" +
          "<tr><td>Play Store<small>Cuenta de desarrollador</small></td><td>USD 25 una vez</td></tr>" +
        "</table></div></section>" +
      '<p class="foot"><button class="linkbtn" data-go="portada">Ver portada</button></p>';

    document.getElementById("edit").addEventListener("click", function () { state.form = Object.assign({}, u); save(); go("portada"); });
    document.getElementById("reset").addEventListener("click", function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      state = { greeted: {}, chats: {}, day: {}, form: {} };
      go("portada"); toast("Demo reiniciada.");
    });
  }

  /* ---------- Router ---------- */
  function go(screen) {
    if (screen !== "portada" && !state.user) screen = "portada";
    route.screen = screen;
    if (screen === "portada") renderPortada();
    else if (screen === "plaza") renderPlaza();
    else if (screen === "yo") renderYo();
    else renderMapa();
    nav.hidden = screen === "portada";
    var current = screen === "portada" ? null : screen;
    nav.querySelectorAll(".nav-btn").forEach(function (b) {
      if (b.getAttribute("data-go") === current) b.setAttribute("aria-current", "page"); else b.removeAttribute("aria-current");
    });
    window.scrollTo(0, 0);
    try { history.replaceState(null, "", "#" + screen + (screen === "plaza" && route.plaza ? "/" + route.plaza : "")); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-go]");
    if (!b) return;
    var s = b.getAttribute("data-go");
    if (s === "plaza") route.plaza = state.checkin || homeId();
    go(s);
  });

  // Restaurar ruta desde el hash
  (function () {
    var h = (location.hash || "").replace(/^#/, "").split("/");
    if (state.user && ["mapa", "plaza", "yo", "portada"].indexOf(h[0]) >= 0) {
      if (h[0] === "plaza" && h[1] && PLAZAS.some(function (p) { return p.id === h[1]; })) route.plaza = h[1];
      go(h[0]);
    } else go("portada");
  })();
})();
