/* Duas: put a recording in audio/duas/ with the name in data-audio (for example travel.mp3) and the button plays it. Until then it says that the recording will be added soon.
   One button, one recording at a time. data-audio can hold two addresses; they play one after the other. */
(function () {
  var au = null, on = null;
  function stop() { if (au) { au.pause(); au = null; } if (on) { on.setAttribute("aria-pressed", "false"); on.querySelector("i").textContent = "▶"; on.querySelector("span").textContent = on.dataset.label; on = null; } }
  document.querySelectorAll(".play").forEach(function (b) {
    b.dataset.label = b.querySelector("span").textContent;
    b.addEventListener("click", function () {
      if (on === b) return stop();
      stop(); on = b;
      var list = b.dataset.audio.split(" "), k = 0;
      b.setAttribute("aria-pressed", "true"); b.querySelector("i").textContent = "❚❚"; b.querySelector("span").textContent = "Stop";
      (function go() {
        var a = au = new Audio(list[k]);
        function bad() { if (au !== a) return; stop(); var n = document.createElement("p"); n.className = "playnote"; n.textContent = b.dataset.audio.indexOf("audio/duas/") === 0 ? "The recording will be added soon." : "The recording did not start. Please check your internet and try again."; if (!b.parentNode.querySelector(".bad")) { n.classList.add("bad"); b.after(n); } }
        a.addEventListener("ended", function () { if (au !== a) return; if (++k < list.length) go(); else stop(); });
        a.addEventListener("playing", function () { var n = b.parentNode.querySelector(".bad"); if (n) n.remove(); });
        a.addEventListener("error", bad); a.play().catch(bad);
      })();
    });
  });
})();
