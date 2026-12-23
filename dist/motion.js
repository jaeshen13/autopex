const header = document.querySelector('header');
const menu = header.querySelector('.toggle');
const navigation = header.querySelector('nav');
const dropdown = header.querySelector('.dropdown');
const searchButton = header.querySelector('.search-button');
const searchBox = header.querySelector('form');

function closeHeader() {
  menu.setAttribute('aria-expanded', 'false');
  searchButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  dropdown.open = false;
  searchBox.hidden = true;
}

const mobileHeader = matchMedia('(max-width: 960px)');
mobileHeader.addEventListener('change', closeHeader);

menu.addEventListener('click', () => {
  const open = !navigation.classList.contains('open');
  closeHeader();
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  if (open) {
    navigation.scrollTop = 0;
    navigation.querySelector('a').focus({preventScroll:true});
  }
});

searchButton.addEventListener('click', () => {
  const open = searchBox.hidden;
  closeHeader();
  searchBox.hidden = !open;
  searchButton.setAttribute('aria-expanded', String(open));
  if (open) searchBox.querySelector('input').focus({preventScroll:true});
});

document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) closeHeader();
  else if (!dropdown.contains(event.target)) dropdown.open = false;
});

document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) closeHeader();
  else {
    if (!dropdown.contains(event.target)) dropdown.open = false;
    if (!searchBox.contains(event.target) && !searchBox.hidden && !searchButton.contains(event.target)) closeHeader();
  }
});

document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (dropdown.open) {
    dropdown.open = false;
    dropdown.querySelector('summary').focus();
    return;
  }
  if (!searchBox.hidden) searchButton.focus();
  else if (navigation.classList.contains('open')) menu.focus();
  closeHeader();
});

const homeLink = navigation.querySelector('[aria-current="page"]');
if (homeLink) {
  const links = [...navigation.querySelectorAll(':scope > a[href^="#"]')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  let activeLink = homeLink;
  function highlightSection() {
    const top = header.offsetHeight + Math.min(150, innerHeight * .24);
    const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= top);
    const current = links[index] || homeLink;
    if (current === activeLink) return;
    activeLink.removeAttribute('aria-current');
    current.setAttribute('aria-current', current === homeLink ? 'page' : 'location');
    activeLink = current;
  }
  window.addEventListener('scroll', highlightSection, {passive: true});
  window.addEventListener('resize', highlightSection);
  highlightSection();
}

const deck = document.querySelector('.slides');
if (deck) {
  const slides = [...deck.querySelectorAll('.slide')];
  const rotation = document.querySelector('.rotation');
  const ring = rotation.querySelector('circle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const interval = 5000;
  let paused = reducedMotion.matches;
  let visible = false;
  let timer;
  let countdown;
  let touchStart;
  const range = new URLSearchParams(location.search).get('range');
  let current = Math.max(0, slides.findIndex(slide => slide.dataset.range === range));

  function schedule() {
    clearTimeout(timer);
    countdown?.cancel();
    if (paused || !visible || document.hidden || touchStart) return;
    if (!reducedMotion.matches) {
      countdown = ring.animate([{ strokeDashoffset: '1' }, { strokeDashoffset: '0' }], interval);
    }
    timer = setTimeout(() => changeSlide(1), interval);
  }

  function setPaused(value) {
    paused = value;
    rotation.classList.toggle('paused', paused);
    rotation.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow');
    deck.setAttribute('aria-live', paused ? 'polite' : 'off');
    schedule();
  }

  function changeSlide(delta) {
    if (delta) deck.classList.add('switching');
    current = (current + delta + slides.length) % slides.length;
    slides.forEach((slide, index) => { slide.inert = index !== current; });
    document.querySelector('.number').textContent = String(current + 1).padStart(2, '0');
    document.querySelector('.track').style.setProperty('--position', current);
    schedule();
  }

  changeSlide(0);
  rotation.hidden = false;
  setPaused(paused);
  rotation.addEventListener('click', () => setPaused(!paused));
  document.querySelector('.next').addEventListener('click', () => changeSlide(1));
  document.querySelector('.prev').addEventListener('click', () => changeSlide(-1));
  deck.addEventListener('touchstart', event => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
    schedule();
  }, {passive: true});
  deck.addEventListener('touchend', event => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) {
      if (event.cancelable) event.preventDefault();
      changeSlide(dx < 0 ? 1 : -1);
    } else schedule();
  });
  deck.addEventListener('touchcancel', () => {
    touchStart = null;
    schedule();
  });
  deck.addEventListener('focusin', () => setPaused(true));
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) setPaused(true);
  });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }).observe(deck);
}

