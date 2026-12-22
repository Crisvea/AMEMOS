/* =========================================================
   AMEMOS · Funcionamiento de la web
   (menú, índice, botón ↑, selector y videos)
   No es necesario editar este archivo.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Menú del celular ---------- */
  var menu = document.getElementById("menu-movil");
  var abrir = document.querySelector(".boton-menu");
  var cerrar = document.querySelector(".cerrar-menu");
  function abrirMenu() {
    menu.classList.add("abierto");
    document.body.classList.add("menu-activo");
    abrir.setAttribute("aria-expanded", "true");
    cerrar.focus();
  }
  function cerrarMenu() {
    menu.classList.remove("abierto");
    document.body.classList.remove("menu-activo");
    abrir.setAttribute("aria-expanded", "false");
  }
  if (menu && abrir && cerrar) {
    abrir.addEventListener("click", abrirMenu);
    cerrar.addEventListener("click", function () { cerrarMenu(); abrir.focus(); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) cerrarMenu(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && menu.classList.contains("abierto")) cerrarMenu(); });
  }


  /* ---------- Submenú "AME y cuidados" ---------- */
  var grupoEsc = document.querySelector(".nav-grupo");
  var botonEsc = document.querySelector(".nav-desplegar");
  if (grupoEsc && botonEsc) {
    botonEsc.addEventListener("click", function (e) {
      e.stopPropagation();
      var abierto = grupoEsc.classList.toggle("abierto");
      botonEsc.setAttribute("aria-expanded", abierto ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!grupoEsc.contains(e.target)) { grupoEsc.classList.remove("abierto"); botonEsc.setAttribute("aria-expanded", "false"); }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { grupoEsc.classList.remove("abierto"); botonEsc.setAttribute("aria-expanded", "false"); }
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll(".fila-desplegar"), function (b) {
    b.addEventListener("click", function () {
      var lista = document.getElementById(b.getAttribute("aria-controls"));
      var abrir = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", abrir ? "true" : "false");
      if (lista) lista.hidden = !abrir;
    });
  });

  /* ---------- Botón ↑ ---------- */
  var arriba = document.querySelector(".boton-arriba");
  if (arriba) {
    arriba.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }

  /* ---------- Índice en cápsula + línea de avance ---------- */
  var indice = document.querySelector(".indice");
  var pestanas = indice ? Array.prototype.slice.call(indice.querySelectorAll(".capsula a")) : [];
  var bloques = pestanas.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  var linea = indice ? indice.querySelector(".avance span") : null;

  function actualizar() {
    var y = window.scrollY;
    if (arriba) arriba.classList.toggle("visible", y > 600);
    if (!indice) return;
    var limite = y + window.innerHeight * 0.35;
    var activo = 0;
    bloques.forEach(function (b, i) { if (b && b.getBoundingClientRect().top + y <= limite) activo = i; });
    pestanas.forEach(function (a, i) { a.classList.toggle("activo", i === activo); });
    indice.className = indice.className.replace(/\bc-[\w-]+/g, "").trim() + " " + pestanas[activo].dataset.color;
    var total = document.documentElement.scrollHeight - window.innerHeight;
    if (linea) linea.style.width = (total > 0 ? Math.min(100, (y / total) * 100) : 0) + "%";
  }
  window.addEventListener("scroll", actualizar, { passive: true });
  window.addEventListener("resize", actualizar);
  actualizar();

  /* ---------- Videos (portada → YouTube al tocar) ---------- */
  function idYoutube(enlace) {
    var m = String(enlace).match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    return m ? m[1] : (/^[\w-]{11}$/.test(enlace) ? enlace : null);
  }
  function reproducir(video, segundos) {
    var datos = (window.VIDEOS || {})[video.dataset.video] || {};
    var enlace = (datos.enlace || "").trim();
    if (!enlace) {
      video.classList.add("mostrar-pronto");
      setTimeout(function () { video.classList.remove("mostrar-pronto"); }, 2500);
      return;
    }
    var id = idYoutube(enlace);
    var inicio = Math.max(0, Math.floor(segundos || 0));
    if (id) {
      var src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1&playsinline=1" + (inicio ? "&start=" + inicio : "");
      video.innerHTML = '<iframe src="' + src + '" title="Video del contexto" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
    } else {
      video.innerHTML = '<video src="' + enlace + '" controls autoplay playsinline></video>';
      var v = video.querySelector("video");
      if (inicio) v.addEventListener("loadedmetadata", function () { v.currentTime = inicio; });
    }
    video.classList.add("reproduciendo");
  }
  Array.prototype.forEach.call(document.querySelectorAll(".video[data-video]"), function (video) {
    var datos = (window.VIDEOS || {})[video.dataset.video] || {};
    var etq = video.querySelector(".etq-texto");
    if (etq && datos.duracion) etq.textContent = "Video · " + datos.duracion;
    var id = datos.enlace ? idYoutube(datos.enlace) : null;
    if (id && !video.style.backgroundImage) video.style.backgroundImage = "url(https://i.ytimg.com/vi/" + id + "/hqdefault.jpg)"; // solo si no tiene portada propia
    else if (!datos.enlace) video.classList.add("sin-video");
    video.addEventListener("click", function () { if (!video.classList.contains("reproduciendo")) reproducir(video, 0); });
  });
  // "En el video: 0:16" → reproduce el video desde ese momento
  Array.prototype.forEach.call(document.querySelectorAll(".tiempo[data-segundos]"), function (b) {
    b.addEventListener("click", function () {
      var panel = b.closest(".panel") || document;
      var video = panel.querySelector(".video[data-video]");
      if (!video) return;
      video.scrollIntoView({ behavior: "smooth", block: "center" });
      reproducir(video, parseInt(b.dataset.segundos, 10));
    });
  });

  /* ---------- Selector de dos opciones (ida / vuelta) ---------- */
  Array.prototype.forEach.call(document.querySelectorAll(".selector"), function (sel) {
    var botones = sel.querySelectorAll("button");
    Array.prototype.forEach.call(botones, function (b) {
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(botones, function (o) {
          var activo = o === b;
          o.setAttribute("aria-pressed", activo ? "true" : "false");
          var panel = document.getElementById(o.getAttribute("aria-controls"));
          if (panel) {
            panel.hidden = !activo;
            if (!activo) {
              // detiene el video del panel que se oculta
              var v = panel.querySelector(".video.reproduciendo");
              if (v) { v.innerHTML = v.dataset.portada; v.classList.remove("reproduciendo"); }
            }
          }
        });
      });
    });
  });
  // guarda la portada original de cada video para poder restaurarla
  Array.prototype.forEach.call(document.querySelectorAll(".video[data-video]"), function (v) { v.dataset.portada = v.innerHTML; });
})();

// Pantalla de carga: un toque o clic la salta; se quita del todo al terminar
(function () {
  var intro = document.querySelector(".intro-carga");
  if (!intro) return;
  if (document.documentElement.classList.contains("sin-intro")) { intro.remove(); return; }
  intro.addEventListener("click", function () { intro.classList.add("saltar"); });
  intro.addEventListener("animationend", function (e) { if (e.target === intro && e.animationName === "intro-salida") intro.remove(); });
})();
