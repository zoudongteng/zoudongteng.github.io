/* 顶部标签式：左右切换 + 手机滑动 + 键盘方向键 */
(function () {
  'use strict';
  var bar = document.querySelector('.tab-bar');
  var buttons = Array.prototype.slice.call(document.querySelectorAll('.tab-btn'));
  var track = document.querySelector('.tab-track');
  var panels = Array.prototype.slice.call(document.querySelectorAll('.tab-panel'));
  if (!bar || !track || !buttons.length) return;

  var current = 0;
  var stage = document.querySelector('.tab-stage');

  function setHeight() {
    var active = panels[current];
    if (!stage || !active) return;
    stage.style.height = active.offsetHeight + 'px';
  }

  function go(index, focus) {
    index = Math.max(0, Math.min(buttons.length - 1, index));
    current = index;
    track.style.transform = 'translateX(-' + (index * 20) + '%)';
    buttons.forEach(function (b, i) {
      b.classList.toggle('active', i === index);
      b.setAttribute('aria-selected', i === index ? 'true' : 'false');
      b.tabIndex = i === index ? 0 : -1;
    });
    var btn = buttons[index];
    var br = btn.getBoundingClientRect(), pr = bar.getBoundingClientRect();
    if (br.left < pr.left || br.right > pr.right) {
      bar.scrollTo({ left: btn.offsetLeft - (pr.width - br.width) / 2, behavior: 'smooth' });
    }
    if (focus) btn.focus();
    if (window.__zdtShare) window.__zdtShare.apply(index);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    requestAnimationFrame(setHeight);
  }

  buttons.forEach(function (b, i) {
    b.addEventListener('click', function () { go(i); });
    b.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1, true); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1, true); }
    });
  });

  // 手机端左右滑动
  var startX = 0, startY = 0, touching = false;
  stage.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX; startY = e.touches[0].clientY; touching = true;
  }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (!touching) return;
    touching = false;
    var dx = e.changedTouches[0].clientX - startX;
    var dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) go(current + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // 桌面端鼠标拖拽滑动（可选）
  var mouseDown = false, mx = 0;
  stage.addEventListener('mousedown', function (e) { if (e.target.closest('a,button,input,select,textarea')) return; mouseDown = true; mx = e.clientX; });
  window.addEventListener('mouseup', function (e) {
    if (!mouseDown) return; mouseDown = false;
    var dx = e.clientX - mx;
    if (Math.abs(dx) > 80) go(current + (dx < 0 ? 1 : -1));
  });

  window.addEventListener('resize', setHeight);
  window.addEventListener('load', setHeight);
  setHeight();
  var startTab = parseInt(document.documentElement.getAttribute('data-start-tab'), 10);
  go(isNaN(startTab) ? 0 : startTab);
})();
