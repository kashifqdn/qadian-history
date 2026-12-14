/* The small minaret logo and the menu button on every page. To add a page to the menu, add one line to PAGES. */
(function () {
  var PAGES = [
    ["index.html", "The story of Qadian", "From 1530 to today"],
    ["day.html", "A day in Qadian", "From Tahajjud to the lights of the Minaret"],
    ["then-now.html", "Then and now", "Old and new pictures, side by side"],
    ["tour.html", "Two-minute tour", "The whole story, with the nazm"],
    ["duas.html", "Duas to learn", "Seven short duas for your journey"],
    ["map.html", "Map of Qadian", "Find the holy places"],
    ["quiz.html", "Quiz", "Win a certificate with your name"],
    ["visit.html", "Plan your visit", "Who to ask, and what to pack"]
  ];
  var here = location.pathname.split("/").pop() || "index.html", home = here === "index.html";
  var css = document.createElement("style");
  css.textContent =
    "#top{position:fixed;top:0;left:0;right:0;z-index:20;height:0}" +
    "#top::before{content:'';position:absolute;inset:0 0 auto;height:74px;background:rgba(17,25,42,.985);box-shadow:0 1px 0 rgba(217,178,95,.35);opacity:0;transition:opacity .25s;pointer-events:none} #top.bar::before{opacity:1}" +
    "#toplogo{position:absolute;left:18px;top:12px;display:block;padding:2px 6px;border-radius:8px;transition:opacity .5s} #toplogo img{display:block;width:auto;height:54px;filter:drop-shadow(0 1px 2px rgba(11,20,36,.85)) drop-shadow(0 2px 8px rgba(11,20,36,.6))}" +
    "#burger{position:absolute;right:18px;top:14px;display:grid;place-items:center;width:50px;height:44px;padding:0;border:1px solid rgba(255,255,255,.6);border-radius:12px;background:rgba(185,87,63,.95);cursor:pointer;box-shadow:0 4px 16px rgba(11,20,36,.35)}" +
    "#burger i,#burger i::before,#burger i::after{display:block;width:22px;height:2.5px;border-radius:2px;background:#fff} #burger i{position:relative} #burger i::before,#burger i::after{content:'';position:absolute;left:0} #burger i::before{top:-7px} #burger i::after{top:7px}" +
    "#burger:hover{background:#cc6a51} #burger:focus-visible,#toplogo:focus-visible,#nav a:focus-visible,#nav button:focus-visible{outline:3px solid #fff;outline-offset:2px}" +
    "#nav{position:fixed;top:0;right:0;bottom:0;left:auto;width:min(88vw,370px);height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;border-left:1px solid rgba(217,178,95,.6);background:#172238;color:#fff;overflow:auto;overscroll-behavior:contain} #nav::backdrop{background:rgba(8,12,20,.65)}" +
    "#nav[open]{animation:navIn .28s ease} @keyframes navIn{from{transform:translateX(40px);opacity:0}} @media (prefers-reduced-motion:reduce){#nav[open]{animation:none}}" +
    ".nvh{display:flex;align-items:center;gap:.8rem;padding:14px 18px 12px;border-bottom:1px solid rgba(217,178,95,.35)} .nvh img{width:auto;height:50px} .nvh b{flex:1;font:700 1.7rem/1 'Cormorant Garamond',serif}" +
    ".nvh button{min-height:40px;padding:0 1rem;border:0;border-radius:999px;background:#b9573f;color:#fff;font:600 .85rem Inter,sans-serif;cursor:pointer}" +
    "#nav nav{padding:.5rem .7rem 1rem} #nav nav a{display:block;padding:.6rem .8rem .65rem;border-radius:10px;color:#fff;text-decoration:none} #nav nav a+a{margin-top:2px} #nav nav b{display:block;font:700 1.32rem/1.2 'Cormorant Garamond',serif} #nav nav span{font:.82rem/1.4 Inter,sans-serif;color:rgba(255,255,255,.75)}" +
    "#nav nav a:hover{background:rgba(255,255,255,.09)} #nav nav a[aria-current]{background:#b9573f} #nav nav a[aria-current] span{color:#fff}" +
    "#nav .share{display:block;margin:0 1.5rem 1.6rem;padding:.7rem 1rem;border:1px solid rgba(255,226,166,.6);border-radius:999px;color:#ffe2a6;font:600 .88rem Inter,sans-serif;text-align:center;text-decoration:none}" +
    "@media (max-width:700px),(max-height:500px){#top::before{height:48px} #toplogo{left:8px;top:3px} #toplogo img{height:40px} #burger{right:10px;top:6px;width:46px;height:36px;border-radius:10px} #nav nav a{padding:.45rem .8rem .5rem} .nvh{padding:8px 14px} .nvh img{height:40px}}" +
    "@media (max-width:700px){#top::before{height:64px} #toplogo{left:12px;top:12px} #burger{right:14px;top:14px}}";
  document.head.appendChild(css);

  var top = document.createElement("div"); top.id = "top";
  top.innerHTML = '<a id="toplogo" href="' + (home ? "#intro" : "index.html") + '" aria-label="Qadian, start page"><img src="images/minaret-logo.webp" width="341" height="620" alt=""></a>' +
    '<button id="burger" type="button" aria-haspopup="dialog" aria-label="Open the menu"><i></i></button>';
  var d = document.createElement("dialog"); d.id = "nav"; d.setAttribute("aria-label", "Menu");
  var site = "https://kashifqdn.github.io/qadian-history/";   // if the site moves, change this address
  d.innerHTML = '<div class="nvh"><img src="images/minaret-logo.webp" width="341" height="620" alt=""><b>Qadian</b><button type="button">Close</button></div><nav aria-label="Pages">' +
    PAGES.map(function (p) { return '<a href="' + p[0] + '"' + (p[0] === here ? ' aria-current="page"' : "") + "><b>" + p[1] + "</b><span>" + p[2] + "</span></a>"; }).join("") +
    '</nav><a class="share" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent("The story of the blessed town of Qadian, from 1530 to today. See it, then plan your visit.\n" + site) + '">Share on WhatsApp</a>';
  document.body.insertBefore(top, document.body.firstChild);
  document.body.appendChild(d);
  document.getElementById("burger").addEventListener("click", function () { d.showModal(); d.scrollTop = 0; });
  d.addEventListener("click", function (e) {
    var a = e.target.closest("nav a");
    if (e.target === d || e.target.closest("button") || (a && a.hasAttribute("aria-current"))) d.close();
    if (a && home && a.hasAttribute("aria-current")) { e.preventDefault(); document.getElementById("toplogo").click(); }
    else if (a && a.hasAttribute("aria-current")) e.preventDefault();
  });
  function bar() { top.classList.toggle("bar", scrollY > 12); }   // a plain strip behind the logo once the page has moved, so words do not run through it
  addEventListener("scroll", bar, { passive: true }); bar();
  addEventListener("pageshow", function () { if (d.open) d.close(); });   // the Back button must not bring the open menu back
})();
