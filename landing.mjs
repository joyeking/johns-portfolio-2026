import { readFileSync } from 'node:fs';

const portrait = readFileSync(new URL('./assets/landing/portrait.svg', import.meta.url), 'utf8');
const seal = '<svg class="seal" viewBox="-58 -58 116 116" aria-hidden="true"><use href="#bloom"/></svg>';
const arrow = '<span aria-hidden="true">↗</span>';
const projectUrl = p => `projects/${p.slug}/index.html`;
const asset = name => `assets/landing/${name}.webp`;
const view = (src, alt) => `<a class="enlarge" href="${src}" data-zoom aria-label="Enlarge: ${alt}"><img loading="lazy" src="${src}" alt="${alt}"></a>`;

const disciplines = [
  ['featured', 'Websites', 'Framer &amp; web design', '<rect x="10" y="20" width="80" height="60" rx="3"/><path d="M10 35H90M20 27H25M30 27H35M45 35V80M56 48H80M56 56H72"/>'],
  ['mobile', 'Mobile', 'Phone UI/UX', '<rect x="26" y="6" width="48" height="88" rx="9"/><path d="M44 13H56M41 87H59M33 68L46 55L58 67L67 58"/><circle cx="58" cy="41" r="6"/>'],
  ['identity', 'Identity', 'Brand design', '<use href="#bloom" transform="translate(50 50) scale(.89)" stroke="none"/>'],
];

const guide = [
  ['Introduction', 'Start with the rooms', 'I pictured a visitor walking through three connected halls. That gave the museum a visual language: dark walls, warm light and a frame around each work.'],
  ['Wordmark', 'Give the name space', 'I set EYETA in Forum capitals, with 0.18em between letters. One capital’s height of clear space keeps a busy exhibition poster from crowding the name.'],
  ['Colour', 'Use colour to direct a visit', 'Ink recedes behind the paintings. Parchment carries the text. I kept ochre for actions and the active room, and brass for the edge of a frame.'],
  ['Typography', 'Two voices in the gallery', 'Forum gives a hall or an exhibition its name. I switched to Inter for artist notes, opening times and controls, where people need to read quickly at small sizes.'],
  ['Graphics', 'Borrow the architecture', 'An arch marks a threshold, a thin rule divides rooms and a brass frame holds a painting. I kept those details outside the artwork so the whole image stays visible.'],
  ['Experience', 'Keep the room in view', 'The room name and floor plan orient visitors as they move between works. I tucked the controls along the edges to leave the centre of the gallery open.'],
  ['Voice', 'Introduce the artist', 'I paired portraits with short introductions. A visitor can put a face to a name and choose whose work to explore before reading a longer biography.'],
  ['Applications', 'Test the identity at different sizes', 'A poster has to catch a passer-by. A booking screen has to answer a question. I kept the same type and colours, and changed which element gets the most space.'],
  ['Brand kit', 'Make the next exhibition easier', 'I gathered the wordmark variations, colours and type rules into a kit so a new exhibition can start from the same decisions as the first one.'],
];

function website(p) {
  const [a, b] = p.gallery;
  return `<details class="project"${p.slug === 'https-gwarinparealestate-framer-website' ? ' open' : ''}>
    <summary><span class="year">${p.year}</span><strong>${p.title}</strong><small>${p.industry}</small></summary>
    <div class="project-body">
      <div><h3>${p.kind}</h3><p>${p.problem_line}</p><p>${p.approach}</p>
        <a class="link" href="${projectUrl(p)}">Full case study ${arrow}</a>
      </div>
      ${view(a, p.captions?.[0] || `${p.title} — website overview`)}
      ${view(b, p.captions?.[1] || `${p.title} — interface detail`)}
    </div>
  </details>`;
}

