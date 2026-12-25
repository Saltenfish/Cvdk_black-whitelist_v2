/* 首頁聖誕裝飾：燈串和雪花（樣式在 xmas.css） */
(function () {
  var top = document.querySelector('.top'), l = document.createElement('div'), s = document.createElement('div'), h = '';
  l.className = 'x-lights'; s.className = 'x-snow';
  l.setAttribute('aria-hidden', 'true'); s.setAttribute('aria-hidden', 'true');
  l.innerHTML = '<i></i><i></i><i></i>';
  for (var i = 0; i < 26; i++) {
    var f = i % 3 === 0, r = Math.random, t = 11 + r() * 12;
    h += '<i class="' + (f ? 'f' : '') + '" style="--l:' + ((i * 37 % 100) + r() * 3).toFixed(1) + '%;--s:' + (f ? 11 + r() * 8 : 3 + r() * 4).toFixed(1) + 'px;--t:' + t.toFixed(1) + 's;--d:-' + (r() * t).toFixed(1) + 's;--x:' + (r() * 90 - 45).toFixed(0) + 'px;--r:' + (r() * 300 - 150).toFixed(0) + 'deg"></i>';
  }
  s.innerHTML = h;
  top.parentNode.insertBefore(l, top.nextSibling);
  document.body.appendChild(s);
})();
