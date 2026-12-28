(() => {
  const C = window.CATALOGUE;
  const order = C.groups.flatMap(g => g.keys);
  const groupOf = k => C.groups.find(g => g.keys.includes(k)).title;
  const OFFER = window.FATHIYA_OFFER;
  const wa = text => 'https://wa.me/254722801020?text=' + encodeURIComponent(OFFER && OFFER.active ? `${text} My New Year code: ${OFFER.code}.` : text);
  const esc = s => String(s).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  document.getElementById('yr').textContent = new Date().getFullYear();

  let key = new URLSearchParams(location.search).get('c');
  if (key === 'headscarves') key = 'hijabs';
  if (!C.categories[key]) key = order[0];
  const cat = C.categories[key];

  document.title = cat.name + ' · Fathiya Apparel';
  document.getElementById('group').textContent = groupOf(key);
  document.getElementById('title').textContent = cat.name;
  document.getElementById('line').textContent = cat.line;
  document.getElementById('mark').innerHTML = cat.icon;
  document.getElementById('navWa').href = wa(`Salaam Fathiya Apparel, I'd like to ask about your ${cat.name.toLowerCase()}.`);

  // tabs
  const tabs = document.getElementById('tabs');
  tabs.innerHTML = C.groups.map(g =>
    `<span class="gl">${esc(g.title.replace('For ', ''))}</span>` +
    g.keys.map(k => `<a class="tab" href="catalogue.html?c=${k}"${k === key ? ' aria-current="page"' : ''}>${esc(C.categories[k].name)}</a>`).join('')
  ).join('');
  const cur = tabs.querySelector('[aria-current]');
  if (cur) tabs.scrollLeft = cur.offsetLeft - 40;

  // products
  const grid = document.getElementById('grid');
  const WA_ICON = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>';
  const NEW = new Set(cat.newArrivals || []);
  cat.products.forEach((p, i) => { p.style = i + 1; p.isNew = NEW.has(i + 1); });
  const rank = p => p.isNew ? cat.newArrivals.indexOf(p.style) - 1000 : p.style;
  const list = cat.products.filter(p => !(cat.removed || []).includes(p.style)).sort((a, b) => rank(a) - rank(b));
  const badge = p => p.isNew ? '<span class="na-badge">New arrivals</span>' : '';
  {
    document.body.classList.add('photo-only');
    grid.innerHTML = list.map((p, i) => {
      const photoUrl = new URL(p.photo, location.href).href;
      const what = p.label ? p.label.toLowerCase() : cat.one || cat.name.toLowerCase().replace(/s$/, '');
      const msg = C.message(cat, p, p.style) + ' ' + photoUrl;
      return `
    <li class="prod" style="--i:${i}">
      <a class="ph" style="--i:${i}" href="${wa(msg)}" target="_blank" rel="noopener" aria-label="Ask about ${esc(what)} style ${p.style} on WhatsApp${p.isNew ? ', new arrival' : ''}">${badge(p)}
        <svg viewBox="0 0 120 160" aria-hidden="true">${cat.icon}</svg>
        <img src="${esc(p.photo)}?v=20261228a" alt="${esc(p.label || cat.name.replace(/s$/, ''))} style ${p.style}" loading="${i < 6 ? 'eager' : 'lazy'}" onerror="this.remove()">
        <span class="wa-badge" aria-hidden="true">${WA_ICON}<span>Ask on WhatsApp</span></span>
      </a>${p.label ? `<p class="cap">${esc(p.label)}</p>` : ''}
    </li>`;
    }).join('');
  }
  const reveal = () => { if (grid.classList.contains('in')) return; grid.classList.add('in'); setTimeout(() => grid.classList.add('settled'), 1600); };
  requestAnimationFrame(() => requestAnimationFrame(reveal));
  setTimeout(reveal, 400);

  // next category
  const nk = order[(order.indexOf(key) + 1) % order.length];
  const next = document.getElementById('next');
  next.href = 'catalogue.html?c=' + nk;
  next.querySelector('span').textContent = C.categories[nk].name + ' →';

  document.addEventListener('visibilitychange', () => document.body.classList.toggle('paused', document.hidden));
})();
