/* ИП Петров — печи, комплексы барбекю, сервис */
(function () {
  'use strict';

  /* ---------- меню ---------- */
  var burger = document.querySelector('.bg');
  var mnav = document.querySelector('.mnav');
  var mask = document.querySelector('.mnav__mask');
  var mx = document.querySelector('.mnav__x');
  function closeMenu() {
    if (!mnav) return;
    mnav.classList.remove('open');
    if (mask) mask.classList.remove('on');
    document.body.style.overflow = '';
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      mnav.classList.add('open');
      if (mask) mask.classList.add('on');
      document.body.style.overflow = 'hidden';
    });
  }
  if (mx) mx.addEventListener('click', closeMenu);
  if (mask) mask.addEventListener('click', closeMenu);
  Array.prototype.forEach.call(document.querySelectorAll('.mnav a'), function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  /* ---------- reveal ---------- */
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
    Array.prototype.forEach.call(rv, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); });
  }

  /* ---------- параллакс ---------- */
  var hImg = document.querySelector('[data-parallax]');
  if (hImg && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var tick = false;
    window.addEventListener('scroll', function () {
      if (tick) return;
      tick = true;
      window.requestAnimationFrame(function () {
        var y = window.pageYOffset;
        if (y < 1000) hImg.style.transform = 'scale(1.04) translateY(' + (y * 0.04) + 'px)';
        tick = false;
      });
    }, { passive: true });
  }

  /* ---------- конструктор ---------- */
  var mk = document.getElementById('mk');
  if (mk) {
    var st = { type: '', mods: [], where: '', plan: '' };
    var out = {
      type: document.getElementById('mkType'),
      mods: document.getElementById('mkMods'),
      where: document.getElementById('mkWhere'),
      plan: document.getElementById('mkPlan')
    };
    function render() {
      if (out.type) out.type.textContent = st.type || 'не выбрано';
      if (out.mods) out.mods.textContent = st.mods.length ? st.mods.join(', ') : 'не выбрано';
      if (out.where) out.where.textContent = st.where || 'не указано';
      if (out.plan) out.plan.textContent = st.plan || 'не указано';
    }
    Array.prototype.forEach.call(mk.querySelectorAll('.chip'), function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-g');
        var v = b.getAttribute('data-v');
        if (g === 'mods') {
          var i = st.mods.indexOf(v);
          if (i === -1) { st.mods.push(v); b.classList.add('on'); }
          else { st.mods.splice(i, 1); b.classList.remove('on'); }
        } else {
          st[g] = (st[g] === v) ? '' : v;
          Array.prototype.forEach.call(mk.querySelectorAll('[data-g="' + g + '"]'), function (x) {
            x.classList.toggle('on', x.getAttribute('data-v') === st[g]);
          });
        }
        render();
      });
    });
    render();

    var go = document.getElementById('mkGo');
    if (go) {
      go.addEventListener('click', function () {
        var lines = ['Заявка с сайта: печи и барбекю'];
        lines.push('Что строим: ' + (st.type || 'уточним'));
        if (st.mods.length) lines.push('Модули: ' + st.mods.join(', '));
        lines.push('Где: ' + (st.where || 'уточним'));
        lines.push('Проект: ' + (st.plan || 'уточним'));
        window.open('https://wa.me/375291821428?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      });
    }
  }

  /* ---------- формы ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('form[data-wa]'), function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      function g(n) { var el = form.querySelector('[name="' + n + '"]'); return el && el.value ? el.value.trim() : ''; }
      var lines = ['Заявка с сайта: печи, барбекю, сервис'];
      if (g('name')) lines.push('Имя: ' + g('name'));
      if (g('tel')) lines.push('Телефон: ' + g('tel'));
      if (g('type')) lines.push('Что нужно: ' + g('type'));
      if (g('msg')) lines.push('Комментарий: ' + g('msg'));
      var ok = form.querySelector('.form__ok');
      if (ok) { ok.textContent = 'Открываем WhatsApp с готовым сообщением. Если не открылось — позвоните: +375 (29) 182-14-28'; ok.classList.add('on'); }
      window.open('https://wa.me/375291821428?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });
})();
