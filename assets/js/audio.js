// Cambia el reproductor gris del navegador por uno con los colores del sitio. Sin JavaScript queda el nativo.
(function () {
  var ICONO_PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>';
  var ICONO_PAUSA = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 2.5h3v11h-3zM9.5 2.5h3v11h-3z"/></svg>';
  var tiempo = function (s) {
    if (!isFinite(s)) return "0:00";
    var m = Math.floor(s / 60), r = Math.floor(s % 60);
    return m + ":" + (r < 10 ? "0" : "") + r;
  };

  document.querySelectorAll("audio[controls]").forEach(function (audio) {
    var caja = document.createElement("span");
    caja.className = "audio";
    var boton = document.createElement("button");
    boton.type = "button";
    boton.className = "audio__boton";
    boton.setAttribute("aria-label", "Reproducir");
    boton.innerHTML = ICONO_PLAY;
    var barra = document.createElement("input");
    barra.type = "range";
    barra.className = "audio__barra";
    barra.min = 0;
    barra.max = 1000;
    barra.value = 0;
    barra.setAttribute("aria-label", "Posición del audio");
    var hora = document.createElement("span");
    hora.className = "audio__tiempo";
    hora.textContent = "0:00";
    caja.append(boton, barra, hora);

    audio.removeAttribute("controls");
    audio.preload = "metadata";
    audio.hidden = true;
    audio.after(caja);

    var marcar = function () {
      boton.innerHTML = audio.paused ? ICONO_PLAY : ICONO_PAUSA;
      boton.setAttribute("aria-label", audio.paused ? "Reproducir" : "Pausar");
    };
    boton.addEventListener("click", function () {
      if (audio.paused) audio.play(); else audio.pause();
    });
    audio.addEventListener("play", function () {
      document.querySelectorAll("audio").forEach(function (otro) { if (otro !== audio) otro.pause(); });
      marcar();
    });
    audio.addEventListener("pause", marcar);
    audio.addEventListener("ended", function () { audio.currentTime = 0; marcar(); });
    var avanzar = function () {
      if (audio.duration) barra.value = (audio.currentTime / audio.duration) * 1000;
      hora.textContent = tiempo(audio.currentTime) + " / " + tiempo(audio.duration);
    };
    audio.addEventListener("timeupdate", avanzar);
    audio.addEventListener("loadedmetadata", avanzar);
    barra.addEventListener("input", function () {
      if (audio.duration) audio.currentTime = (barra.value / 1000) * audio.duration;
    });
  });
})();
