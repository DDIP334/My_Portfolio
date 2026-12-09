const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const data = PORTFOLIO_DATA;

// ---------- Helpers ----------
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
}

function toast(msg) {
  const existing = $('.toast');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.append(el);
  setTimeout(() => el.remove(), 2200);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => toast(successMsg), () => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    toast(successMsg);
  } catch {
    toast('Copy failed');
  }
  ta.remove();
}

// ---------- Theme Toggle (Light Default) ----------
try {
  const savedTheme = localStorage.getItem('dipesh_theme');
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
} catch {}

$('#theme').addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('dipesh_theme', root.dataset.theme); } catch {}
});

// ---------- Mobile Navigation ----------
const menuBtn = $('#menu-toggle');
const menu = $('#menu');
menuBtn.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', String(open));
});
$$('#menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Live Nepal Time ----------
function updateNepalTime() {
  try {
    const formatted = new Intl.DateTimeFormat('en-US', {
      timeZone: data.profile.timezone || 'Asia/Kathmandu',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(new Date());
    $('#npt-time').textContent = `NPT ${formatted}`;
  } catch {
    $('#npt-time').textContent = 'Nepal';
  }
}
updateNepalTime();
setInterval(updateNepalTime, 15000);

// ---------- Hydrate Profile Links ----------
$('#link-github').href = data.profile.github;
$('#link-linkedin').href = data.profile.linkedin;
$('#contact-email-link').href = `mailto:${data.profile.email}`;
$('#contact-email-link').textContent = data.profile.email;
$('#contact-github-link').href = data.profile.github;
$('#contact-github-link').textContent = `${data.profile.github.replace(/^https?:\/\//, '')} ↗`;
$('#contact-linkedin-link').href = data.profile.linkedin;
$('#contact-linkedin-link').textContent = `${data.profile.linkedin.replace(/^https?:\/\//, '')} ↗`;
$('#rs-email').textContent = data.profile.email;

$('#copy-mail').addEventListener('click', () => copyText(data.profile.email, 'Email copied'));
$('#copy-mail-2').addEventListener('click', () => copyText(data.profile.email, 'Email copied'));

// ---------- Hero Typing Animation ----------
const roles = data.profile.typedRoles;
const typedEl = $('#typed');
let roleIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
  const word = roles[roleIdx];
  typedEl.textContent = word.slice(0, charIdx);
  if (!deleting && charIdx === word.length) {
    deleting = true;
    return setTimeout(typeLoop, 1500);
  }
  if (deleting && charIdx === 0) {
    deleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
  }
  charIdx += deleting ? -1 : 1;
  setTimeout(typeLoop, deleting ? 32 : 64);
}
if (reduceMotion) typedEl.textContent = roles[0];
else typeLoop();

// ---------- Hero Portrait Switcher ----------
let currentHeroPhotoIdx = 0;
const heroPhotoImg = $('#hero-photo');
const heroPhotoLabel = $('#hero-photo-label');
const switcherDots = $$('.dot-switch');

function setHeroPhoto(idx) {
  const item = data.photos[idx];
  if (!item) return;
  currentHeroPhotoIdx = idx;
  heroPhotoImg.style.opacity = '0.35';
  setTimeout(() => {
    heroPhotoImg.src = item.src;
    heroPhotoImg.alt = `${item.title} — ${data.profile.name}`;
    heroPhotoImg.style.objectPosition = item.position || 'center 20%';
    heroPhotoLabel.textContent = item.title;
    heroPhotoImg.style.opacity = '1';
  }, 110);
  switcherDots.forEach((dot, i) => dot.classList.toggle('active', i === idx));
}

switcherDots.forEach(dot => {
  dot.addEventListener('click', () => setHeroPhoto(Number(dot.dataset.photoIdx)));
});

$('#open-hero-lightbox').addEventListener('click', () => openLightboxById(data.photos[currentHeroPhotoIdx].id));

// ---------- About Section & Terminal Tabs ----------
$('#about-bio').innerHTML = data.profile.bio.map(p => `<p>${escapeHtml(p)}</p>`).join('');
$('#about-stats').innerHTML = data.profile.stats.map(st => `
  <div>
    <b><span data-count="${st.value}">0</span>${escapeHtml(st.suffix)}</b>
    <span>${escapeHtml(st.label)}</span>
  </div>
`).join('');

const termOutput = $('#term-output');
function renderTerminalTab(tabName) {
  const content = data.terminalTabs[tabName] || '';
  termOutput.textContent = `$ cat ${tabName}\n\n${content}`;
  $$('.term-tab').forEach(btn => {
    const active = btn.dataset.tab === tabName;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}
$$('.term-tab').forEach(btn => btn.addEventListener('click', () => renderTerminalTab(btn.dataset.tab)));
renderTerminalTab('profile.json');

// ---------- Dynamic Skills ----------
const skillsGrid = $('#skills-grid');
let activeSkillFilter = 'all';

function renderSkills() {
  const list = data.skills.filter(s => activeSkillFilter === 'all' || s.category === activeSkillFilter);
  skillsGrid.innerHTML = list.map(skill => `
    <article class="skill">
      <div class="skill-top">
        <h3>${escapeHtml(skill.name)}</h3>
        <span class="skill-pct">${skill.level}%</span>
      </div>
      <p class="skill-desc">${escapeHtml(skill.summary)}</p>
      <div class="meter"><i style="--v:${skill.level}%"></i></div>
      <ul class="stack">
        ${skill.tags.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
      </ul>
    </article>
  `).join('');

  if (skillsGrid.classList.contains('in')) {
    skillsGrid.classList.remove('in');
    requestAnimationFrame(() => skillsGrid.classList.add('in'));
  }
}

$$('#skill-filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    activeSkillFilter = btn.dataset.sf;
    $$('#skill-filters button').forEach(b => b.classList.toggle('active', b === btn));
    renderSkills();
    skillsGrid.classList.add('in');
  });
});
renderSkills();

// ---------- Dynamic Projects & Search ----------
const projectsGrid = $('#projects-grid');
let activeProjectFilter = 'all';
let projectQuery = '';

function renderProjects() {
  const q = projectQuery.trim().toLowerCase();
  const filtered = data.projects.filter(p => {
    const catMatch = activeProjectFilter === 'all' || p.category === activeProjectFilter;
    const textMatch = !q ||
      p.title.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q) ||
      p.stack.some(t => t.toLowerCase().includes(q));
    return catMatch && textMatch;
  });

  $('#project-count').textContent = `Showing ${filtered.length} of ${data.projects.length}`;

  if (!filtered.length) {
    projectsGrid.innerHTML = `<div class="empty-state">No projects match "${escapeHtml(projectQuery)}". Try clearing your search.</div>`;
    return;
  }

  projectsGrid.innerHTML = filtered.map(p => `
    <article class="project">
      <div class="thumb" style="background:${p.gradient}">
        <span class="thumb-badge">${escapeHtml(p.badge)}</span>
        <span>${escapeHtml(p.monogram)}</span>
      </div>
      <h3>${escapeHtml(p.title)}</h3>
      <p>${escapeHtml(p.shortDesc)}</p>
      <ul class="stack">
        ${p.stack.map(t => `<li>${escapeHtml(t)}</li>`).join('')}
      </ul>
      <div class="project-foot">
        <button class="btn-link" type="button" data-open-project="${escapeHtml(p.id)}">View details →</button>
      </div>
    </article>
  `).join('');

  $$('[data-open-project]').forEach(btn => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
  });
}

