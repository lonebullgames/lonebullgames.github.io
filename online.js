// Online modlar: videolar ekranda görününce oynar, görünmeyince durur (seçili dildeki video)
(function () {
  var vids = document.querySelectorAll(".mod-video video");
  if (!vids.length) return;
  function gorunur(v) { return v.offsetParent !== null; }
  function guncelle(v, ekranda) {
    if (ekranda && gorunur(v)) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    else v.pause();
  }
  if (!("IntersectionObserver" in window)) {
    for (var i = 0; i < vids.length; i++) { vids[i].preload = "metadata"; vids[i].autoplay = true; }
    return;
  }
  var durum = new Map();
  var io = new IntersectionObserver(function (girdiler) {
    girdiler.forEach(function (g) { durum.set(g.target, g.isIntersecting); guncelle(g.target, g.isIntersecting); });
  }, { threshold: 0.35 });
  for (var j = 0; j < vids.length; j++) io.observe(vids[j]);
  document.addEventListener("click", function (e) {
    if (!(e.target.closest && e.target.closest("[data-sec]"))) return;
    setTimeout(function () { durum.forEach(function (e2, v) { guncelle(v, e2); }); }, 30);
  });
})();
