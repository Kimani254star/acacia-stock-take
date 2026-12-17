/* landing page: theme (shared with the app) and button label when already signed in */
(function () {
  function get(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  var R = document.documentElement, look = get('acxst_look') || {};
  var dark = look.theme === 'dark' || (look.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
  function apply() { R.setAttribute('data-theme', dark ? 'dark' : 'light'); }
  apply();
  var t = document.getElementById('themeToggle');
  function icon() { t.firstElementChild.className = 'fa-solid ' + (dark ? 'fa-sun' : 'fa-moon'); }
  icon();
  t.onclick = function () { dark = !dark; look.theme = dark ? 'dark' : 'light'; try { localStorage.setItem('acxst_look', JSON.stringify(look)); } catch (e) {} apply(); icon(); };
  var s = document.querySelectorAll('.hero-slide'), n = 0;
  setInterval(function () { s[n].classList.remove('active'); n = (n + 1) % s.length; s[n].classList.add('active'); }, 6000);
  if (get('acxst_user')) Array.prototype.forEach.call(document.querySelectorAll('.open'), function (a) { a.textContent = 'Open app'; a.href = 'index.html'; });
})();