$$('#project-filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    activeProjectFilter = btn.dataset.pf;
    $$('#project-filters button').forEach(b => b.classList.toggle('active', b === btn));
    renderProjects();
  });
});

$('#project-search').addEventListener('input', e => {
  projectQuery = e.target.value;
  renderProjects();
});
renderProjects();

// ---------- Modals ----------
function openModal(id) {
  $(`#${id}`).hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const modal = $(`#${id}`);
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if ($$('.modal:not([hidden])').length === 0) {
    document.body.style.overflow = '';
  }
}

$$('[data-close-modal]').forEach(el => {
  el.addEventListener('click', () => closeModal(el.dataset.closeModal));
});

function openProjectModal(projectId) {
  const p = data.projects.find(item => item.id === projectId);
  if (!p) return;
  $('#pm-banner').style.background = p.gradient;
  $('#pm-banner').textContent = p.monogram;
  $('#pm-badge').textContent = p.badge;
  $('#pm-title').textContent = p.title;
  $('#pm-desc').textContent = p.shortDesc;
  $('#pm-problem').textContent = p.problem;
  $('#pm-solution').textContent = p.solution;
  $('#pm-highlights').innerHTML = p.highlights.map(h => `<li>${escapeHtml(h)}</li>`).join('');
  $('#pm-stack').innerHTML = p.stack.map(s => `<li>${escapeHtml(s)}</li>`).join('');

  const linksHtml = [];
  if (p.demoUrl) linksHtml.push(`<a class="btn" href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`);
  if (p.sourceUrl) linksHtml.push(`<a class="btn ghost" href="${escapeHtml(p.sourceUrl)}" target="_blank" rel="noopener noreferrer">View Source ↗</a>`);
  if (!p.demoUrl && !p.sourceUrl) {
    linksHtml.push(`<a class="btn" href="#contact" data-project-inquire="${escapeHtml(p.title)}">Ask About This Project</a>`);
  }
  $('#pm-links').innerHTML = linksHtml.join('');

  const inquireBtn = $('[data-project-inquire]');
  if (inquireBtn) {
    inquireBtn.addEventListener('click', () => {
      closeModal('project-modal');
      $('#f-topic').value = 'Project Collaboration';
      $('#f-msg').value = `Hi Dipesh, I'd like to learn more about "${p.title}".`;
      $('#msg-chars').textContent = `${$('#f-msg').value.length} / 500`;
    });
  }

  openModal('project-modal');
}

