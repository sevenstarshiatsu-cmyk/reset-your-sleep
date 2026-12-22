/**
 * The light-mode engine, as one plain script. It runs inline in <head> before
 * first paint, so a reader who opens the companion at 3am never sees a flash
 * of cream. It also defines window.__rys for the mode control to reuse.
 *
 * Every visit starts in the mode that matches the device's clock: day, dusk,
 * night, then red late at night. Nothing asks for location; sunrise and sunset
 * are computed on the device from its time zone. The reader can pick another
 * mode by hand. That choice lasts for the visit, eight hours at most, and is
 * kept in sessionStorage under "rys:light".
 */
export const LIGHT_SCRIPT = String.raw`
(function () {
  var CITIES = {
    byron: { name: 'Byron Bay', lat: -28.64, lng: 153.61 },
    brisbane: { name: 'Brisbane', lat: -27.47, lng: 153.03 },
    sydney: { name: 'Sydney', lat: -33.87, lng: 151.21 },
    canberra: { name: 'Canberra', lat: -35.28, lng: 149.13 },
    melbourne: { name: 'Melbourne', lat: -37.81, lng: 144.96 },
    hobart: { name: 'Hobart', lat: -42.88, lng: 147.33 },
    adelaide: { name: 'Adelaide', lat: -34.93, lng: 138.6 },
    perth: { name: 'Perth', lat: -31.95, lng: 115.86 },
    darwin: { name: 'Darwin', lat: -12.46, lng: 130.84 },
    cairns: { name: 'Cairns', lat: -16.92, lng: 145.77 },
    auckland: { name: 'Auckland', lat: -36.85, lng: 174.76 },
    london: { name: 'London', lat: 51.51, lng: -0.13 },
    newyork: { name: 'New York', lat: 40.71, lng: -74.01 },
    losangeles: { name: 'Los Angeles', lat: 34.05, lng: -118.24 },
    singapore: { name: 'Singapore', lat: 1.35, lng: 103.82 }
  };
  // The device's own time zone picks the nearest city, so no one is asked
  // where they live. Any other zone uses rough coordinates for that zone,
  // looked up once from /zones.json and remembered on the device; until then
  // the clock's offset from UTC gives an approximate longitude.
  var ZONES = {
    'Australia/Brisbane': 'brisbane', 'Australia/Lindeman': 'brisbane',
    'Australia/Sydney': 'sydney', 'Australia/ACT': 'canberra', 'Australia/Canberra': 'canberra',
    'Australia/Melbourne': 'melbourne', 'Australia/Hobart': 'hobart',
    'Australia/Adelaide': 'adelaide', 'Australia/Broken_Hill': 'adelaide',
    'Australia/Perth': 'perth', 'Australia/Darwin': 'darwin',
    'Pacific/Auckland': 'auckland', 'Europe/London': 'london', 'Europe/Dublin': 'london',
    'America/New_York': 'newyork', 'America/Toronto': 'newyork',
    'America/Los_Angeles': 'losangeles', 'America/Vancouver': 'losangeles',
    'Asia/Singapore': 'singapore', 'Asia/Kuala_Lumpur': 'singapore'
  };
  function tz() {
    try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { return ''; }
  }
  function zoneCity() { return ZONES[tz()] || 'zone'; }
  function zoneCoords() {
    var z = tz();
    try {
      var g = JSON.parse(localStorage.getItem('rys:geo') || 'null');
      if (g && g.zone === z) return g;
    } catch (e) {}
    // Standard (winter) offset, so summer time does not shift the guess.
    var y = new Date().getFullYear();
    var off = Math.max(new Date(y, 0, 1).getTimezoneOffset(), new Date(y, 6, 1).getTimezoneOffset());
    return { zone: z, lat: 0, lng: -off / 4, rough: true };
  }
  var RAD = Math.PI / 180;

  // Sunrise and sunset for the local calendar day of 'now', as epoch ms.
  function sunTimes(now, lat, lng) {
    var d = new Date(now);
    var noon = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12).getTime();
    var jd = noon / 86400000 + 2440587.5;
    var n = Math.round(jd - 2451545.0 + 0.0008);
    var js = n - lng / 360;
    var M = (357.5291 + 0.98560028 * js) % 360;
    var C = 1.9148 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 0.0003 * Math.sin(3 * M * RAD);
    var L = (M + C + 180 + 102.9372) % 360;
    var jt = 2451545.0 + js + 0.0053 * Math.sin(M * RAD) - 0.0069 * Math.sin(2 * L * RAD);
    var dec = Math.asin(Math.sin(L * RAD) * Math.sin(23.4397 * RAD));
    var cosW = (Math.sin(-0.833 * RAD) - Math.sin(lat * RAD) * Math.sin(dec)) / (Math.cos(lat * RAD) * Math.cos(dec));
    cosW = Math.max(-1, Math.min(1, cosW));
    var w = Math.acos(cosW) / RAD;
    var toMs = function (j) { return (j - 2440587.5) * 86400000; };
    return { rise: toMs(jt - w / 360), set: toMs(jt + w / 360) };
  }

  function at(now, h, m) {
    var d = new Date(now);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m).getTime();
  }

  // day until 45 min before sunset; dusk until 75 min after; night until
  // 11 pm; red from 11 pm until sunrise.
  function schedule(now, city) {
    var c = CITIES[city] || (city === 'zone' ? zoneCoords() : null);
    var t = c ? sunTimes(now, c.lat, c.lng) : { rise: at(now, 6, 0), set: at(now, 18, 30) };
    var duskFrom = t.set - 45 * 60000;
    var nightFrom = t.set + 75 * 60000;
    var redFrom = Math.max(at(now, 23, 0), nightFrom + 60 * 60000);
    return { rise: t.rise, set: t.set, duskFrom: duskFrom, nightFrom: nightFrom, redFrom: redFrom };
  }

  function resolve(now, settings) {
    var s = settings || {};
    if (s.mode && s.mode !== 'auto') return s.mode;
    var k = schedule(now, s.city || zoneCity());
    if (now < k.rise) return 'red';
    if (now < k.duskFrom) return 'day';
    if (now < k.nightFrom) return 'dusk';
    if (now < k.redFrom) return 'night';
    return 'red';
  }

  var HOLD = 8 * 3600000;
  function read() {
    try {
      var s = JSON.parse(sessionStorage.getItem('rys:light') || 'null');
      if (s && (s.mode === 'day' || s.mode === 'dusk' || s.mode === 'night') && Date.now() < s.until) return s;
      sessionStorage.removeItem('rys:light');
      localStorage.removeItem('rys:light'); // choices saved by the earlier switch
    } catch (e) {}
    return {};
  }

  // The switch has three positions; night covers the late red light too.
  // Picking the one the clock would pick hands control back to the clock.
  function choose(mode) {
    var clock = resolve(Date.now(), {});
    var next = {};
    if (mode !== (clock === 'red' ? 'night' : clock)) next = { mode: mode, until: Date.now() + HOLD };
    try {
      if (next.mode) sessionStorage.setItem('rys:light', JSON.stringify(next));
      else sessionStorage.removeItem('rys:light');
    } catch (e) {}
    return apply(next);
  }

  // ?light=night (or day, dusk, red) previews one mode without saving it.
  function previewMode() {
    try {
      var m = new URLSearchParams(location.search).get('light');
      return m === 'day' || m === 'dusk' || m === 'night' || m === 'red' ? m : null;
    } catch (e) { return null; }
  }

  function apply(settings) {
    var s = settings || read();
    var p = !settings && previewMode();
    // The night screen and the pack's 3am card are always red: they are
    // opened in the dark.
    if (!settings && (location.pathname === '/night' || location.pathname === '/pack/3am')) p = 'red';
    if (p) s = { mode: p, city: s.city };
    var mode = resolve(Date.now(), s);
    document.documentElement.setAttribute('data-mode', mode);
    document.documentElement.setAttribute('data-mode-source', p ? 'preview' : s.mode && s.mode !== 'auto' ? 'manual' : 'auto');
    return mode;
  }

  // Opened in the small hours (from 45 minutes after bedtime until sunrise),
  // the wind-down page shows its night section first. ?night=1 previews it.
  function nightView() {
    try {
      if (location.pathname !== '/wind-down') return;
      if (sessionStorage.getItem('rys:fullpage')) return;
      var q = new URLSearchParams(location.search).get('night');
      var now = Date.now();
      var b = (localStorage.getItem('rys:bedtime') || '22:30').split(':');
      var d = new Date(now);
      var bed = new Date(d.getFullYear(), d.getMonth(), d.getDate(), +b[0], +b[1]).getTime();
      if (d.getHours() < 12 && +b[0] >= 12) bed -= 86400000;
      var s = read();
      var rise = schedule(now, s.city || zoneCity()).rise;
      if (rise < now) rise += 86400000;
      if (q === '1' || (now >= bed + 45 * 60000 && now < rise && rise - now < 14 * 3600000)) {
        document.documentElement.setAttribute('data-nightview', '');
      }
    } catch (e) {}
  }

  window.__rys = { tz: tz, zoneCoords: zoneCoords, CITIES: CITIES, sunTimes: sunTimes, schedule: schedule, resolve: resolve, read: read, choose: choose, apply: apply };
  apply();
  nightView();
})();
`;
