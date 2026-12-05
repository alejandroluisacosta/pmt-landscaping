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
    c.querySelector('.prev').addEventListener('click', function () { tr.scrollBy({ left: -step(), behavior: 'smooth' }); });
    c.querySelector('.next').addEventListener('click', function () { tr.scrollBy({ left: step(), behavior: 'smooth' }); });
  });
});
