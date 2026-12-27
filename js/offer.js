/*
  Fathiya Apparel New Year offer.

  Flyer QR codes link to the site with ?offer=NEWYEAR10&src=<place>.
  1. The visitor fills in name + email (WhatsApp number optional) and ticks consent.
  2. The details are sent to SIGNUP_ENDPOINT (a Google Sheet, see fathiya-plan/signup/).
  3. The code is revealed. It is valid for 14 days from that phone's first scan.
  Each flyer place has its own code, so redeemed codes show which flyer worked.
*/
(function () {
  // Paste the Google Apps Script web-app URL here once the sheet is set up.
  const SIGNUP_ENDPOINT = '';

  const OFFER = 'NEWYEAR10';
  const PERCENT = 10;
  const DAYS = 14;
  const SOURCES = {           // flyer place  -> code staff will see
    shop:   'NY10SHOP',       // in the shop / shopping bags
    mosque: 'NY10MOSQUE',     // mosque events
    market: 'NY10MARKET',     // markets and expos
    online: 'NY10ONLINE'      // Instagram, WhatsApp status
  };
  const KEY = 'fathiya_offer_newyear';
  const WA = 'https://wa.me/254722801020?text=';
  const DAY = 86400000;

  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } };
  const write = v => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} };

  const params = new URLSearchParams(location.search);
  const fromQR = (params.get('offer') || '').toUpperCase() === OFFER;
  const srcParam = (params.get('src') || '').toLowerCase();
  let state = read();
  if (fromQR && !state) { state = { start: Date.now(), src: SOURCES[srcParam] ? srcParam : 'flyer', signedUp: false }; write(state); }
  if (fromQR) {
    params.delete('offer'); params.delete('src');
    const q = params.toString();
    history.replaceState(null, '', location.pathname + (q ? '?' + q : '') + location.hash);
  }

  const CODE = state && SOURCES[state.src] ? SOURCES[state.src] : OFFER;
  const now = Date.now();
  const end = state ? state.start + DAYS * DAY : 0;
  const active = !!state && now < end;
  const daysLeft = active ? Math.max(1, Math.ceil((end - now) / DAY)) : 0;
  const endText = state ? new Date(end - 1).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';

  window.FATHIYA_OFFER = { active: active && !!(state && state.signedUp), code: CODE, percent: PERCENT, endText };
  if (!state) return;

  const css = `
  .fo-back{position:fixed;inset:0;z-index:200;background:rgba(8,6,5,.72);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:grid;place-items:center;padding:16px;opacity:0;transition:opacity .45s cubic-bezier(.22,.61,.36,1);overflow-y:auto}
  .fo-back.on{opacity:1}
  .fo-card{position:relative;width:min(440px,100%);background:linear-gradient(180deg,#1f1914,#15110d);border:1px solid rgba(212,162,76,.45);border-radius:22px;padding:2.1rem 1.6rem 1.6rem;text-align:center;color:#f2e9da;box-shadow:0 30px 80px rgba(0,0,0,.6);transform:translateY(16px) scale(.98);transition:transform .6s cubic-bezier(.16,1,.3,1);overflow:hidden}
  .fo-back.on .fo-card{transform:none}
  .fo-card::before{content:"";position:absolute;left:50%;top:-90px;width:260px;height:260px;margin-left:-130px;border-radius:50%;background:radial-gradient(circle,rgba(212,162,76,.22),transparent 70%);pointer-events:none}
  .fo-moon{width:42px;height:42px;margin:0 auto .9rem;filter:drop-shadow(0 0 12px rgba(212,162,76,.5))}
  .fo-eyebrow{font:400 .72rem/1 "DM Mono",monospace;letter-spacing:.24em;text-transform:uppercase;color:#d4a24c}
  .fo-title{font:400 clamp(1.8rem,7vw,2.3rem)/1.08 "Marcellus",Georgia,serif;margin:.7rem 0 .6rem}
  .fo-text{color:#cbbfa9;font:400 .96rem/1.55 "Jost",system-ui,sans-serif;margin:0 auto;max-width:32ch}
  .fo-form{display:grid;gap:.7rem;margin-top:1.2rem;text-align:left}
  .fo-form label{display:grid;gap:.35rem;font:400 .7rem/1 "DM Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:#b9ab95}
  .fo-form input[type=text],.fo-form input[type=email],.fo-form input[type=tel]{font:400 1rem/1.4 "Jost",sans-serif;color:#f2e9da;background:rgba(18,15,12,.7);border:1px solid rgba(185,171,149,.42);border-radius:12px;padding:.75rem .9rem;min-height:46px;width:100%}
  .fo-form input:focus{outline:none;border-color:#d4a24c}
  .fo-consent{display:flex !important;grid-template-columns:none;align-items:flex-start;gap:.6rem !important;font:400 .82rem/1.45 "Jost",sans-serif !important;letter-spacing:0 !important;text-transform:none !important;color:#cbbfa9 !important}
  .fo-consent input{margin-top:.2rem;width:18px;height:18px;accent-color:#d4a24c;flex:none}
  .fo-err{min-height:1.2em;font:400 .85rem/1.3 "Jost",sans-serif;color:#e8a08a;text-align:center}
  .fo-code{display:flex;align-items:center;justify-content:space-between;gap:.6rem;margin:1.3rem 0 .5rem;padding:.55rem .55rem .55rem 1.1rem;border:1px dashed rgba(212,162,76,.7);border-radius:14px;background:rgba(18,15,12,.6)}
  .fo-code b{font:500 1.3rem/1 "DM Mono",monospace;letter-spacing:.1em;color:#e6b862}
  .fo-copy{font:500 .82rem/1 "Jost",sans-serif;border:1px solid rgba(242,233,218,.3);background:transparent;color:#f2e9da;border-radius:10px;padding:.65rem .9rem;cursor:pointer;min-height:40px}
  .fo-copy:hover{border-color:#d4a24c;color:#e6b862}
  .fo-valid{font:400 .8rem/1.5 "DM Mono",monospace;letter-spacing:.04em;color:#b9ab95;margin-top:.4rem}
  .fo-valid strong{color:#f2e9da;font-weight:400}
  .fo-actions{display:grid;gap:.6rem;margin-top:1.3rem}
  .fo-btn{display:flex;align-items:center;justify-content:center;gap:.5rem;min-height:46px;border-radius:999px;font:500 .95rem/1 "Jost",sans-serif;text-decoration:none;cursor:pointer;border:1px solid transparent;width:100%}
  .fo-gold{background:#d4a24c;color:#1a120a}.fo-gold:hover{background:#e6b862}
  .fo-gold[disabled]{opacity:.6;cursor:wait}
  .fo-ghost{border-color:rgba(242,233,218,.3);color:#f2e9da;background:transparent}.fo-ghost:hover{border-color:#d4a24c}
  .fo-x{position:absolute;right:12px;top:12px;width:40px;height:40px;border-radius:50%;border:0;background:transparent;color:#b9ab95;font-size:1.4rem;cursor:pointer}
  .fo-x:hover{color:#f2e9da;background:rgba(242,233,218,.06)}
  .fo-small{font:400 .75rem/1.5 "Jost",sans-serif;color:#9a8d79;margin-top:.8rem}
  .fo-tab{position:fixed;left:16px;bottom:16px;z-index:60;display:flex;align-items:center;gap:.5rem;padding:.7rem 1rem;border-radius:999px;border:1px solid rgba(212,162,76,.55);background:rgba(18,15,12,.88);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#f2e9da;font:500 .85rem/1 "Jost",sans-serif;cursor:pointer;box-shadow:0 10px 30px rgba(0,0,0,.4);min-height:44px}
  .fo-tab span{color:#e6b862}
  .fo-tab:hover{border-color:#e6b862}
  @media (prefers-reduced-motion:reduce){.fo-back,.fo-card{transition:none}}`;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  const moon = '<svg class="fo-moon" viewBox="0 0 40 40" aria-hidden="true"><path d="M26 6a16 16 0 1 0 9 26A13 13 0 1 1 26 6z" fill="#d4a24c"/></svg>';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function signupView() {
    return `<p class="fo-eyebrow">New Year gift</p>
      <h2 class="fo-title" id="fo-title">Unlock ${PERCENT}% off.</h2>
      <p class="fo-text">Tell us where to send your code and New Year offers.</p>
      <form class="fo-form" novalidate>
        <label>Your name<input type="text" name="name" autocomplete="name" required></label>
        <label>Email<input type="email" name="email" autocomplete="email" required></label>
        <label>WhatsApp number (optional)<input type="tel" name="whatsapp" autocomplete="tel" placeholder="07XX XXX XXX"></label>
        <label class="fo-consent"><input type="checkbox" name="consent" required><span>I agree to receive offers from Fathiya Apparel by email and WhatsApp. I can ask to stop any time.</span></label>
        <p class="fo-err" role="alert"></p>
        <button class="fo-btn fo-gold" type="submit">Show my code</button>
      </form>
      <p class="fo-small">We only use your details for Fathiya Apparel offers. We never sell or share them.</p>`;
  }

  function codeView() {
    const waText = `Salaam Fathiya Apparel, I'd like to use my New Year code ${CODE} (${PERCENT}% off).`;
    return `<p class="fo-eyebrow">New Year gift</p>
      <h2 class="fo-title" id="fo-title">${PERCENT}% off your new look.</h2>
      <p class="fo-text">Use this code in the shop or send it with your WhatsApp order.</p>
      <div class="fo-code"><b>${CODE}</b><button class="fo-copy" type="button">Copy code</button></div>
      <p class="fo-valid">Valid for 2 weeks, until <strong>${endText}</strong>.<br>${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left.</p>
      <div class="fo-actions">
        <a class="fo-btn fo-gold" href="${WA + encodeURIComponent(waText)}" target="_blank" rel="noopener">Order on WhatsApp</a>
        <a class="fo-btn fo-ghost" href="catalogue.html?c=abayas">Browse the catalogue</a>
      </div>`;
  }

  function endedView() {
    return `<p class="fo-eyebrow">New Year gift</p>
      <h2 class="fo-title" id="fo-title">This offer has ended.</h2>
      <p class="fo-text">Your ${PERCENT}% code ran until ${endText}. Message us anyway, we may have something new for you.</p>
      <div class="fo-actions"><a class="fo-btn fo-gold" href="${WA + encodeURIComponent('Salaam Fathiya Apparel, I scanned your New Year flyer.')}" target="_blank" rel="noopener">Message us on WhatsApp</a></div>`;
  }

  async function sendSignup(data) {
    if (!SIGNUP_ENDPOINT) return;
    const body = new URLSearchParams(data);
    try { await fetch(SIGNUP_ENDPOINT, { method: 'POST', mode: 'no-cors', body }); } catch (e) {}
  }

  function wire(card) {
    const copy = card.querySelector('.fo-copy');
    if (copy) copy.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(CODE); copy.textContent = 'Copied'; }
      catch (e) { copy.textContent = CODE; }
      setTimeout(() => { copy.textContent = 'Copy code'; }, 1800);
    });
    const form = card.querySelector('.fo-form');
    if (form) form.addEventListener('submit', async e => {
      e.preventDefault();
      const err = form.querySelector('.fo-err');
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const whatsapp = form.whatsapp.value.trim();
      if (!name) { err.textContent = 'Please add your name.'; form.name.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please check your email address.'; form.email.focus(); return; }
      if (whatsapp && !/^[+\d][\d\s-]{7,15}$/.test(whatsapp)) { err.textContent = 'Please check your WhatsApp number.'; form.whatsapp.focus(); return; }
      if (!form.consent.checked) { err.textContent = 'Please tick the box to get your code.'; return; }
      err.textContent = '';
      const btn = form.querySelector('button[type=submit]');
      btn.disabled = true; btn.textContent = 'One moment';
      await sendSignup({ name, email, whatsapp, source: state.src, code: CODE, consent: 'yes', page: location.pathname, time: new Date().toISOString() });
      state.signedUp = true; state.name = name; write(state);
      window.FATHIYA_OFFER.active = active;
      const body = card.querySelector('.fo-body');
      body.innerHTML = codeView();
      wire(card);
    });
  }

  function openModal() {
    if (document.querySelector('.fo-back')) return;
    const back = document.createElement('div');
    back.className = 'fo-back';
    const view = !active ? endedView() : state.signedUp ? codeView() : signupView();
    back.innerHTML = `<div class="fo-card" role="dialog" aria-modal="true" aria-labelledby="fo-title">
        <button class="fo-x" type="button" aria-label="Close">×</button>${moon}<div class="fo-body">${view}</div></div>`;
    document.body.appendChild(back);
    const prev = document.activeElement;
    requestAnimationFrame(() => back.classList.add('on'));
    const close = () => {
      back.classList.remove('on');
      setTimeout(() => back.remove(), 450);
      document.removeEventListener('keydown', onKey);
      if (prev && prev.focus) prev.focus();
      showTab();
    };
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    back.addEventListener('click', e => { if (e.target === back) close(); });
    back.querySelector('.fo-x').addEventListener('click', close);
    wire(back.querySelector('.fo-card'));
    const first = back.querySelector('input[name=name]') || back.querySelector('.fo-x');
    first.focus();
  }

  function showTab() {
    if (!active || document.querySelector('.fo-tab')) return;
    const tab = document.createElement('button');
    tab.className = 'fo-tab';
    tab.type = 'button';
    tab.innerHTML = state.signedUp ? `<span>${PERCENT}% off</span> Your New Year code` : `<span>${PERCENT}% off</span> Unlock your code`;
    tab.setAttribute('aria-label', `Show your ${PERCENT}% New Year offer`);
    tab.addEventListener('click', () => { tab.remove(); openModal(); });
    document.body.appendChild(tab);
  }

  const start = () => { fromQR ? setTimeout(openModal, 900) : showTab(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
