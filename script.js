document.getElementById('year')?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

const intro = document.getElementById('site-intro');
if (intro && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const video = intro.querySelector('video');
  const skip = document.getElementById('intro-skip');
  const sound = document.getElementById('intro-sound');
  const siteContent = document.querySelectorAll('body > header, body > main, body > footer');
  let closing = false;
  let fallbackTimer;
  const finish = () => {
    clearTimeout(fallbackTimer);
    video.pause();
    intro.hidden = true;
    document.body.classList.remove('intro-playing');
    siteContent.forEach(element => { element.inert = false; });
    if (document.activeElement === skip || document.activeElement === sound) {
      document.querySelector('.brand')?.focus({ preventScroll: true });
    }
    document.removeEventListener('keydown', handleKey);
  };
  const fade = () => {
    if (closing) return;
    closing = true;
    intro.classList.add('is-fading');
    setTimeout(finish, 1250);
  };
  const handleKey = event => { if (event.key === 'Escape') fade(); };
  skip.addEventListener('click', fade);
  sound.addEventListener('click', () => {
    video.muted = !video.muted;
    sound.textContent = video.muted ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(!video.muted));
  });
  video.addEventListener('timeupdate', () => { if (video.currentTime >= 10.8) fade(); });
  video.addEventListener('ended', fade);
  video.addEventListener('error', finish, { once: true });
  document.addEventListener('keydown', handleKey);
  intro.hidden = false;
  document.body.classList.add('intro-playing');
  siteContent.forEach(element => { element.inert = true; });
  video.muted = true;
  fallbackTimer = setTimeout(finish, 18000);
  video.play().catch(finish);
}