// ---------- Photo Gallery & Lightbox ----------
const galleryGrid = $('#gallery-grid');
let activeGalleryFilter = 'all';
let visiblePhotos = [...data.photos];
let lightboxIndex = 0;

function renderGallery() {
  visiblePhotos = data.photos.filter(ph => activeGalleryFilter === 'all' || ph.category === activeGalleryFilter);
  galleryGrid.innerHTML = visiblePhotos.map((ph, idx) => `
    <button class="photo-tile" type="button" data-lb-index="${idx}" aria-label="View ${escapeHtml(ph.title)}">
      <div class="photo-tile-img">
        <img src="${escapeHtml(ph.src)}" alt="${escapeHtml(ph.title)}" style="object-position:${escapeHtml(ph.position || 'center 20%')}" loading="lazy">
      </div>
      <div class="photo-tile-meta">
        <div class="photo-tile-top">
          <span class="photo-year">${escapeHtml(ph.year)}</span>
          <span class="photo-year">⤢</span>
        </div>
        <h3>${escapeHtml(ph.title)}</h3>
        <p>${escapeHtml(ph.caption)}</p>
      </div>
    </button>
  `).join('');

  $$('.photo-tile').forEach(tile => {
    tile.addEventListener('click', () => openLightbox(Number(tile.dataset.lbIndex)));
  });
}

$$('#gallery-filters button').forEach(btn => {
  btn.addEventListener('click', () => {
    activeGalleryFilter = btn.dataset.gf;
    $$('#gallery-filters button').forEach(b => b.classList.toggle('active', b === btn));
    renderGallery();
  });
});
renderGallery();

function showLightboxSlide(idx) {
  if (!visiblePhotos.length) return;
  lightboxIndex = (idx + visiblePhotos.length) % visiblePhotos.length;
  const item = visiblePhotos[lightboxIndex];
  $('#lb-img').src = item.src;
  $('#lb-img').alt = item.title;
  $('#lb-tag').textContent = item.year;
  $('#lb-counter').textContent = `${lightboxIndex + 1} / ${visiblePhotos.length}`;
  $('#lb-title').textContent = item.title;
  $('#lb-caption').textContent = item.caption;
}

function openLightbox(idx) {
  showLightboxSlide(idx);
  openModal('lightbox');
}

function openLightboxById(photoId) {
  visiblePhotos = [...data.photos];
  activeGalleryFilter = 'all';
  $$('#gallery-filters button').forEach(b => b.classList.toggle('active', b.dataset.gf === 'all'));
  renderGallery();
  const idx = Math.max(0, visiblePhotos.findIndex(p => p.id === photoId));
  openLightbox(idx);
}

