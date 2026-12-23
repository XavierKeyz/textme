/* Counts page visits and numbers left, for the charts on relationships.iamkeyz.com -> Leads.
   Sends only what happened and which link it was. No names, numbers or cookies. Code on the other end: iamkeyz-site, worker/funnel.ts */
(function () {
  function send(kind, source) {
    try { navigator.sendBeacon('https://iamkeyz.com/api/funnel', JSON.stringify({ kind: kind, source: source })); } catch (e) {}
  }
  window.xkCount = send;
  window.xkVisit = function (kind, source) { // once per visit, so a refresh doesn't count twice
    var key = 'xk-' + kind + '-' + source;
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) {}
    send(kind, source);
  };
})();
