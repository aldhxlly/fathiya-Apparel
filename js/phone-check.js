/* Phones get the scroll animation, unless data saver is on. Everyone else falls back to the still picture or the video. */
(function () {
  var c = navigator.connection;
  if (window.createImageBitmap && !(c && c.saveData) && matchMedia('(max-width:720px) and (max-aspect-ratio:2/3) and (prefers-reduced-motion:no-preference)').matches) document.documentElement.classList.add('phone-scrub');
})();
