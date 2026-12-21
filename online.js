// Online modlar: dile göre video seçer; video ekranda görününce oynar, görünmeyince durur
(function () {
  var VAR = ["en", "tr", "ru", "es", "pt", "ja", "ar", "hi"];
  var vids = document.querySelectorAll(".mod-video video");
  if (!vids.length) return;
  function dil() { var d = (window.lbgDil && window.lbgDil()) || "en"; return VAR.indexOf(d) >= 0 ? d : "en"; }
  var ekranda = new Map();
  function kaynak(v) {
    var d = dil(), m = v.getAttribute("data-mod"), src = "video/" + m + "_" + d + ".mp4";
    if (v.getAttribute("data-src") === src) return;
    v.setAttribute("data-src", src);
    v.poster = "video/" + m + "_poster_" + d + ".jpg";
    v.src = src;
    if (ekranda.get(v)) oynat(v);
  }
  function oynat(v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
  for (var i = 0; i < vids.length; i++) kaynak(vids[i]);
  document.addEventListener("dilDegisti", function () { for (var i = 0; i < vids.length; i++) kaynak(vids[i]); });
  if (!("IntersectionObserver" in window)) { for (var j = 0; j < vids.length; j++) { ekranda.set(vids[j], true); oynat(vids[j]); } return; }
  var io = new IntersectionObserver(function (g) {
    g.forEach(function (x) { ekranda.set(x.target, x.isIntersecting); if (x.isIntersecting) oynat(x.target); else x.target.pause(); });
  }, { threshold: 0.35 });
  for (var k = 0; k < vids.length; k++) io.observe(vids[k]);
})();