const shorts = document.getElementById('shorts');
if (shorts) {
  const controls = document.querySelector('.shorts-controls');
  const [back, forward] = controls.children;
  function updateControls() {
    const end = shorts.scrollWidth - shorts.clientWidth;
    controls.hidden = end <= 1;
    back.disabled = shorts.scrollLeft <= 1;
    forward.disabled = shorts.scrollLeft >= end - 1;
  }
  function scrollClips(direction) {
    const [first, second] = shorts.children;
    const step = second.offsetLeft - first.offsetLeft;
    const count = Math.max(1, Math.floor(shorts.clientWidth / step));
    shorts.scrollBy({ left: direction * count * step });
  }
  back.addEventListener('click', () => scrollClips(-1));
  forward.addEventListener('click', () => scrollClips(1));
  shorts.addEventListener('scroll', updateControls);
  new ResizeObserver(updateControls).observe(shorts);
  updateControls();
}

const films = [...document.querySelectorAll('.film[data-media]')];
const canPreview = matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
for (const link of document.querySelectorAll('[data-preview]')) {
  let preview;
  function stopPreview() {
    if (!preview) return;
    preview.pause();
    preview.remove();
    preview = null;
  }
  function startPreview() {
    if (!canPreview.matches || preview || document.querySelector('.viewer')) return;
    const video = document.createElement('video');
    preview = video;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('aria-hidden', 'true');
    video.src = link.dataset.preview;
    video.addEventListener('ended', stopPreview);
    link.querySelector('img').after(video);
    video.play().then(() => video.classList.add('playing')).catch(() => video.remove());
  }
  link.addEventListener('mouseenter', startPreview);
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) startPreview();
  });
  for (const event of ['mouseleave', 'blur', 'click']) link.addEventListener(event, stopPreview);
  canPreview.addEventListener('change', stopPreview);
}

function openMedia(link) {
  const viewer = document.createElement('dialog');
  viewer.className = 'viewer';
  viewer.setAttribute('aria-labelledby', 'media-title');
  viewer.setAttribute('closedby', 'any');
  viewer.innerHTML = `
    <form class="viewer-bar" method="dialog">
      <strong id="media-title" aria-live="polite"></strong>
      <button class="square" aria-label="Close viewer" autofocus>
        <svg class="icon" aria-hidden="true"><use href="icons.svg#close"></use></svg>
      </button>
    </form>
    <div class="viewer-links">
      <a target="_blank" rel="noopener">Open original</a>
    </div>`;
  const title = viewer.querySelector('strong');
  const links = viewer.querySelector('.viewer-links');
  const original = links.querySelector('a');
  const film = link.pathname.endsWith('.mp4');
  const media = document.createElement(film ? 'video' : 'img');
  function showItem(item) {
    const label = item.querySelector('strong');
    if (label) title.replaceChildren(...label.cloneNode(true).childNodes);
    else title.textContent = item.dataset.media;
    original.href = item.href;
    original.textContent = 'Open original';
    if (film) {
      media.classList.toggle('portrait', shorts.contains(item));
      const cover = item.querySelector('img') || films.find(entry => entry.href === item.href)?.querySelector('img');
      if (cover) media.poster = cover.src;
      else media.removeAttribute('poster');
      media.setAttribute('aria-label', item.dataset.media);
    }
    media.src = item.href;
    if (film) media.play().catch(() => { /* Native controls allow manual playback. */ });
  }
  if (film) {
    media.controls = true;
    media.playsInline = true;
    media.addEventListener('error', () => {
      original.textContent = 'Playback unavailable. Open the original film';
    });
    let index = films.findIndex(item => item.href === link.href);
    const next = document.createElement('button');
    next.textContent = 'Next video →';
    next.addEventListener('click', () => {
      index = (index + 1) % films.length;
      showItem(films[index]);
    });
    links.append(next);
  } else {
    media.alt = link.querySelector('img')?.alt || link.dataset.media + ' oil range poster';
    const range = document.createElement('a');
    range.href = 'products.html?category=engine&q=' + encodeURIComponent(link.dataset.media);
    range.textContent = 'Explore ' + link.dataset.media + ' →';
    links.append(range);
  }
  links.before(media);
  document.body.append(viewer);
  viewer.addEventListener('close', () => {
    if (film) {
      media.pause();
      media.removeAttribute('src');
      media.load();
    }
    viewer.remove();
  });
  viewer.showModal();
  showItem(link);
}

