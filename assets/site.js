(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Mobile menu
  var menu = $('.menu'), nav = $('.nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); }
  });

  // Mark the section being read
  if ('IntersectionObserver' in window) {
    var links = $$('.nav a');
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section').forEach(function (s) { seen.observe(s); });
  }

  // Photo viewer
  var viewer = $('.viewer'), big = $('img', viewer), cap = $('p', viewer);
  var shots = $$('.shot'), at = 0;
  function show(i) {
    at = (i + shots.length) % shots.length;
    var img = $('img', shots[at]);
    big.src = shots[at].dataset.full;
    big.alt = img.alt;
    cap.textContent = img.alt;
  }
  shots.forEach(function (b, i) {
    b.addEventListener('click', function () { show(i); viewer.showModal(); });
  });
  viewer.addEventListener('click', function (e) {
    var act = e.target.dataset.act;
    if (act === 'prev') show(at - 1);
    else if (act === 'next') show(at + 1);
    else if (act === 'close' || e.target === viewer) viewer.close();
  });
  viewer.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });

  // Contact form: opens the visitor's own WhatsApp or email app with the message ready
  var form = $('.form');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim();
    var text = form.elements.message.value.trim() + '\n\n' + name;
    var by = e.submitter && e.submitter.value;
    if (by === 'email') {
      location.href = 'mailto:' + form.dataset.email +
        '?subject=' + encodeURIComponent('Message from ' + name + ' (website)') +
        '&body=' + encodeURIComponent(text);
    } else {
      window.open('https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    }
  });
})();
