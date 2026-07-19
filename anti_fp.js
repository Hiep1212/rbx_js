
(function(){
  try { Object.defineProperty(navigator, 'webdriver', {get: () => undefined, configurable: true}); } catch(e){}
  try {
    if (!window.chrome) window.chrome = {};
    if (!window.chrome.runtime) window.chrome.runtime = {};
    if (!window.chrome.app) window.chrome.app = {isInstalled:false};
    if (!window.chrome.csi) window.chrome.csi = function(){return {};};
    if (!window.chrome.loadTimes) window.chrome.loadTimes = function(){return {};};
  } catch(e){}
  try {
    Object.defineProperty(window, 'outerWidth', {get: () => window.innerWidth, configurable: true});
    Object.defineProperty(window, 'outerHeight', {get: () => window.innerHeight, configurable: true});
  } catch(e){}
  try { Object.defineProperty(navigator, 'plugins', {get: () => [1,2,3,4,5], configurable: true}); } catch(e){}
  try { Object.defineProperty(navigator, 'languages', {get: () => ['en-US','en'], configurable: true}); } catch(e){}
  try {
    const oq = navigator.permissions && navigator.permissions.query;
    if (oq) {
      navigator.permissions.query = (p) => (
        p && p.name === 'notifications'
          ? Promise.resolve({state: (typeof Notification !== 'undefined' ? Notification.permission : 'default')})
          : oq(p)
      );
    }
  } catch(e){}
})();