for (const link of document.querySelectorAll('[data-media]')) {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openMedia(link);
  });
}

const gradeOptions = document.querySelector('.grade-options');
if (gradeOptions) {
  const buttons = gradeOptions.querySelectorAll('button');
  const oils = document.querySelectorAll('.oil-matches .oil');
  const contact = document.querySelector('.oil-help');
  const whatsApp = contact.href;

  function selectGrade(grade) {
    let matches = 0;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.grade === grade));
    }
    for (const oil of oils) {
      oil.hidden = Boolean(grade) && oil.dataset.grade !== grade;
      if (!oil.hidden) matches++;
    }
    document.querySelector('.grade-status').textContent = matches + (matches === 1 ? ' engine oil' : ' engine oils')
      + (grade ? ' · ' + grade : '');
    document.querySelector('.spec-check').hidden = matches !== 1;
    const enquiry = 'Hi Autopex, could you help me check ' + (grade || 'the right grade')
      + ' and oil specification for my car? Make, model, year and engine: ';
    contact.href = whatsApp + '?text=' + encodeURIComponent(enquiry);
  }

  const url = new URL(location.href);
  for (const button of buttons) {
    const grade = button.dataset.grade;
    button.addEventListener('click', () => {
      selectGrade(grade);
      const current = new URL(location.href);
      if (grade) current.searchParams.set('grade', grade);
      else current.searchParams.delete('grade');
      current.hash = 'products';
      history.replaceState(null, '', current);
    });
  }
  selectGrade([...buttons].find(button => button.dataset.grade === url.searchParams.get('grade'))?.dataset.grade || '');
  gradeOptions.hidden = false;
}

