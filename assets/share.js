/* 微信分享信息同步
   1) 标签切换时同步标题/摘要到 title 与所有 meta（微信内转发读取的是当前页面 DOM）
   2) 可选：若页面注入了微信 JSSDK 配置（window.WX_SHARE_CONFIG），调用自定义分享接口
*/
(function () {
  'use strict';

  var SHARES = [
    {
      title: '邹东腾律师｜知识产权与刑事法律咨询 · 湖南中奕律师事务所',
      desc: '湖南中奕律师事务所创始合伙人、副主任、知识产权业务部主任，执业十余年，专注商标与不正当竞争、商业秘密保护、著作权与刑事业务。咨询电话 13467530920。'
    },
    {
      title: '专业领域｜商标、商业秘密、著作权与刑事 · 邹东腾律师',
      desc: '商标维权与品牌战略、商业秘密保护体系搭建、音视频作品著作权、地理标志维权、刑事辩护与企业刑事风险防范，诉讼与非诉并重。'
    },
    {
      title: '个人经历｜湖南省知识产权保护专家 · 邹东腾律师',
      desc: '中南大学法学学士、法律硕士，2017 年创办中奕律所，全国青年律师领军人才培养对象，省知识产权保护专家，参与 20 场专业培训与评审。'
    },
    {
      title: '代表案例｜亚马逊反垄断案获最高法管辖权胜诉 · 邹东腾律师',
      desc: '代理亚马逊滥用市场支配地位纠纷案，最高法裁定中国法院具有管辖权（湖南首例）；另办理多起刑事辩护、不起诉及知识产权案件。'
    },
    {
      title: '联系咨询｜邹东腾律师 13467530920',
      desc: '知识产权、商业秘密保护、著作权、地理标志与刑事法律咨询。电话/微信同号 13467530920，支持预约面谈。'
    }
  ];

  var current = parseInt(document.documentElement.getAttribute('data-start-tab'), 10);
  if (isNaN(current)) current = 0;

  function apply(index) {
    var s = SHARES[index] || SHARES[0];
    document.title = s.title;
    document.querySelectorAll('[data-share-title]').forEach(function (m) { m.setAttribute('content', s.title); });
    document.querySelectorAll('[data-share-desc]').forEach(function (m) { m.setAttribute('content', s.desc); });
    document.querySelectorAll('[data-desc-meta]').forEach(function (m) { m.setAttribute('content', s.desc); });
    current = index;
    if (window.WX_SHARE_CONFIG && window.wx && window.wx.ready) {
      updateWx(s);
    }
  }

  function updateWx(s) {
    var base = {
      title: s.title,
      desc: s.desc,
      link: window.location.href.split('#')[0],
      imgUrl: (document.querySelector('meta[property="og:image"]') || {}).content || ''
    };
    try {
      window.wx.updateAppMessageShareData(base);
      window.wx.updateTimelineShareData(base);
    } catch (e) {}
  }

  // 供标签切换调用
  window.__zdtShare = { apply: apply, data: SHARES };

  // 微信 JSSDK 初始化（仅在注入配置时生效）
  function initWx() {
    var cfg = window.WX_SHARE_CONFIG;
    if (!cfg || !window.wx) return;
    window.wx.config({
      debug: false,
      appId: cfg.appId,
      timestamp: cfg.timestamp,
      nonceStr: cfg.nonceStr,
      signature: cfg.signature,
      jsApiList: ['updateAppMessageShareData', 'updateTimelineShareData']
    });
    window.wx.ready(function () { apply(current); });
  }

  document.addEventListener('DOMContentLoaded', function () { apply(current); });
  window.addEventListener('load', initWx);
})();
