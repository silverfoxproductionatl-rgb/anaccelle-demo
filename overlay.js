/* 編集デモ用: admin.html で保存した写真とニュースを、このブラウザの中だけで公開サイトに反映します。 */
(function () {
  var K = "anaccelle-edit-v1", d = null;
  try { d = JSON.parse(localStorage.getItem(K) || "null"); } catch (e) {}
  if (!d) return;

  var map = {
    top: ".face.intro",
    about: ".face.about",
    music: ".face.musicwall",
    visuals: ".face.visuals .photo",
    contact: ".face.contactp .photo"
  };
  var css = "@keyframes ovglow{50%{box-shadow:0 0 0 1px #fff8,0 0 38px #fff4}}.item.ov-new{animation:ovglow 1.6s 3}";
  var p = d.photos || {};
  Object.keys(map).forEach(function (k) {
    if (p[k]) css += map[k] + '{background-image:url("' + p[k] + '")!important;background-size:cover!important}';
  });
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || document.documentElement).appendChild(st);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function dots(s) { return String(s || "").replace(/-/g, "."); }

  function apply() {
    var news = (d.news || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    if (!news.length) return;
    var list = document.getElementById("list");
    if (list && !list.getAttribute("data-ov")) {
      list.setAttribute("data-ov", "1");
      var html = news.map(function (n) {
        var img = n.img ? '<span class="thumb"><img src="' + n.img + '" alt="" width="300" height="300"></span>'
                        : '<span class="thumb"></span>';
        return '<li class="item ov-new">' + img + "<div>" +
          '<div class="meta"><time datetime="' + esc(n.date) + '">' + esc(dots(n.date)) + '</time><span class="tag press">' + esc(n.tag || "news") + "</span></div>" +
          "<h2>" + esc(n.title) + "</h2>" +
          (n.body ? '<p class="ja" lang="ja">' + esc(n.body) + "</p>" : "") +
          "</div></li>";
      }).join("");
      list.insertAdjacentHTML("afterbegin", html);
    }
    var lt = document.getElementById("latestText");
    if (lt) lt.textContent = news[0].title;
  }

  function go() { apply(); setTimeout(apply, 0); }
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go);
})();
