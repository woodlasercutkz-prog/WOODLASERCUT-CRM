(function () {
  'use strict';
  var STORAGE_KEY = 'woodlasercut-festive';
  var BULB_COLORS = ['#ff4d4d', '#ffd24a', '#4fd37b', '#4aa3e8', '#ff8bd1'];
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function inSeason() {
    var now = new Date();
    return now.getMonth() === 11 || (now.getMonth() === 0 && now.getDate() <= 15);
  }

  function readPreference() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'on') return true;
      if (saved === 'off') return false;
    } catch (error) { /* игнорируем недоступное хранилище */ }
    return inSeason();
  }

  function savePreference(on) {
    try { localStorage.setItem(STORAGE_KEY, on ? 'on' : 'off'); } catch (error) { /* ничего */ }
  }

  var enabled = readPreference();
  var garland = null;
  var canvas = null;
  var context = null;
  var flakes = [];
  var frame = 0;
  var badge = null;

  /* ---------- Гирлянда ---------- */
  function buildGarland() {
    if (!garland) {
      garland = document.createElement('div');
      garland.className = 'garland';
      garland.setAttribute('aria-hidden', 'true');
      document.body.appendChild(garland);
    }
    garland.innerHTML = '';
    var step = window.innerWidth < 760 ? 34 : 42;
    var count = Math.ceil(window.innerWidth / step) + 1;
    for (var i = 0; i < count; i += 1) {
      var bulb = document.createElement('span');
      bulb.className = 'garland-bulb';
      var x = (i + .5) * step;
      var progress = x / window.innerWidth;
      var sag = Math.sin(progress * Math.PI) * 11;
      bulb.style.left = x + 'px';
      bulb.style.top = (4 + sag) + 'px';
      bulb.style.setProperty('--bulb', BULB_COLORS[i % BULB_COLORS.length]);
      bulb.style.setProperty('--delay', ((i % 5) * .45) + 's');
      garland.appendChild(bulb);
    }
  }

  /* ---------- Снегопад ---------- */
  function createFlake(randomY) {
    return {
      x: Math.random() * window.innerWidth,
      y: randomY ? Math.random() * window.innerHeight : -10,
      radius: Math.random() * 2.6 + .8,
      speed: Math.random() * 0.9 + 0.4,
      drift: Math.random() * 1.2 - .6,
      phase: Math.random() * Math.PI * 2
    };
  }

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var target = Math.min(110, Math.floor(window.innerWidth / (window.innerWidth < 760 ? 13 : 15)));
    while (flakes.length < target) flakes.push(createFlake(true));
    flakes.length = target;
  }

  function drawSnow() {
    if (!enabled || reduceMotion) return;
    frame = requestAnimationFrame(drawSnow);
    if (document.hidden) return;
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = 'rgba(255, 255, 255, 0.92)';
    context.shadowColor = 'rgba(120, 160, 220, 0.55)';
    context.shadowBlur = 4;
    for (var i = 0; i < flakes.length; i += 1) {
      var flake = flakes[i];
      flake.phase += 0.012;
      flake.y += flake.speed;
      flake.x += flake.drift * 0.4 + Math.sin(flake.phase) * 0.35;
      if (flake.y > canvas.height + 10 || flake.x < -20 || flake.x > canvas.width + 20) {
        flakes[i] = createFlake(false);
        continue;
      }
      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function startSnow() {
    if (reduceMotion) return;
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'snowCanvas';
      canvas.setAttribute('aria-hidden', 'true');
      document.body.appendChild(canvas);
      context = canvas.getContext('2d');
    }
    canvas.style.display = 'block';
    resizeCanvas();
    cancelAnimationFrame(frame);
    drawSnow();
  }

  function stopSnow() {
    cancelAnimationFrame(frame);
    if (canvas) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      canvas.style.display = 'none';
    }
  }

  /* ---------- Плашка с обратным отсчётом ---------- */
  var TEXTS = {
    ru: { days: function (n) { return 'До Нового года: ' + n + ' ' + plural(n, 'день', 'дня', 'дней'); }, eve: 'Сегодня Новый год! 🎆', happy: 'С Новым годом! 🎉' },
    kk: { days: function (n) { return 'Жаңа жылға: ' + n + ' күн'; }, eve: 'Бүгін Жаңа жыл! 🎆', happy: 'Жаңа жыл құтты болсын! 🎉' },
    en: { days: function (n) { return 'New Year in ' + n + ' ' + (n === 1 ? 'day' : 'days'); }, eve: 'New Year’s Eve today! 🎆', happy: 'Happy New Year! 🎉' }
  };

  function plural(n, one, few, many) {
    var mod10 = n % 10;
    var mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  }

  function badgeText() {
    var select = document.getElementById('languageSelect');
    var language = select && TEXTS[select.value] ? select.value : 'ru';
    var texts = TEXTS[language];
    var now = new Date();
    if (now.getMonth() === 0) return texts.happy;
    var target = new Date(now.getFullYear() + 1, 0, 1);
    var days = Math.ceil((target - now) / 86400000);
    return days <= 1 ? texts.eve : texts.days(days);
  }

  function updateBadge() {
    if (badge) badge.lastChild.textContent = badgeText();
  }

  function buildBadge() {
    var actions = document.querySelector('.topbar-actions');
    if (!actions || badge) return;
    badge = document.createElement('span');
    badge.className = 'festive-badge';
    badge.innerHTML = '<span class="tree" aria-hidden="true">🎄</span><span></span>';
    actions.insertBefore(badge, actions.firstChild);
    updateBadge();
  }

  function buildToggle() {
    var actions = document.querySelector('.topbar-actions');
    if (!actions || document.getElementById('festiveToggle')) return;
    var button = document.createElement('button');
    button.type = 'button';
    button.id = 'festiveToggle';
    button.className = 'icon-button festive-toggle';
    button.title = 'Новогоднее оформление';
    button.setAttribute('aria-label', 'Включить или выключить новогоднее оформление');
    button.textContent = '❄';
    button.addEventListener('click', function () { setEnabled(!enabled); });
    var install = document.getElementById('installButton');
    actions.insertBefore(button, install || actions.lastElementChild);
  }

  /* ---------- Переключение ---------- */
  function setEnabled(on) {
    enabled = on;
    savePreference(on);
    document.body.classList.toggle('festive', on);
    if (on) {
      buildGarland();
      garland.style.display = '';
      buildBadge();
      if (badge) badge.style.display = '';
      startSnow();
    } else {
      if (garland) garland.style.display = 'none';
      if (badge) badge.style.display = 'none';
      stopSnow();
    }
  }

  function init() {
    buildToggle();
    setEnabled(enabled);
    var select = document.getElementById('languageSelect');
    if (select) select.addEventListener('change', updateBadge);
    window.addEventListener('resize', function () {
      if (!enabled) return;
      buildGarland();
      resizeCanvas();
    });
    document.addEventListener('visibilitychange', function () {
      if (enabled && !document.hidden) updateBadge();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
