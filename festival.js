/* Divyalux festival themes.
   A festival look switches on and off by itself on the dates below (India time), on the
   login screens, the splash, the app bar above every portal (office, vendor, staff) and the
   home page. Nothing changes inside the portals' own pages.

   Add a festival: one more entry in FESTIVALS.
     from / to : 'MM-DD' repeats every year (e.g. Christmas), 'YYYY-MM-DD' for one year only
                 (e.g. Diwali, Holi, whose dates move). Both days are included.
     greet     : the short greeting line, English and Hindi.
     colors    : a = main accent (gold), b = second accent.
     garland   : 'pine' draws the evergreen garland at the top of the login screens.
     snow      : true for a light, slow snowfall on the login screens only.
   Preview any time: open app.html?fest=christmas (or ?fest=off to hide it). */
(function () {
  var FESTIVALS = [
    {
      id: 'christmas', from: '12-20', to: '12-26',
      greet: { en: "Season’s Greetings from Divyalux", hi: 'Divyalux की ओर से क्रिसमस की हार्दिक शुभकामनाएँ' },
      colors: { a: '#d9ab4b', b: '#a3132f' },
      garland: 'pine', snow: true
    }
  ];

  // today's date in India (IST, UTC+5:30) as YYYY-MM-DD, whatever the phone's time zone
  function todayIST(now) { return new Date((now || Date.now()) + 330 * 60000).toISOString().slice(0, 10); }

  // which festival (if any) is on for a given YYYY-MM-DD
  function pick(day, list) {
    list = list || FESTIVALS;
    var md = day.slice(5);
    for (var i = 0; i < list.length; i++) {
      var f = list[i], a = f.from, b = f.to;
      if (a.length === 10) { if (day >= a && day <= b) return f; continue; }
      if (a <= b ? (md >= a && md <= b) : (md >= a || md <= b)) return f;   // 'MM-DD' ranges may cross 31 Dec
    }
    return null;
  }
  function byId(id) { for (var i = 0; i < FESTIVALS.length; i++) if (FESTIVALS[i].id === id) return FESTIVALS[i]; return null; }

  if (typeof module !== 'undefined' && module.exports) { module.exports = { pick: pick, todayIST: todayIST, FESTIVALS: FESTIVALS }; return; }

  var fest = null, q = '';
  try { q = (new URLSearchParams(location.search).get('fest') || '').toLowerCase(); } catch (e) {}
  if (window.DV_FEST_FORCE) q = String(window.DV_FEST_FORCE).toLowerCase();
  fest = q === 'off' ? null : q ? byId(q) : pick(todayIST());
  window.DV_FEST = { active: fest ? fest.id : null, pick: pick, todayIST: todayIST, list: FESTIVALS };
  if (!fest) return;

  var A = fest.colors.a, B = fest.colors.b, doc = document, root = doc.documentElement;
  root.classList.add('fest', 'fest-' + fest.id);
  var lang = 'en'; try { lang = localStorage.getItem('dv-lang') === 'hi' ? 'hi' : 'en'; } catch (e) {}
  var svg = function (s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")'; };

  // evergreen swag with holly, berries and two hanging baubles (one deep red, one gold); repeats across the screen
  var HOLLY = "<g id='h'><path d='M0 0C5-6 13-7 19-3C14 1 7 3 0 0Z' transform='rotate(-25)' fill='#1d5c36'/><path d='M0 0C5-6 13-7 19-3C14 1 7 3 0 0Z' transform='scale(-1 1) rotate(-25)' fill='#24693f'/><circle cx='-3' cy='4' r='3.2' fill='#b3122e'/><circle cx='3.2' cy='4.6' r='3.2' fill='#c8203a'/><circle cx='0' cy='-.6' r='2.8' fill='#9e1028'/></g>";
  var SWAG = 'M0 10Q120 44 240 10Q360 44 480 10';
  var GARLAND = "<svg xmlns='http://www.w3.org/2000/svg' width='480' height='64' viewBox='0 0 480 64'><defs>" +
    "<radialGradient id='r' cx='.35' cy='.32' r='.75'><stop offset='0' stop-color='#e8566c'/><stop offset='.5' stop-color='#a3132f'/><stop offset='1' stop-color='#5a0918'/></radialGradient>" +
    "<radialGradient id='g' cx='.35' cy='.32' r='.75'><stop offset='0' stop-color='#fff3cc'/><stop offset='.5' stop-color='#d9ab4b'/><stop offset='1' stop-color='#7d5210'/></radialGradient>" + HOLLY + "</defs>" +
    "<g fill='none' stroke-linecap='round'><path d='" + SWAG + "' stroke='#123828' stroke-width='12'/><path d='" + SWAG + "' stroke='#2a6b47' stroke-width='10' stroke-dasharray='1.5 3'/>" +
    "<path d='M0 7Q120 41 240 7Q360 41 480 7' stroke='#3f8a5e' stroke-width='5' stroke-dasharray='1 4'/><path d='M0 13Q120 47 240 13Q360 47 480 13' stroke='#d9ab4b' stroke-width='1.3' stroke-dasharray='14 7'/>" +
    "<path d='M120 27V36M360 27V36' stroke='#d9ab4b' stroke-width='1'/></g>" +
    "<rect x='116.5' y='35' width='7' height='4' rx='1' fill='#c99a3c'/><circle cx='120' cy='47' r='8.5' fill='url(#r)'/><ellipse cx='117' cy='43.5' rx='2.4' ry='1.5' fill='#fff' opacity='.35'/>" +
    "<rect x='356.5' y='35' width='7' height='4' rx='1' fill='#c99a3c'/><circle cx='360' cy='47' r='8.5' fill='url(#g)'/><ellipse cx='357' cy='43.5' rx='2.4' ry='1.5' fill='#fff' opacity='.45'/>" +
    "<use href='#h' x='0' y='11'/><use href='#h' x='240' y='11'/><use href='#h' x='480' y='11'/></svg>";
  // a thin string of small red and gold lights under the app bar
  var LIGHTS = "<svg xmlns='http://www.w3.org/2000/svg' width='28' height='8' viewBox='0 0 28 8'><path d='M0 1.5Q7 4 14 1.5T28 1.5' fill='none' stroke='#2a6b47' stroke-width='1'/>" +
    "<circle cx='7' cy='4.6' r='2.1' fill='" + B + "'/><circle cx='21' cy='4.6' r='2.1' fill='" + A + "'/></svg>";
  var SPRIG = "<svg class='fx-holly' viewBox='-12 -12 24 22' aria-hidden='true'><path d='M0 0C5-6 13-7 19-3C14 1 7 3 0 0Z' transform='rotate(-25)' fill='#2f7d4d'/><path d='M0 0C5-6 13-7 19-3C14 1 7 3 0 0Z' transform='scale(-1 1) rotate(-25)' fill='#3a9159'/><circle cx='-3' cy='4' r='3.2' fill='#c8203a'/><circle cx='3.2' cy='4.6' r='3.2' fill='#e0344f'/><circle cx='0' cy='-.6' r='2.8' fill='#b3122e'/></svg>";

  var css =
    ':root{--fa:' + A + ';--fb:' + B + '}' +
    // login, sign-up, forgot PIN, app lock: warm gold glow at the top, a touch of deep red at the corner
    'html.fest #login,html.fest #lock,html.fest #setlock,html.fest #fp,html.fest #su{background:radial-gradient(620px 420px at 50% -12%,rgba(217,171,75,.20),transparent),radial-gradient(520px 320px at 100% 112%,rgba(163,19,47,.22),transparent),radial-gradient(420px 300px at 0% 105%,rgba(52,211,153,.10),transparent)}' +
    'html.fest .fx-greet{margin:-14px 0 20px;color:#ecc77d;font:italic 500 15px/1.4 Georgia,"Times New Roman",serif;letter-spacing:.3px;text-align:center}' +
    'html.fest .fx-greet::before,html.fest .fx-greet::after{content:"\\2726";font-style:normal;font-size:10px;color:var(--fa);margin:0 8px;vertical-align:2px}' +
    'html.fest #splash .fx-greet{margin:2px 0 0}' +
    'html.fest #splash .logo,html.fest #login .box>.logo{box-shadow:0 0 0 2px rgba(217,171,75,.65),0 0 34px rgba(217,171,75,.28),0 6px 24px rgba(0,0,0,.35)}' +
    'html.fest #login .card{border-top-color:rgba(217,171,75,.5)}' +
    'html.fest .bar{position:relative;z-index:3}' +
    'html.fest .bar::after{content:"";position:absolute;left:0;right:0;bottom:-5px;height:8px;background:' + svg(LIGHTS) + ' repeat-x;background-size:auto 8px;pointer-events:none}' +
    'html.fest .bar .fx-holly{position:absolute;left:31px;bottom:4px;width:15px;height:14px;pointer-events:none;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}' +
    '#fx-garland{position:fixed;left:0;right:0;top:0;height:calc(54px + env(safe-area-inset-top));background:' + svg(GARLAND) + ' repeat-x left bottom;background-size:auto 54px;pointer-events:none;z-index:1;filter:drop-shadow(0 4px 6px rgba(0,0,0,.35))}' +
    '#fx-snow{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}' +
    '#app.on~#fx-garland,#app.on~#fx-snow{display:none}' +
    'html.fest .lang{top:calc(62px + env(safe-area-inset-top));z-index:2}' +
    'html.fest #login,html.fest #su,html.fest #fp,html.fest #lock,html.fest #setlock{padding-top:calc(62px + env(safe-area-inset-top))}' +
    // home page (index.html)
    '.fx-ribbon{position:relative;text-align:center;padding:9px 12px 13px;font:italic 500 14px/1.3 Georgia,"Times New Roman",serif;color:#ecc77d;background:linear-gradient(90deg,rgba(163,19,47,.28),rgba(11,31,26,0) 30%,rgba(11,31,26,0) 70%,rgba(163,19,47,.28))}' +
    '.fx-ribbon::after{content:"";position:absolute;left:0;right:0;bottom:0;height:8px;background:' + svg(LIGHTS) + ' repeat-x;background-size:auto 8px}' +
    '@media (prefers-reduced-motion:reduce){#fx-snow{display:none}}';

  var st = doc.createElement('style'); st.id = 'fx-style'; st.textContent = css;
  (doc.head || root).appendChild(st);

  function greetEl(tag) {
    var p = doc.createElement(tag || 'p'); p.className = 'fx-greet';
    p.setAttribute('data-en', fest.greet.en); p.setAttribute('data-hi', fest.greet.hi);
    p.textContent = fest.greet[lang]; return p;
  }

  function decorate() {
    var app = doc.getElementById('app');
    if (app) {   // the app (app.html)
      var tag = doc.querySelector('#login .tag'); if (tag) tag.parentNode.insertBefore(greetEl(), tag.nextSibling);
      var sp = doc.getElementById('splash'); if (sp) sp.appendChild(greetEl());
      var bl = doc.querySelector('.bar .logo'); if (bl) bl.insertAdjacentHTML('afterend', SPRIG);
      if (fest.garland === 'pine') { var g = doc.createElement('div'); g.id = 'fx-garland'; g.setAttribute('aria-hidden', 'true'); doc.body.appendChild(g); }
      if (fest.snow) snow();
    } else if (doc.querySelector('header.top')) {   // the home page (index.html)
      var r = doc.createElement('div'); r.className = 'fx-ribbon'; r.textContent = fest.greet.en; r.setAttribute('role', 'note');
      doc.body.insertBefore(r, doc.body.firstChild);
    }
  }

  // light, slow snowfall on the login screens; stops inside the portals, in the background, and for "reduce motion"
  function snow() {
    try { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; } catch (e) {}
    var c = doc.createElement('canvas'); c.id = 'fx-snow'; c.setAttribute('aria-hidden', 'true'); doc.body.appendChild(c);
    var x = c.getContext('2d'), W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2), flakes = [], N = 26, last = 0;
    function size() { W = innerWidth; H = innerHeight; c.width = W * dpr; c.height = H * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function flake(top) { return { x: Math.random() * W, y: top ? -10 : Math.random() * H, r: .8 + Math.random() * 1.6, v: .25 + Math.random() * .45, d: Math.random() * 6.28, o: .25 + Math.random() * .35 }; }
    size(); addEventListener('resize', size);
    for (var i = 0; i < N; i++) flakes.push(flake(false));
    function frame(t) {
      requestAnimationFrame(frame);
      if (doc.hidden || (doc.getElementById('app') || {}).classList.contains('on')) return;
      var dt = Math.min(48, t - (last || t)) / 16.7; last = t;
      x.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i]; f.y += f.v * dt; f.d += .01 * dt; f.x += Math.sin(f.d) * .3 * dt;
        if (f.y > H + 6) flakes[i] = f = flake(true);
        x.beginPath(); x.arc(f.x, f.y, f.r, 0, 6.283); x.fillStyle = 'rgba(255,255,255,' + f.o + ')'; x.fill();
      }
    }
    requestAnimationFrame(frame);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', decorate); else decorate();
})();
