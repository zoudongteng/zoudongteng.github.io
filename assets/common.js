/* 通用交互：返回顶部、表单演示提交、当前年份 */
(function () {
  'use strict';

  // 返回顶部
  var backTop = document.querySelector('[data-back-top]');
  if (backTop) {
    var onScroll = function () {
      if (window.scrollY > 420) backTop.classList.add('show');
      else backTop.classList.remove('show');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    backTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 表单演示提交（纯前端，无后端；正式上线需接入客服/CRM）
  document.querySelectorAll('[data-demo-form]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      var success = form.querySelector('[data-form-success]');
      if (success) {
        success.style.display = 'block';
        success.textContent = '已收到您的预约信息（演示提交）。正式上线后请接入客服系统 / 企业微信 / 邮箱通知；您也可直接致电 13467530920 联系我们。';
        success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
      form.reset();
    });
  });

  // 年份
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