$('#lb-prev').addEventListener('click', () => showLightboxSlide(lightboxIndex - 1));
$('#lb-next').addEventListener('click', () => showLightboxSlide(lightboxIndex + 1));

// ---------- Resume Modal ----------
function hydrateResume() {
  $('#rs-projects').innerHTML = data.projects.map(p => `
    <li><strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.shortDesc)}</li>
  `).join('');
  $('#rs-skills').innerHTML = data.skills.map(s => `
    <li><strong>${escapeHtml(s.name)}</strong> (${s.level}%)</li>
  `).join('');
}
hydrateResume();

$('#open-resume').addEventListener('click', () => openModal('resume-modal'));
$('#hero-resume-btn').addEventListener('click', () => openModal('resume-modal'));
$('#print-resume').addEventListener('click', () => window.print());

addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal('project-modal');
    closeModal('lightbox');
    closeModal('resume-modal');
  }
  if (!$('#lightbox').hidden) {
    if (e.key === 'ArrowLeft') showLightboxSlide(lightboxIndex - 1);
    if (e.key === 'ArrowRight') showLightboxSlide(lightboxIndex + 1);
  }
});

// ---------- Contact Form ----------
const msgBox = $('#f-msg');
msgBox.addEventListener('input', () => {
  $('#msg-chars').textContent = `${msgBox.value.length} / 500`;
});

function validateContact() {
  const name = $('#f-name').value.trim();
  const email = $('#f-email').value.trim();
  const topic = $('#f-topic').value;
  const msg = msgBox.value.trim();
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !msg) {
    $('#f-err').textContent = 'Please enter your name, a valid email address, and a message.';
    return null;
  }
  $('#f-err').textContent = '';
  return { name, email, topic, msg };
}

$('#form').addEventListener('submit', e => {
  e.preventDefault();
  const payload = validateContact();
  if (!payload) return;
  const subject = `[Portfolio · ${payload.topic}] Message from ${payload.name}`;
  const body = `${payload.msg}\n\n---\nFrom: ${payload.name} (${payload.email})`;
  $('#f-status').textContent = 'Opening your email app with the message pre-filled...';
  location.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

$('#copy-draft').addEventListener('click', () => {
  const payload = validateContact();
  if (!payload) return;
  const formatted = `To: ${data.profile.email}\nTopic: ${payload.topic}\nFrom: ${payload.name} (${payload.email})\n\n${payload.msg}`;
  copyText(formatted, 'Message copied to clipboard');
  $('#f-status').textContent = 'Message copied! You can paste it into any email or chat app.';
});

// ---------- Scroll Progress, Active Nav & Reveal ----------
const navLinks = $$('#menu a');
const navSections = navLinks.map(a => $(a.getAttribute('href')));

addEventListener('scroll', () => {
  const h = document.documentElement;
  const maxScroll = Math.max(1, h.scrollHeight - h.clientHeight);
  $('#progress').style.width = `${(h.scrollTop / maxScroll) * 100}%`;
  $('#top-btn').classList.toggle('show', h.scrollTop > 420);

  const y = h.scrollTop + 140;
  navLinks.forEach((a, i) => {
    const sec = navSections[i];
    if (!sec) return;
    a.classList.toggle('on', sec.offsetTop <= y && sec.offsetTop + sec.offsetHeight > y);
  });
}, { passive: true });

$('#top-btn').addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    observer.unobserve(el);

    if (el.classList.contains('reveal')) el.classList.add('visible');
    if (el.id === 'skills') skillsGrid.classList.add('in');
    if (el.dataset.count) {
      const target = Number(el.dataset.count);
      if (reduceMotion) {
        el.textContent = target;
      } else {
        let cur = 0;
        const stepMs = Math.max(60, Math.floor(450 / Math.max(1, target)));
        const timer = setInterval(() => {
          cur += 1;
          el.textContent = cur;
          if (cur >= target) clearInterval(timer);
        }, stepMs);
      }
    }
  });
}, { threshold: 0.14 });

$$('.reveal').forEach(sec => observer.observe(sec));
$$('[data-count]').forEach(num => observer.observe(num));

$('#year').textContent = new Date().getFullYear();
