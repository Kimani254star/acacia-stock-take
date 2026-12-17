/* landing page: theme (shared with the app) and button label when already signed in */
(function () {
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var R = document.documentElement, look = get('acxst_look') || {};
  var dark = look.theme === 'dark' || (look.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  function apply() { R.setAttribute('data-theme', dark ? 'dark' : 'light'); }
  apply();
  document.getElementById('theme').onclick = function () { dark = !dark; look.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('acxst_look', JSON.stringify(look)); } catch (e) {} apply(); };
  if (get('acxst_user')) Array.prototype.forEach.call(document.querySelectorAll('.open'), function (a) { a.textContent = 'Open app'; a.href = 'index.html'; });
})();
