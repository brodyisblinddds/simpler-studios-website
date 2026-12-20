document.getElementById('year')?.replaceChildren(document.createTextNode(new Date().getFullYear()));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});

const featuredVideo = document.getElementById('featured-trailer');
if (featuredVideo) {
  const screen = featuredVideo.closest('.trailer-screen');
  const play = document.getElementById('trailer-play');
  const playback = document.getElementById('trailer-toggle');
  const sound = document.getElementById('trailer-sound');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let complete = false;
  let userPaused = false;
  featuredVideo.muted = true;

  const start = (manual = false) => {
    if ((reducedMotion || userPaused) && !manual) {
      playback.textContent = 'Play';
      play.hidden = false;
      return;
    }
    if (manual) userPaused = false;
    if (complete) {
      featuredVideo.currentTime = 0;
      complete = false;
    }
    screen.classList.remove('is-fading');
    featuredVideo.play().then(() => {
      play.hidden = true;
      playback.textContent = 'Pause';
    }).catch(() => {
      play.hidden = false;
      playback.textContent = 'Play';
    });
  };

  featuredVideo.addEventListener('timeupdate', () => {
    if (Number.isFinite(featuredVideo.duration) && featuredVideo.currentTime >= featuredVideo.duration - 1.2) {
      screen.classList.add('is-fading');
    }
  });
  featuredVideo.addEventListener('ended', () => {
    complete = true;
    screen.classList.add('is-fading');
    play.textContent = 'Replay trailer';
    play.hidden = false;
    playback.textContent = 'Replay';
  });
  featuredVideo.addEventListener('error', () => {
    play.hidden = false;
    play.textContent = 'Try trailer again';
    playback.textContent = 'Play';
  });
  play.addEventListener('click', () => {
    if (featuredVideo.error) featuredVideo.load();
    start(true);
  });
  playback.addEventListener('click', () => {
    if (featuredVideo.paused || complete) {
      if (featuredVideo.error) featuredVideo.load();
      start(true);
    } else {
      userPaused = true;
      featuredVideo.pause();
      playback.textContent = 'Resume';
    }
  });
  sound.addEventListener('click', () => {
    featuredVideo.muted = !featuredVideo.muted;
    sound.textContent = featuredVideo.muted ? 'Sound on' : 'Sound off';
    sound.setAttribute('aria-pressed', String(!featuredVideo.muted));
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !complete) start();
      else if (!entries[0].isIntersecting) featuredVideo.pause();
    }, { threshold: 0.25 });
    observer.observe(screen);
  } else {
    start();
  }
}
