(() => {
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const smooth = (p, e0, e1) => { const t = clamp((p - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t); };
  document.getElementById('yr').textContent = new Date().getFullYear();

  /* ---------- split words (seeded so it's identical every load) ---------- */
  function rng(seed){ let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }
  document.querySelectorAll('.split').forEach((el, n) => {
    const text = el.textContent.trim(), words = text.split(' '), r = rng(7 + n * 31);
    el.textContent = '';
    const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = text; el.appendChild(sr);
    const vis = document.createElement('span'); vis.setAttribute('aria-hidden', 'true');
    words.forEach((w, i) => {
      const s = document.createElement('span'); s.className = 'w';
      s.textContent = w + (i < words.length - 1 ? ' ' : '');
      s.style.setProperty('--th', ((i / words.length) * 0.5 + r() * 0.05).toFixed(3));
      vis.appendChild(s);
    });
    el.appendChild(vis);
  });

  /* ---------- hero ---------- */
  const hero = document.querySelector('.hero');
  const stage = document.getElementById('stage');
  const video = document.getElementById('hero');
  const posterLayer = document.getElementById('poster');
  const ring = document.getElementById('ring');
  const cue = document.getElementById('cue');
  const chip = document.getElementById('chip');
  const bands = [...document.querySelectorAll('.band')].map(el => ({
    el, a: +el.dataset.a, b: +el.dataset.b, ramp: el.dataset.ramp ? +el.dataset.ramp : 0, op: -1, k: -1, live: null
  }));
  const VIDEO_URL = 'assets/hero-scrub.mp4?v=20261224b', VIDEO_BYTES = 4324559;

  function heroProgress(){
    const r = hero.getBoundingClientRect();
    const range = hero.offsetHeight - stage.offsetHeight;
    return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
  }

  let seekBusy = false, pendingTime = null;
  function requestSeek(t){
    if (!video.duration) return;
    if (seekBusy){ pendingTime = t; return; }
    seekBusy = true; video.currentTime = t;
  }
  video.addEventListener('seeked', () => {
    seekBusy = false;
    if (pendingTime !== null){ const t = pendingTime; pendingTime = null; requestSeek(t); }
  });
  video.addEventListener('error', () => { seekBusy = false; pendingTime = null; failVideo(); });

  let loadK = 0, loadStart = 0;
  function loadRamp(now){
    if (!loadStart) loadStart = now;
    loadK = clamp((now - loadStart) / 1400, 0, 1);
    loadK = loadK * loadK * (3 - 2 * loadK);
    updateCaptions(shown);
    if (loadK < 1) requestAnimationFrame(loadRamp);
  }

  let chipOp = -1, cueOn = null;
  function updateCaptions(p){
    bands.forEach((B, i) => {
      const f = Math.min(0.07, (B.b - B.a) / 3);
      const inE = i === 0 ? 1 : smooth(p, B.a, B.a + f);
      const outE = i === bands.length - 1 ? 1 : 1 - smooth(p, B.b - f, B.b);
      const op = inE * outE;
      const ramp = B.ramp || Math.min(0.05, (B.b - B.a) * 0.35);
      let k = clamp((p - B.a) / ramp, 0, 1);
      if (i === 0) k = Math.max(k, loadK);
      if (Math.abs(op - B.op) > 0.004 || (op === 0) !== (B.op === 0)){ B.op = op; B.el.style.opacity = op.toFixed(3); }
      if (Math.abs(k - B.k) > 0.008 || (k === 1 && B.k !== 1) || (k === 0 && B.k !== 0)){ B.k = k; B.el.style.setProperty('--k', k.toFixed(3)); }
      const live = op > 0.5;
      if (live !== B.live){ B.live = live; B.el.classList.toggle('live', live); }
    });
    const co = smooth(p, 0.8, 0.92);
    if (Math.abs(co - chipOp) > 0.01){ chipOp = co; chip.style.opacity = co.toFixed(2); }
    const c = p < 0.03;
    if (c !== cueOn && ring.classList.contains('done')){ cueOn = c; cue.classList.toggle('on', c); }
  }

  let target = 0, shown = 0, rafId = null, lastTick = 0, heroOnScreen = true;
  function tick(now){
    const dt = Math.min(100, now - (lastTick || now)); lastTick = now;
    shown += (target - shown) * (1 - Math.pow(1 - 0.16, dt / 16.667));
    if (Math.abs(target - shown) < 0.0005){ shown = target; rafId = null; lastTick = 0; }
    else rafId = requestAnimationFrame(tick);
    if (phoneOn) drawPhone(shown);
    else if (video.duration) requestSeek(shown * (video.duration - 0.05));
    updateCaptions(shown);
  }
  function onScroll(){
    target = heroProgress();
    if (rafId === null && heroOnScreen) rafId = requestAnimationFrame(tick);
  }
  new IntersectionObserver(e => { heroOnScreen = e[0].isIntersecting; if (heroOnScreen) onScroll(); }).observe(hero);

  /* ---------- phone animation: 96 pictures packed in one file ---------- */
  const PHONE = matchMedia('(max-width:720px) and (max-aspect-ratio:2/3) and (prefers-reduced-motion:no-preference)');
  const PHONE_URL = 'assets/hero-phone.bin?v=20261228a';
  const canvas = document.getElementById('heroPhone'), ctx = canvas.getContext('2d');
  const pics = []; let picCount = 0, picShown = -1, phoneOn = false, phoneInit = false;
  function drawPhone(p){
    if (!picCount) return;
    let i = Math.round(p * (picCount - 1));
    while (i > 0 && !pics[i]) i--;            // not loaded yet: use the nearest earlier picture
    if (!pics[i] || i === picShown) return;
    picShown = i; ctx.drawImage(pics[i], 0, 0, canvas.width, canvas.height);
  }
  function initPhoneOnce(){
    if (phoneInit) return; phoneInit = true;
    posterLayer.style.backgroundImage = "url('assets/hero-phone-start.jpg')";
    requestAnimationFrame(loadRamp);
    loadPhone().catch(() => {
      if (pics.length > 20) return;           // enough arrived to be useful
      document.documentElement.classList.remove('phone-scrub'); applyHeroMode();
    });
  }
  async function loadPhone(){
    const res = await fetch(PHONE_URL);
    if (!res.ok) throw new Error('phone ' + res.status);
    const reader = res.body.getReader();
    let buf = new Uint8Array(2400000), got = 0, sizes = null, at = 0, n = 0;
    for (;;){
      const { done, value } = await reader.read();
      if (value){
        if (got + value.length > buf.length){ const b = new Uint8Array((got + value.length) * 2); b.set(buf.subarray(0, got)); buf = b; }
        buf.set(value, got); got += value.length;
      }
      if (!sizes && got >= 4){
        const dv = new DataView(buf.buffer), c = dv.getUint32(0, true);
        if (got >= 4 + c * 4){ sizes = Array.from({ length: c }, (_, i) => dv.getUint32(4 + i * 4, true)); at = 4 + c * 4; picCount = c; }
      }
      while (sizes && n < sizes.length && got >= at + sizes[n]){
        pics[n] = await createImageBitmap(new Blob([buf.slice(at, at + sizes[n])], { type: 'image/jpeg' }));
        at += sizes[n]; n++;
        if (n === 1 || Math.round(shown * (picCount - 1)) >= n - 1) drawPhone(shown);
        if (n % 6 === 0) ring.style.setProperty('--ld', Math.round(126 * (1 - n / sizes.length)));
      }
      if (done) break;
    }
    if (!sizes || n < sizes.length) throw new Error('phone file incomplete');
    ring.style.setProperty('--ld', 0); ring.classList.add('done'); cueOn = null; updateCaptions(shown);
  }

  /* ---------- phones: the first swipe up plays the whole animation ----------
     Swiping up again while it plays changes nothing. A tap or a swipe down hands control back. */
  const PLAY_MS = 6500;                       // how long the full animation takes
  let played = false, playing = false, swallow = false, startY = 0, startX = 0;
  function playHero(){
    played = playing = true;
    const top = hero.getBoundingClientRect().top + scrollY, from = heroProgress();
    let p = from, last = 0, waited = 0;
    requestAnimationFrame(function step(now){
      if (!playing) return;
      const dt = last ? Math.min(50, now - last) : 16; last = now;
      const next = Math.min(1, p + dt / PLAY_MS);
      const ready = picCount ? (pics.length - 1) / (picCount - 1) : 0;
      if (next > ready && waited < 4000) waited += dt;   // slow internet: wait a little for the pictures
      else p = next;
      const range = hero.offsetHeight - stage.offsetHeight;
      scrollTo({ top: Math.ceil(top + range * p), behavior: 'instant' });
      if (p < 1) requestAnimationFrame(step); else playing = false;
    });
  }
  addEventListener('touchstart', e => {
    startY = e.touches[0].clientY; startX = e.touches[0].clientX; swallow = false;
  }, { passive: true });
  hero.addEventListener('touchmove', e => {
    if (!phoneOn || !scrubOn || e.touches.length > 1) return;
    const up = startY - e.touches[0].clientY, side = Math.abs(startX - e.touches[0].clientX);
    if (!swallow){
      if (playing && up < 0){ playing = false; return; }
      if (up <= 0 || up < side) return;
      if (!playing && (played || heroProgress() > 0.02)) return;
      if (!e.cancelable) return;
      swallow = true;
      if (!playing) playHero();
    }
    if (e.cancelable) e.preventDefault();
  }, { passive: false });
  addEventListener('touchend', () => { if (playing && !swallow) playing = false; }, { passive: true });

  let heroInit = false;
  function initHeroOnce(){
    if (heroInit) return; heroInit = true;
    posterLayer.style.backgroundImage = "url('assets/hero-poster.jpg')";
    let started = false;
    const start = () => { if (started) return; started = true; loadHeroBlob().catch(failVideo); };
    const img = new Image(); img.onload = start; img.onerror = start; img.src = 'assets/hero-poster.jpg';
    setTimeout(start, 4000);
    requestAnimationFrame(loadRamp);
  }
  async function loadHeroBlob(){
    const ctrl = new AbortController();
    let watchdog = setTimeout(() => ctrl.abort(), 20000);
    const res = await fetch(VIDEO_URL, { priority: 'low', signal: ctrl.signal });
    if (!res.ok) throw new Error('video ' + res.status);
    const total = Number(res.headers.get('Content-Length')) || VIDEO_BYTES;
    const reader = res.body.getReader(); const chunks = []; let got = 0, lastRing = 0;
    for (;;){
      const { done, value } = await reader.read();
      if (done) break;
      clearTimeout(watchdog); watchdog = setTimeout(() => ctrl.abort(), 20000);
      chunks.push(value); got += value.length;
      const frac = Math.min(1, got / total), now = performance.now();
      if (now - lastRing > 100 || frac === 1){ lastRing = now; ring.style.setProperty('--ld', Math.round(126 * (1 - frac))); }
    }
    clearTimeout(watchdog);
    ring.style.setProperty('--ld', 0);
    video.src = URL.createObjectURL(new Blob(chunks, { type: 'video/mp4' }));
    video.load();
    video.addEventListener('canplay', () => {
      requestSeek(heroProgress() * (video.duration - 0.05));
      stage.classList.add('video-ready');
      setTimeout(() => { ring.classList.add('done'); cueOn = null; updateCaptions(shown); }, 400);
    }, { once: true });
  }
  function failVideo(){
    ring.classList.add('done'); cueOn = null; updateCaptions(shown);
    stage.classList.add('video-failed');
    posterLayer.style.backgroundImage = "url('assets/hero-ending.jpg')";
  }

  /* ---------- the five live gates ---------- */
  const GATES = [
    '(max-width: 720px)',
    '(orientation: portrait) and (max-width: 1024px)',
    '(orientation: portrait) and (pointer: coarse)',
    '(orientation: landscape) and (pointer: coarse) and (max-height: 560px)',
    '(prefers-reduced-motion: reduce)'
  ];
  let scrubOn = false;
  function enableScrub(){
    if (scrubOn) return; scrubOn = true;
    phoneOn ? initPhoneOnce() : initHeroOnce();
    addEventListener('scroll', onScroll, { passive: true });
    bands.forEach(b => { b.op = -1; b.k = -1; b.live = null; });
    unpinFinalStates();
    target = shown = heroProgress();
    updateCaptions(shown);
    onScroll();
  }
  function disableScrub(){
    if (!scrubOn) return; scrubOn = false;
    removeEventListener('scroll', onScroll);
    if (rafId !== null){ cancelAnimationFrame(rafId); rafId = null; }
  }
  function applyHeroMode(){
    const phone = PHONE.matches && document.documentElement.classList.contains('phone-scrub');
    if (phone !== phoneOn){ disableScrub(); phoneOn = phone; }
    !phone && GATES.some(q => matchMedia(q).matches) ? disableScrub() : enableScrub();
  }
  PHONE.addEventListener('change', applyHeroMode);
  const MQLS = GATES.map(q => matchMedia(q));
  MQLS.forEach(m => m.addEventListener('change', applyHeroMode));

  /* ---------- nav: solid after hero, waxing crescent over the whole page ---------- */
  const nav = document.querySelector('.nav'), waxcut = document.getElementById('waxcut');
  let waxLast = -1, solidLast = null, navQueued = false;
  function navUpdate(){
    navQueued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? clamp(scrollY / max, 0, 1) : 0;
    const cx = (25 + p * 11).toFixed(1);
    if (waxcut && cx !== waxLast){ waxLast = cx; waxcut.setAttribute('cx', cx); }
    const heroEnd = scrubOn ? hero.offsetTop + hero.offsetHeight - innerHeight * 0.5 : innerHeight * 0.6;
    const solid = scrollY > heroEnd;
    if (solid !== solidLast){ solidLast = solid; nav.classList.toggle('solid', solid); }
  }
  addEventListener('scroll', () => { if (!navQueued){ navQueued = true; requestAnimationFrame(navUpdate); } }, { passive: true });
  addEventListener('resize', navUpdate);

  /* ---------- entrances ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting && !e.target.classList.contains('in')){
      e.target.classList.add('in');
      const sts = e.target.querySelectorAll('.st');
      const longest = sts.length ? 900 + (sts.length) * 110 + 200 : 1800;
      setTimeout(() => e.target.classList.add('settled'), longest);
    }
  }), { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('[data-in]').forEach(el => io.observe(el));

  /* living elements run only while on screen */
  const liveIO = new IntersectionObserver(entries => entries.forEach(e => {
    e.target.classList.toggle('offscreen', !e.isIntersecting);
    e.target.classList.toggle('vis', e.isIntersecting);
  }));
  document.querySelectorAll('[data-in], .stage').forEach(el => liveIO.observe(el));
  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));


  /* ---------- reduced motion, live both ways ---------- */
  function pinToFinalStates(){
    document.body.classList.add('pinned');
  }
  function unpinFinalStates(){
    document.body.classList.remove('pinned');
  }
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', e => { e.matches ? pinToFinalStates() : applyHeroMode(); });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) pinToFinalStates();

  /* ---------- order form: builds a WhatsApp message ---------- */
  const form = document.getElementById('orderForm');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim(), item = form.item.value.trim(), height = form.height.value.trim();
    if (!name){ form.name.focus(); return; }
    if (!item){ form.item.focus(); return; }
    let msg = `Salaam Fathiya Apparel, my name is ${name}. I'm looking for: ${item}.`;
    if (height) msg += ` My height is ${height}.`;
    if (window.FATHIYA_OFFER && window.FATHIYA_OFFER.active) msg += ` My New Year code: ${window.FATHIYA_OFFER.code}.`;
    window.open('https://wa.me/254722801020?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    form.classList.add('sent');
  });

  applyHeroMode();
  navUpdate();
})();