function showcase(label, panels) {
  return `<div class="showcase" data-showcase>
    <div class="choices" aria-label="${label}" role="group">${panels.map(([name], i) =>
      `<button type="button" aria-pressed="${i === 0}" aria-controls="panel-${label}-${i}">${name}</button>`).join('')}</div>
    ${panels.map(([, content], i) => `<article id="panel-${label}-${i}" class="spread"${i ? ' hidden' : ''}>${content}</article>`).join('')}
  </div>`;
}

export function navigation(root, chapter) {
  return `<a class="skip" href="${root ? '#content' : '#featured'}">Skip to content</a>
  <header class="masthead">
    <button type="button" id="menu-toggle" aria-haspopup="dialog" aria-controls="directory">Menu</button>
    ${root ? `<a href="${root}index.html">Home</a>` : '<a href="about/index.html">About</a>'}<a href="#contact">Contact ${arrow}</a>
  </header>
  <dialog id="directory" aria-label="Portfolio menu">
    <form method="dialog"><button autofocus>Close <span aria-hidden="true">×</span></button></form>
    <nav aria-label="Work by discipline">${disciplines.map(([id, title, sub, symbol]) => `<a href="${root ? root + 'index.html' : ''}#${id}" class="ticket">
      <svg viewBox="0 0 100 100" aria-hidden="true">${root ? symbol.replace('#bloom', root + 'assets/landing/portrait.svg#bloom') : symbol}</svg><strong>${title}</strong><small>${sub}</small>
    </a>`).join('')}</nav>
    <nav aria-label="More pages"><a href="${root}projects/index.html">All projects</a><a href="${root}about/index.html">About</a>
      <a href="${root ? root + 'projects/index.html' : ''}#films">Films</a><a href="${root}blogs/index.html">Blog</a><a href="#contact">Contact</a>
      <button data-mode-switch aria-pressed="false" aria-label="Dark mode">Dark mode</button></nav>
  </dialog>
  <div class="margins" aria-hidden="true"><div><span>Yohannes Assefa</span><span>Addis Ababa, ET</span></div>
    <div><span>Portfolio © 2026</span><span id="chapter">${chapter}</span></div></div>`;
}

export function contact(root, enquiryForm) {
  return `<section class="page" id="contact" data-chapter="Contact">
    <div class="heading"><small>Working together</small><h2>Let’s talk</h2></div>
    <div class="contact-cols"><div><p>Tell me what you’re making, who it’s for and where you need a hand. I’ll reply within one working day.</p>
      <a href="mailto:yohannesassefa17@gmail.com">yohannesassefa17@gmail.com</a>
      <a href="tel:+251921244796">+251 92 124 4796</a>
      <details><summary>What can we work on?</summary><p>Website design and Framer development, phone interfaces, brand identities, packaging and print.</p></details>
      <details><summary>Where do we start?</summary><p>We talk through the audience and what needs to change, then agree on the scope and timing before design begins.</p></details>
      <details><summary>How do we test a direction?</summary><p>We walk through a real task together and check where someone might pause, miss a detail or lose their place.</p></details>
    </div>${enquiryForm}</div>
    <footer><a href="https://github.com/joyeking" rel="me">GitHub ${arrow}</a><a href="#main" aria-label="Yohannes Assefa, back to top">${root ? seal.replace('#bloom', root + 'assets/landing/portrait.svg#bloom') : seal}</a><a href="#main">Back to top ↑</a></footer>
  </section>
  <dialog id="viewer" aria-label="Image detail"><form method="dialog"><button autofocus>Close ×</button></form>
    <div><img alt=""></div></dialog>`;
}

// Add a release here with a matching MP4 and WebP poster in assets/films.
const releases = [
  { id: 'eyeta', title: 'Eyeta — Art in Addis', time: '1:30', format: 'landscape',
    note: 'From the wordmark and gallery walls to the mobile collection.',
    href: 'projects/museum-of-art-in-addis/index.html', link: 'Museum case study' },
  { id: 'esx', title: 'Neway ESX, redesigned', time: '0:54', format: 'portrait',
    note: 'A phone tour from broker selection to placing an order.',
    href: 'https://joyeking.github.io/esx-app-redesign/', link: 'Try the demo' },
];