const grade = document.querySelector('#viscosity');
if (grade) {
  const category = document.querySelector('#category');
  const query = document.querySelector('#query');
  const reset = document.querySelector('#reset');
  const status = document.querySelector('#status');
  const cards = document.querySelectorAll('.card');
  const normalize = value => value.toLowerCase().replace(/[\s-]/g, '');
  const params = new URLSearchParams(location.search);
  query.value = params.get('q') || '';
  category.value = params.get('category') || '';
  grade.value = params.get('grade') || '';
  if (category.selectedIndex < 0) category.value = '';
  if (grade.selectedIndex < 0) grade.value = '';
  if (grade.value) category.value = 'engine';

  const shelf = document.querySelector('.catalogue .grid');
  const views = document.querySelectorAll('.view-switch button');
  if (params.get('view') === 'list') {
    shelf.classList.add('as-list');
    for (const option of views) option.setAttribute('aria-pressed', String(option.dataset.view === 'list'));
  }
  for (const button of views) {
    button.addEventListener('click', () => {
      shelf.classList.toggle('as-list', button.dataset.view === 'list');
      for (const option of views) option.setAttribute('aria-pressed', String(option === button));
      filterProducts();
    });
  }

  const photo = document.querySelector('#pack-view');
  for (const card of cards) {
    const title = card.querySelector('h3').textContent;
    const zoom = card.querySelector('.zoom-pack');
    zoom.setAttribute('aria-label', 'Enlarge photo of ' + title);
    zoom.addEventListener('click', () => {
      photo.querySelector('img').src = card.querySelector('.pack img').src;
      photo.querySelector('img').alt = title + ' packaging';
      photo.querySelector('h2').textContent = title + ' · ' + (card.dataset.pack.includes('&') ? '4 L shown' : card.dataset.pack);
      photo.querySelector('a').href = card.querySelector('.more').href;
      photo.showModal();
    });
  }
  photo.addEventListener('click', event => {
    if (event.target === photo) photo.close();
  });

  function makeChoices(select, container) {
    const group = document.querySelector(container);
    for (const option of select.options) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = option.textContent;
      button.value = option.value;
      button.addEventListener('click', () => {
        select.value = option.value;
        select.dispatchEvent(new Event('change'));
      });
      group.append(button);
    }
  }
  makeChoices(category, '.category-tabs');
  makeChoices(grade, '.grade-tabs');

  function filterProducts() {
    for (const button of document.querySelectorAll(".category-tabs button, .grade-tabs button")) {
      const selected = button.closest(".category-tabs") ? category.value : grade.value;
      button.setAttribute("aria-pressed", String(button.value === selected));
    }
    const terms = query.value.toLowerCase().replace(/(\d+w)\s*-?\s*(\d+)/g, '$1$2')
      .split(/\s+/).filter(term => term && term !== 'xado');
    let count = 0;
    for (const card of cards) {
      const name = normalize(card.querySelector('h3').textContent + card.querySelector('span').textContent + ' ' + card.querySelector('.purpose').textContent);
      const matches = (!category.value || card.dataset.category === category.value)
        && (!grade.value || card.dataset.grade === grade.value)
        && terms.every(term => name.includes(normalize(term)));
      card.hidden = !matches;
      if (matches) count++;
    }
    status.textContent = count + (count === 1 ? ' product' : ' products')
      + (grade.value ? ' · ' + grade.value : '');
    document.querySelector('#no-results').hidden = count !== 0;
    const url = new URL(location.href);
    for (const [key, value] of Object.entries({q: query.value, category: category.value, grade: grade.value, view: shelf.classList.contains('as-list') ? 'list' : ''})) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    reset.hidden = !(query.value || category.value || grade.value);
    history.replaceState(null, '', url);
  }

  grade.addEventListener('change', () => {
    if (grade.value) category.value = 'engine';
    filterProducts();
  });
  query.addEventListener('input', filterProducts);
  category.addEventListener('change', () => {
    if (category.value !== 'engine') grade.value = '';
    filterProducts();
  });
  reset.addEventListener('click', () => {
    query.value = category.value = grade.value = '';
    filterProducts();
    query.focus();
  });

  filterProducts();
}

const back = document.querySelector('.back');
if (back && document.referrer) {
  const previous = new URL(document.referrer);
  const catalogue = previous.pathname.replace(/\.html$/, '') === new URL(back.href).pathname.replace(/\.html$/, '');
  const fromFinder = ['/', '/index', '/index.html'].includes(previous.pathname) && document.querySelector('.detail .eyebrow').textContent.trim() === 'Engine oil';
  if (previous.origin === location.origin && (catalogue || fromFinder)) {
    previous.hash = 'products';
    back.href = previous.href;
    if (fromFinder) back.lastChild.textContent = ' Back to oil guide';
  }
}

const heroPhoto = document.querySelector('.product-intro .product-photo');
if (heroPhoto) {
  const viewer = document.querySelector('#pack-view');
  const magnify = viewer.querySelector('.magnify');
  const viewport = magnify.parentElement;
  heroPhoto.addEventListener('click', () => {
    magnify.setAttribute('aria-pressed', 'false');
    viewer.showModal();
  });
  magnify.addEventListener('click', event => {
    const zoom = magnify.getAttribute('aria-pressed') !== 'true';
    const rect = magnify.getBoundingClientRect();
    const x = event.detail ? (event.clientX - rect.left) / rect.width : .5;
    const y = event.detail ? (event.clientY - rect.top) / rect.height : .5;
    magnify.setAttribute('aria-pressed', String(zoom));
    viewport.scrollLeft = magnify.offsetWidth * x - viewport.clientWidth / 2;
    viewport.scrollTop = magnify.offsetHeight * y - viewport.clientHeight / 2;
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}