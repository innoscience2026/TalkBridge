(function () {
  var script = document.currentScript;
  var root = document.documentElement;

  function saved() {
    try { return localStorage.getItem('lang'); } catch (e) { return null; }
  }
  function fromHash() {
    var h = location.hash.slice(1);
    return h === 'en' || h === 'zh' ? h : null;
  }
  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    document.title = script.getAttribute('data-title-' + lang);
    var button = document.getElementById('lang-toggle');
    if (button) {
      button.hidden = false;
      button.textContent = lang === 'zh' ? 'English' : '中文';
      button.lang = lang === 'zh' ? 'en' : 'zh-Hans';
    }
  }
  function remember(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) {}
  }

  var initial = fromHash() || saved() || (/^zh/i.test(navigator.language) ? 'zh' : 'en');
  if (fromHash()) remember(initial);
  apply(initial);

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-lang'));
    document.getElementById('lang-toggle').addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
      remember(next);
      history.replaceState(null, '', '#' + next);
      apply(next);
    });
  });
  window.addEventListener('hashchange', function () {
    if (fromHash()) { remember(fromHash()); apply(fromHash()); }
  });
})();
