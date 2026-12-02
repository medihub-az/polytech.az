/* Bridge 1 remains hidden by CSS; bridge 2 delegates authentication to native. */
(function () {
  'use strict';
  document.addEventListener('click', function (event) {
    if (event.defaultPrevented) return;
    var target = event.target.closest && event.target.closest('[data-mh-idp]');
    if (!target || !window.ReactNativeWebView || !window.MHApp || window.MHApp.bridge < 2) return;
    var provider = target.getAttribute('data-mh-idp');
    var intent = target.getAttribute('data-mh-intent') || 'login';
    if (['google', 'apple'].indexOf(provider) < 0 || ['login', 'link', 'delete'].indexOf(intent) < 0) return;
    event.preventDefault();
    window.ReactNativeWebView.postMessage(JSON.stringify({type: 'mh:signin', provider: provider, intent: intent, returnPath: location.pathname + location.search}));
  });
}());
