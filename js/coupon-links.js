(() => {
  const OFFER = window.FATHIYA_OFFER;
  const code = OFFER && OFFER.active ? ` My New Year code: ${OFFER.code}.` : '';

  /* collection cards: add the visitor's coupon code to the message */
  if (code) document.querySelectorAll('.collection .card-wa').forEach(a => { a.href += encodeURIComponent(code); });
})();
