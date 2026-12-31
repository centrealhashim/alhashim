/* AL HASHIM - Google Analytics, chargé seulement après accord du visiteur */
(function () {
  var ID = 'G-FVSJ900SZL', KEY = 'alh_consent';
  var T = {
    fr: ['Nous utilisons des cookies pour mesurer les visites du site.', 'Accepter', 'Refuser'],
    en: ['We use cookies to measure visits to this website.', 'Accept', 'Decline'],
    ar: ['نستخدم ملفات تعريف الارتباط لقياس زيارات الموقع.', 'قبول', 'رفض']
  };
  function load() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID);
  }
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === 'yes') return load();
  if (choice === 'no') return;

  var box = document.createElement('div');
  box.setAttribute('role', 'region');
  box.setAttribute('aria-label', 'Cookies');
  box.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:2000;max-width:560px;margin:auto;padding:14px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;background:#0B1F4D;color:#fff;border:1px solid #C9A24B;border-radius:14px;box-shadow:0 8px 30px rgba(0,0,0,.35);text-align:center;font-size:14px';
  var msg = document.createElement('p');
  msg.style.cssText = 'margin:0;flex:1 1 100%';
  var css = 'cursor:pointer;padding:8px 22px;border-radius:999px;border:1px solid #C9A24B;font:inherit;font-weight:600;';
  var yes = document.createElement('button'), no = document.createElement('button');
  yes.type = no.type = 'button';
  yes.style.cssText = css + 'background:#C9A24B;color:#0B1F4D';
  no.style.cssText = css + 'background:transparent;color:#fff';
  function texts() {
    var t = T[(document.documentElement.lang || 'fr').slice(0, 2)] || T.fr;
    msg.textContent = t[0]; yes.textContent = t[1]; no.textContent = t[2];
    box.dir = document.documentElement.lang === 'ar' ? 'rtl' : 'ltr';
  }
  function answer(v) {
    try { localStorage.setItem(KEY, v); } catch (e) {}
    box.remove();
    if (v === 'yes') load();
  }
  yes.onclick = function () { answer('yes'); };
  no.onclick = function () { answer('no'); };
  box.appendChild(msg); box.appendChild(yes); box.appendChild(no);
  texts();
  new MutationObserver(texts).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  document.body.appendChild(box);
})();
