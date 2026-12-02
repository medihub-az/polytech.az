(function () {
 'use strict';
 function post(message) {
  if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify(message));
 }
 document.addEventListener('click', function (event) {
  if (event.target.closest('[data-mh-app-settings]')) post({type:'mh:open-settings'});
 });
 function cart() {
  if (!window.ReactNativeWebView) return;
  var marker = document.querySelector('.mh-app-cart-count');
  if (!marker) return;
  var count = Math.max(0, parseInt(marker.dataset.count, 10) || 0);
  if (window.mhAppConfig) window.mhAppConfig.cartCount = count;
  post({type:'mh:cart',count:count});
 }
 function ready() {
  cart();
  if (window.jQuery) window.jQuery(document.body).on('added_to_cart removed_from_cart wc_fragments_refreshed wc_fragments_loaded', cart);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready, {once:true});
 else ready();
})();
