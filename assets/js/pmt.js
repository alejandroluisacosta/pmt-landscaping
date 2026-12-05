// PMT Landscaping – menu, gallery filter, carousels (reviews, photos). No dependencies.
document.addEventListener('DOMContentLoaded', function () {
  var t = document.querySelector('.pmt-nav-toggle'), n = document.querySelector('.pmt-nav');
  if (t && n) {
    t.addEventListener('click', function () {
      var o = n.classList.toggle('is-open');
      t.setAttribute('aria-expanded', o ? 'true' : 'false');
    });
    n.addEventListener('click', function (e) { if (e.target.tagName === 'A') n.classList.remove('is-open'); });
  }
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var chips = g.querySelectorAll('.chip'), items = g.querySelectorAll('figure');
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        chips.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
        c.classList.add('on');
        c.setAttribute('aria-pressed', 'true');
        var f = c.getAttribute('data-filter');
        items.forEach(function (i) { i.hidden = !(f === 'all' || i.getAttribute('data-cat') === f); });
      });
    });
  });
  document.querySelectorAll('.carousel').forEach(function (c) {
    var tr = c.querySelector('.track'), step = function () {
      var r = tr.firstElementChild;
      return r ? r.offsetWidth + (parseFloat(getComputedStyle(tr).columnGap) || 0) : 300;
    };
    // data-loop carousels wrap around: at either end, move the slide from the far end over
    // and correct scrollLeft instantly, so the smooth scroll always has somewhere to go.
    // Snapping is paused during the move, or the browser re-snaps and the correction doubles.
    var loop = c.hasAttribute('data-loop');
    var wrap = function (move, delta) {
      tr.style.scrollSnapType = 'none';
      move();
      tr.scrollLeft += delta;
      tr.style.scrollSnapType = '';
    };
    c.querySelector('.prev').addEventListener('click', function () {
      var s = step();
      if (loop && tr.scrollLeft <= 2) wrap(function () { tr.prepend(tr.lastElementChild); }, s);
      tr.scrollBy({ left: -s, behavior: 'smooth' });
    });
    c.querySelector('.next').addEventListener('click', function () {
      var s = step();
      if (loop && tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 2) wrap(function () { tr.append(tr.firstElementChild); }, -s);
      tr.scrollBy({ left: s, behavior: 'smooth' });
    });
  });
});
