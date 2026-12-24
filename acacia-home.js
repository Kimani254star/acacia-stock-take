/* Shows the Acacia Books landing page (landing.html) to signed-out visitors; Sign In reveals this app's own login. */
(function (w, d) {
  var me = d.currentScript, keys = (me.getAttribute('data-session') || '').split(',');
  var after = me.getAttribute('data-goto');            /* page to open on sign in (optional) */
  if (w.top !== w.self) return;
  function has(k) { try { var v = localStorage.getItem(k) || sessionStorage.getItem(k); return !!v && v !== 'null'; } catch (e) { return false; } }
  function signedIn() { return keys.some(has); }
  var box = null, was = signedIn();
  function hide() { if (box) box.style.display = 'none'; d.documentElement.style.overflow = ''; }
  function show() {
    if (!box) {
      box = d.createElement('iframe'); box.src = 'landing.html'; box.title = 'Acacia home';
      box.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2147482000;background:#fff';
      box.onload = function () { try { if (!/landing(\.html)?$/.test(box.contentWindow.location.pathname)) hide(); } catch (e) {} };
      d.body.appendChild(box);
    }
    box.style.display = 'block'; d.documentElement.style.overflow = 'hidden';
  }
  function enter(register) {
    if (after) { location.href = after; return; }
    hide();
    /* apps with an older home page of their own: go straight on to its login form */
    var pw = [].some.call(d.querySelectorAll('input[type=password]'), function (i) { return i.offsetParent; });
    if (!pw && !register) { var go = [].filter.call(d.querySelectorAll('button,a'), function (b) { return /^\s*(log ?in|sign ?in|client login)\s*$/i.test(b.textContent); })[0]; if (go) go.click(); }
    if (register) setTimeout(function () {
      var el = [].filter.call(d.querySelectorAll('button,a'), function (b) { return b.offsetParent && /^\s*(create (an )?account|sign ?up|register)\s*$/i.test(b.textContent); })[0];
      if (el) el.click();
    }, 50);
  }
  function hook(name, register) {
    var old = w[name];
    w[name] = function () { enter(register); if (typeof old === 'function' && old !== w[name]) try { return old.apply(this, arguments); } catch (e) {} };
  }
  hook('openLogin'); hook('showRegisterForm', true); hook('choosePlan', true); hook('acaciaHideLanding');
  w.addEventListener('message', function (e) {
    var m = e.data && e.data.acx;
    if (box && e.source === box.contentWindow && (m === 'login' || m === 'register')) enter(m === 'register');
  });
  if (!was && location.hash !== '#signin') show();
  setInterval(function () { var now = signedIn(); if (now !== was) { was = now; now ? hide() : show(); } }, 1000);
})(window, document);
