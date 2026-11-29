// Respect "reduce motion": people who turned on reduced motion in their system settings
// don't get looping videos that start by themselves. They see the first frame and can still
// open the project. (Used on the homepage and on every project page.)
(() => {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => {
    document.querySelectorAll('video[autoplay]').forEach((v) => {
      if (calm.matches) { v.pause(); v.currentTime = 0; }
      else v.play().catch(() => {});
    });
  };
  apply();
  calm.addEventListener('change', apply);
})();
        