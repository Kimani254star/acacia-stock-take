/* Acacia access guard: Support approval, licence expiry, deletion, and per-app user tracking.
   Include once per app: <script src="acacia-access.js" data-app="pos" defer></script> */
(function () {
  'use strict';
  var U = 'https://xglsampckermarjpczdf.supabase.co/rest/v1/';
  var K = 'sb_publishable_x-dPR7pzhvJgag9soW0I8w_yfKTmi6A';
  var H = { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' };
  var APP = (document.currentScript && document.currentScript.getAttribute('data-app')) || 'books';
  var KEYS = ['loggedInUser', 'acaciaCrmSession', 'acacia_mail_session', 'stowbay_user_profile_v3', 'acx_sessions'];
  var low = function (v) { return String(v == null ? '' : v).trim().toLowerCase(); };
  var last = '', busy = false, beat = 0, box = null;

  function read(k) { try { return JSON.parse(localStorage.getItem(k) || sessionStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function who() {
    for (var i = 0; i < KEYS.length; i++) {
      var s = read(KEYS[i]); if (Array.isArray(s)) s = s[s.length - 1];
      if (!s || s.demo) continue;
      var cid = s.companyId || s.company_id, user = s.email || s.login_id || s.username;
      if (cid || user) return { cid: cid || '', user: low(user), role: s.role || '', key: KEYS[i] };
    }
    return null;
  }
  async function call(path, body) {
    var r = await fetch(U + path, body ? { method: 'POST', headers: H, body: JSON.stringify(body) } : { headers: H, cache: 'no-store' });
    if (!r.ok) throw new Error(r.status);
    var t = await r.text(); return t ? JSON.parse(t) : null;
  }

  /* returns [title, message] when the account must be locked, otherwise null */
  async function verdict(w) {
    var state = null;
    try { state = await call('rpc/acx_account_state', { p_company: low(w.cid), p_login: w.user }); } catch (e) {}
    if (state === 'deleted') return ['Account removed', 'This account was deleted by Acacia support.'];
    var c = (await call('acacia_company_status?select=*&company_id=eq.' + encodeURIComponent(w.cid)))[0];
    if (!c) return null;
    var st = low(c.status), end = c.paid_until ? Date.parse(c.paid_until) : NaN;
    if (st === 'pending') return ['Waiting for approval', 'Acacia support must approve this account before you can use it.'];
    if (st && st !== 'active' && st !== 'expired') return ['Account ' + st, 'Please contact Acacia support.'];
    if (st === 'expired' || end < Date.now() || (c.downgraded_at && low(c.plan) === 'free' && !c.paid_until))
      return ['Licence expired', 'Pay for your subscription and Acacia support will unlock every app. Your data is kept.'];
    return null;
  }

  function lock(v) {
    if (!v) { if (box) { box.remove(); box = null; } return; }
    if (!box) {
      box = document.createElement('div');
      box.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#0f172a;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;text-align:center;font:16px system-ui,sans-serif';
      document.body.appendChild(box);
    }
    box.textContent = '';
    [['h2', v[0]], ['p', v[1]], ['button', 'Check again'], ['button', 'Sign out']].forEach(function (x, i) {
      var el = document.createElement(x[0]); el.textContent = x[1];
      if (i > 1) el.style.cssText = 'padding:10px 22px;border:0;border-radius:8px;cursor:pointer;font:inherit;background:#fff;color:#0f172a';
      if (i === 2) el.onclick = function () { check(true); };
      if (i === 3) el.onclick = function () { KEYS.forEach(function (k) { localStorage.removeItem(k); sessionStorage.removeItem(k); }); location.reload(); };
      box.appendChild(el);
    });
  }

  async function check(force) {
    var w = who();
    if (!w) { last = ''; lock(null); return; }
    var id = w.cid + '|' + w.user;
    if (busy || (!force && id === last && Date.now() - beat < 120000)) return;
    busy = true;
    var cache = 'acx_lock_' + id;
    try {
      if (!w.cid) {
        var a = (await call('app_accounts?select=company_id&login_id=eq.' + encodeURIComponent(w.user)))[0];
        if (!a) return;
        w.cid = a.company_id;
      }
      var v = await verdict(w);
      if (v) localStorage.setItem(cache, JSON.stringify(v)); else localStorage.removeItem(cache);
      lock(v);
      /* lists this user under this app in Support */
      if (w.user && !(v && v[0] === 'Account removed'))
        call('rpc/acx_heartbeat', { p_company: w.cid, p_app: APP, p_user: w.user, p_role: String(w.role) }).catch(function () {});
      last = id; beat = Date.now();
    } catch (e) {
      lock(read(cache)); /* offline: a locked account stays locked */
    } finally { busy = false; }
  }

  setInterval(function () { check(false); }, 3000); /* catches sign-in without a reload */
  document.addEventListener('visibilitychange', function () { if (!document.hidden) check(true); });
  check(true);
})();