export function releaseFilms(root = '') {
  return `<section class="page films" id="films" data-chapter="Release films">
    <div class="heading"><small>Project releases</small><h2>Films</h2></div>
    <div class="screenings">${releases.map(film => {
      const base = `${root}assets/films/${film.id}`;
      return `<article class="film film-${film.format}" id="film-${film.id}">
        <video controls playsinline preload="none" aria-label="${film.title} — release film" poster="${base}.webp" src="${base}.mp4"></video>
        <div class="film-copy">
          <small>Release film · ${film.time}</small><h3>${film.title}</h3><p>${film.note}</p>
          <a class="link" href="${film.href.startsWith('https:') ? film.href : root + film.href}">${film.link} ${arrow}</a>
        </div>
      </article>`;
    }).join('')}</div>
  </section>`;
}
export function landing(projects, archive) {
  const reader = projects.find(p => p.title === 'ReadBible');
  const limitless = archive.find(p => p.slug === 'limitless-finance-app');
  const phones = [
    ['Eyeta', 'A museum in your hand', 'A visitor might recognise a painting without knowing its title. I put the art first, with shortcuts to artists, rooms and tours. Open a painting and its title, artist and save action sit just below it.', ['eyeta-welcome','eyeta-home','eyeta-art'].map(asset), ['Welcome','Museum home','Artwork and artist'], 'https://eyeta-mobile.pages.dev/', 'Try the app'],
    ['ESX', 'From a quote to an order', 'The challenge in this trading prototype was keeping a price in context. I grouped the market totals above the equities list, carried the selected stock into its chart and showed the order value before review.', ['markets','chart','trade'].map(name => `assets/updates/esx-${name}.webp`), ['Markets','Price history in dark mode','Buy order with estimated total'], 'https://joyeking.github.io/esx-app-redesign/', 'Open trading demo'],
    ['ReadBible', 'Keep your place', 'The web reader puts today’s verse and Start Reading on the same page. Open a chapter and the text fills the screen. In the app, saved passages have their own place for study.', [0,1,3].map(i => reader.screens[i][1]), ['Daily verse on the web','Web chapter reader','Saved passages in the app'], projectUrl(reader), 'Full case study'],
    ['Limitless', 'Which account am I using?', 'I put the active balance directly above Send and Request. Switching accounts changes the context for both actions, and the wallet brings each linked bank back into view.', [3,4,5].map(n => `assets/work/limitless-${n}.jpg`), ['Overview','Account transactions','Linked bank accounts'], projectUrl(limitless), 'Full case study'],
  ];
  const appPanels = phones.map(([name, title, copy, images, captions, url, action]) => [name, `
    <div class="screens">${images.map((image, i) => view(image, `${name} — ${captions[i]}`)).join('')}</div>
    <div class="annotation"><small>${name} / Phone UI &amp; UX</small><h3>${title}</h3><p>${copy}</p>
      <a href="${url}" class="link">${action} ${arrow}</a>
      ${name === 'ESX' || name === 'Eyeta' ? `<a class="link" href="#film-${name.toLowerCase()}">Watch film ↓</a>` : ''}</div>`]);
  const brandPanels = guide.map(([name, title, copy], i) => [name, `
    ${view(asset('eyeta-guide-' + (i+1)), `EYETA brand guidelines — ${name}`)}
    <div class="annotation"><small>Eyeta / ${name}</small><h3>${title}</h3><p>${copy}</p>
      <a class="link" href="https://eyeta-ground-floor.pages.dev/">Enter the gallery ${arrow}</a></div>`]);
  return `<section class="cover" data-chapter="Digital designer" aria-labelledby="designer">
    <div class="poster">
      <div class="signature" lang="am">ዮሐንስ አሰፋ</div>
      <h1 id="designer"><span class="sr-only">Yohannes Assefa</span>
        <svg viewBox="0 0 1000 480" preserveAspectRatio="none" aria-hidden="true">
          <text x="500" y="222" text-anchor="middle" font-size="250" textLength="992" lengthAdjust="spacingAndGlyphs">YOHANNES</text>
          <text x="500" y="467" text-anchor="middle" font-size="265" textLength="992" lengthAdjust="spacingAndGlyphs">ASSEFA</text>
        </svg>
      </h1>
      <div class="bust">${portrait}</div>
      <div class="flecks" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <a class="scroll" href="#profile" aria-label="Scroll to introduction"><span aria-hidden="true">↓</span></a>
    </div>
  </section>
  <section id="profile" data-chapter="Profile" class="page intro">
    <div class="facts"><div class="mark">${seal}</div>
      <dl><div><dt>Based in</dt><dd>Addis Ababa, Ethiopia</dd></div><div><dt>Practice</dt><dd>Digital design</dd></div>
      <div><dt>Development</dt><dd>Framer</dd></div><div><dt>Availability</dt><dd>Open for work</dd></div></dl>
    </div>
    <div class="statement ticket">
      <h2>I design websites, phone apps and visual identities.</h2>
      <p>I’m Yohannes Assefa. I start with a decision someone needs to make: where to travel, which painting to explore, or what to read next. Then I design the steps that get them there.</p>
      <a href="about/index.html" class="link">About me ${arrow}</a>
    </div>
  </section>
  <section id="featured" class="page" data-chapter="Web design">
    <div class="heading"><small>Selected work</small><h2>Websites</h2>
    <p>Open a project to see the brief, the screens and the decisions that connect them.</p></div>
    ${projects.filter(p => p !== reader).sort((a,b) => b.year.localeCompare(a.year)).map(website).join('')}
  </section>
  <section id="mobile" class="page" data-chapter="Phone UI/UX">
    <div class="heading"><small>Phone UI/UX</small><h2>Mobile</h2>
      <p>On a phone, the next step has to fit within reach. Here’s how I arranged the screens for different tasks.</p></div>
    ${showcase('Apps', appPanels)}
  </section>
  <section id="identity" class="page" data-chapter="Brand design">
    <div class="heading"><small>Brand design</small><h2>Eyeta</h2>
      <p>Before the museum had a menu or a booking screen, it needed a name on the wall. These are the pages of my brand guide.</p></div>
    ${showcase('Guidelines', brandPanels)}
  </section>
  ${releaseFilms()}
  <section id="explore" class="page" data-chapter="Graphic design">
    <div class="heading"><small>Print &amp; packaging</small><h2>Explore</h2></div>
    <div class="prints">
      <a class="ticket" href="projects/afri-buna-packed-coffee/index.html"><img loading="lazy" src="assets/work/afribuna-cover.jpg" alt="Afri Buna coffee packaging"><strong>Afri Buna ${arrow}</strong></a>
      <a class="ticket" href="projects/dream-faith-journey-book/index.html"><img loading="lazy" src="assets/work/dreambook-cover.jpg" alt="Two cover designs for Dream, Faith, Journey"><strong>Dream, Faith, Journey ${arrow}</strong></a>
    </div>
    <nav class="archive"><a class="link" href="projects/index.html">All projects ${arrow}</a><a class="link" href="blogs/index.html">Field notes ${arrow}</a></nav>
  </section>
  <section class="page notes" data-chapter="Client notes" aria-label="Client notes">
    <blockquote>“His design transformed my travel agency business. He converted my ideas into a high-performing, visually striking website.”<cite>Sarah Yared · Owner, ETtravel</cite></blockquote>
    <blockquote>“He took the time to understand our goals and delivered a design that resonated perfectly with our audience.”<cite>Liya Woldu · Product Manager, JoyInterior</cite></blockquote>
  </section>`;
}
