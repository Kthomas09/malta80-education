(function () {
  var tabs = document.querySelectorAll('.tabs button');
  if (!tabs.length) return;
  function show(name, push) {
    tabs.forEach(function (b) {
      var on = b.id === 'tab-' + name;
      b.setAttribute('aria-selected', on);
      document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
    });
    if (push) history.replaceState(null, '', '#' + name);
  }
  tabs.forEach(function (b) { b.addEventListener('click', function () { show(b.id.slice(4), true); }); });
  if (location.hash === '#notes') show('notes', false);

  var deck = document.querySelector('.deck');
  var slides = deck.querySelectorAll('.slide');
  var cur = document.querySelector('.cur');
  var prev = document.querySelector('.prev'), next = document.querySelector('.next');
  var i = 0;
  function at() { return Math.round(deck.scrollLeft / (slides[0].offsetWidth + 12)); }
  function update() {
    i = Math.max(0, Math.min(slides.length - 1, at()));
    cur.textContent = i + 1;
    prev.disabled = i === 0;
    next.disabled = i === slides.length - 1;
  }
  function go(n) { slides[Math.max(0, Math.min(slides.length - 1, n))].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' }); }
  var t; deck.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(update, 60); });
  prev.addEventListener('click', function () { go(i - 1); });
  next.addEventListener('click', function () { go(i + 1); });
  deck.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowRight') { ev.preventDefault(); go(i + 1); }
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(i - 1); }
  });
  update();
})();
