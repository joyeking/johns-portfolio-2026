// Rebuild the portfolio from the real Framer site content + images (assets/site/).
//
// Craft model: every flagship case study is told as
//   the brief -> what shipped -> design decisions -> the result -> client note -> live site.
// Run: node build_site.mjs
import { landing, navigation, contact, releaseFilms } from './landing.mjs';
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const ROOT = dirname(fileURLToPath(import.meta.url));
const A = 'assets/site';
// Work imagery re-cut from the source exports (paper files) and generated art — see IMAGES.md.
const W = 'assets/work';
// Canonical origin for OG/canonical tags.
const SITE = 'https://joyeking.github.io/johns-portfolio-2026';
// Site-wide OG image — the ETtravel cover from the work set.
const OG_IMAGE = 'assets/work/et-cover.jpg';

// One icon set for the whole site: 24px box, 1.5px stroke, round caps, currentColor, no fills.
// Defined once here and mounted into every page's <body> (DESIGN.md §5).
const SPRITE = `<svg class="sprite" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute">
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M19.5 12h-15"/><path d="M11 5.5 4.5 12l6.5 6.5"/></symbol>
<symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4.5 12h15"/><path d="M13 5.5l6.5 6.5-6.5 6.5"/></symbol>
<symbol id="i-arrow-up-right" viewBox="0 0 24 24"><path d="M7 17 17 7"/><path d="M8.5 7H17v8.5"/></symbol>
<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="m6 9.5 6 6 6-6"/></symbol>
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M4 8h16"/><path d="M4 16h16"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19.5V4.5"/><path d="M5.5 11 12 4.5 18.5 11"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><path d="M3.5 6.5h17v11h-17z"/><path d="m4 8 8 5.5L20 8"/></symbol>
<symbol id="i-phone" viewBox="0 0 24 24"><path d="M7 3.5h3l1.6 4-2 1.3a11.5 11.5 0 0 0 5.6 5.6l1.3-2 4 1.6v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5 5.7 2 2 0 0 1 7 3.5z"/></symbol>
<symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5.5l3.5 2"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="m5 13 4.5 4.5L19 7"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m16.5 16.5 4 4"/></symbol>
<symbol id="i-layers" viewBox="0 0 24 24"><path d="m12 3.5 8.5 4.7-8.5 4.7-8.5-4.7L12 3.5z"/><path d="m3.5 13 8.5 4.7 8.5-4.7"/></symbol>
<symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/></symbol>
<symbol id="i-quote" viewBox="0 0 24 24"><path d="M7.5 7.5H11v3.5a4 4 0 0 1-4 4"/><path d="M15 7.5h3.5v3.5a4 4 0 0 1-4 4"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.953-7.981zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644z"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 1 0 2.881 1.44 1.44 0 0 1 0-2.881z"/></symbol>
<symbol id="i-framer" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M4 0h16v8h-8V0zm0 8h8l8 8H4V8zm0 8h8v8l-8-8z"/></symbol>
<symbol id="i-github" viewBox="0 0 24 24"><path fill="currentColor" stroke="none" d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></symbol>
</svg>`;
const PROJECTS = [
  {
    slug: 'https-ettravel-framer-website', cat: 'Web Design', title: 'ETtravel Travel Agency',
    kind: 'Travel platform · Framer',
    problem_line: 'Travelers had to picture Ethiopia, compare regions, and start planning without getting lost in dense destination information.',
    desc: 'ETtravel needed one place to inspire visitors, help them compare destinations, and turn interest into a real itinerary with the agency team.',
    year: '2025', industry: 'Travel & Tourism', client: 'ETtravel', duration: '8 weeks',
    visit: 'https://ettravel.framer.website/', domain: 'ettravel.framer.website',
    pages: '6 pages + blog', stack: 'A place-led browsing system that turns discovery into an itinerary conversation.',
    cover: `${W}/et-cover.jpg`,
    gallery: [`${W}/et-1.jpg`, `${W}/et-2.jpg`, `${W}/et-3.jpg`, `${W}/et-4.jpg`, `${W}/et-5.jpg`],
    brief: '“More than a booking site — show the beauty of Ethiopia to global visitors, and let travelers plan real itineraries together with the agency’s staff.”',
    shipped: 'A six-page Framer site: a photography-led home, Explore and Destinations pages, a regional blog system, and itinerary booking handled with agency employees — all fully responsive.',
    approach: 'The work began by separating two visitor jobs: imagine a trip, then plan one. Destination stories lead with photography and concise context; regional navigation gives the growing catalogue a shape; itinerary requests bring the agency into the final planning step. That sequence keeps exploration open while making the next action clear.',
    challenges: ['Balancing aesthetic storytelling with functional booking tools.',
      'Keeping the site fast despite high-resolution destination photography.',
      'Designing a structure that could absorb blogs and itinerary planning without redesign.'],
    decisions: [
      ['Let the place lead', 'Large destination images set the emotional context before practical details arrive, so visitors can picture the trip they are weighing.'],
      ['Give the catalogue a map', 'Grouping destinations by region gives travelers a useful first choice, then lets each place carry its own detail instead of competing in one long list.'],
      ['Keep proof beside the decision', 'Partner references and destination detail support the booking invitation, giving visitors context before they contact the agency.'],
      ['Make planning collaborative', 'The request path connects visitors with agency staff, who can turn an early idea into a practical itinerary.'],
    ],
    results: [['8', 'weeks from brief to launch'], ['6', 'pages plus a regional blog system'], ['6', 'destination regions structured'], ['100%', 'responsive, built in Framer']],
    outcome: 'The final site balances storytelling and function: visitors explore Ethiopia visually, learn the destinations, and book through the agency — a digital home with room to grow its content library.',
    testimonial: ['Sarah Yared', 'Owner, ETtravel',
      'His design transformed my travel agency business. He converted my ideas into a high-performing, visually striking website.'],
  },
  {
    slug: 'https-foolish-checkbox-044906-framer-app', cat: 'UI / UX Design', title: 'John’s Photography Portfolio',
    kind: 'Photography portfolio · Framer',
    problem_line: 'The portfolio needed to show photography and digital craft together while keeping the photographs in charge.',
    desc: 'What feels unclear right now called for a portfolio where photography could stand on its own and the interface still revealed the maker’s eye for digital design.',
    year: '2025', industry: 'Photography', client: 'VisualForms Studio', duration: '3 weeks',
    visit: 'https://foolish-checkbox-044906.framer.app/', domain: 'foolish-checkbox-044906.framer.app',
    pages: '5 pages', stack: 'A gallery-like structure that gives each body of work its own pace.',
    cover: `${W}/photo-cover.jpg`,
    gallery: [`${W}/photo-1.jpg`, `${W}/photo-2.jpg`, `${W}/photo-3.jpg`, `${W}/photo-4.jpg`, `${W}/photo-5.jpg`],
    brief: '“One portfolio that shows both the photographs and the design sense — the images must lead, but the site has to feel designed.”',
    shipped: 'A five-page dark portfolio: pixel-serif identity, album chapters by discipline (branding, communication, travel, events), a bilingual Amharic editorial post, and a single-field enquiry on the contact page.',
    approach: 'The central tension was visibility: the images had to dominate, but the interface still needed a recognizable point of view. A restrained dark canvas protects image contrast; albums group work by discipline; a pixel-serif identity adds authorship without turning every page into another showcase.',
    challenges: ['Giving photography and web design equal billing without visual noise.',
      'Keeping the viewer’s attention on the images, not the interface.',
      'Balancing minimalism with enough personality to be memorable.'],
    decisions: [
      ['Treat images like the content', 'A dark, low-noise surface protects the photographs’ tonal range and lets a visitor stay with each image.'],
      ['Make the identity carry authorship', 'A pixel-serif wordmark adds a personal signature, while its limited use keeps the photographs as the loudest element.'],
      ['Curate by discipline', 'Albums give visitors clear entry points and make each collection read as an intentional body of work rather than an endless feed.'],
      ['Keep contact lightweight', 'A single-field enquiry lowers the barrier after someone has spent time with the work.'],
    ],
    results: [['3', 'weeks from brief to launch'], ['5', 'pages, gallery and album system'], ['2', 'languages — English and Amharic'], ['100%', 'responsive, built in Framer']],
    outcome: 'The final portfolio communicates both a creative eye and technical skill in one experience — a gallery that is contemporary, engaging, and unmistakably his.',
    testimonial: ['Anteneh Demese', 'Marketing Director',
      'Johnny redesigned a few of our pages. The results were beyond expectation. He understood my vision and turned it into impactful designs.'],
  },
  {
    slug: 'https-joyinterior-framer-website', cat: 'Web Design', title: 'JoyInterior',
    kind: 'Interior design studio · Framer',
    problem_line: 'Interior projects and furniture shared one brand, but visitors needed a clear way to tell the services and products apart.',
    desc: 'JoyInterior needed its spaces and furniture to feel part of one considered practice without forcing visitors through the same browsing path.',
    year: '2025', industry: 'Interior Design', client: 'JoyInterior', duration: '5 weeks',
    visit: 'https://joyinterior.framer.website/', domain: 'joyinterior.framer.website',
    pages: '4 pages', stack: 'Two browsing paths under one visual language: completed spaces and furniture.',
    cover: `${W}/interior-cover.jpg`,
    gallery: [`${W}/interior-1.jpg`, `${W}/interior-2.jpg`, `${W}/interior-3.jpg`, `${W}/interior-4.jpg`],
    brief: '“A sleek site for high-end interior design and custom furniture — it should feel as considered as the rooms themselves.”',
    shipped: 'A site that separates completed spaces from furniture, explains the studio’s services in plain language, and pairs consultation with answers to common questions.',
    approach: 'The structure separates the two ways clients arrive: some want to see finished rooms, others want to browse furniture. Distinct paths make that intent legible, while shared typography, spacing, and photography keep the studio’s identity coherent. The consultation step follows the relevant work, so enquiry feels like a continuation of browsing.',
    challenges: ['Serving two business focuses — interior design and furniture — without overwhelming visitors.',
      'Designing a structure that feels luxurious yet minimal, true to the brand.',
      'Creating a gallery format that is interactive but easy to navigate.'],
    decisions: [
      ['Let material do the work', 'A quiet interface leaves wood, fabric, light, and spatial detail to communicate the quality of the work.'],
      ['Separate the visitor intents', 'Completed spaces and furniture receive their own destinations, helping each visitor reach relevant work without splitting the brand.'],
      ['Make the offer easy to compare', 'Plain-language service descriptions let visitors understand the scope before they reach the consultation form.'],
      ['Answer questions at the point of enquiry', 'The FAQ sits beside the consultation path, giving visitors practical reassurance when they are deciding whether to get in touch.'],
    ],
    results: [['5', 'weeks from brief to launch'], ['4', 'pages, portfolio + storefront'], ['4', 'services structured for enquiry'], ['100%', 'responsive, built in Framer']],
    outcome: 'A polished portfolio that makes the work and materials the central story — sophistication communicated through clarity rather than decoration.',
    testimonial: ['Liya Woldu', 'Product Manager',
      'He took the time to understand our goals and delivered a design that resonated perfectly with our audience.'],
  },
  {
    slug: 'https-gwarinparealestate-framer-website', cat: '3D Web Design', title: 'Gwarinpa Real Estate',
    kind: 'Harbor View Tower · Interactive 3D',
    problem_line: 'How do you show someone what an apartment feels like when all they have is a floor plan?',
    desc: 'Explore Harbor View Tower in Abuja from the street, choose a floor, then step inside a residence or walk through the lobby.',
    year: '2026', industry: 'Real Estate', client: 'Gwarinpa Real Estate',
    visit: 'https://real-estate-3d-website-brown.vercel.app/', domain: 'real-estate-3d-website-brown.vercel.app',
    pages: '3D tower, floor plans and lobby',
    cover: 'assets/updates/gwarinpa-tower.webp',
    gallery: ['tower', 'floor', 'drawing', 'room', 'lobby'].map(view => `assets/updates/gwarinpa-${view}.webp`),
    captions: ['Harbor View Tower in Abuja with the floor selector', 'Floor eight cutaway and residence details', 'Architectural drawing of the selected floor', 'Living and dining room render', 'Walking into the arrival lobby'],
    brief: 'Let a buyer explore the building before asking for a viewing. The relationship between the tower, the apartment and the rooms should be easy to see.',
    shipped: 'A Three.js property tour with a floor selector, furnished cutaways, architectural drawings, room views and a walkable lobby. Buyers can request the plan from the floor they are looking at.',
    approach: 'I used the building itself as navigation. Choose a floor on the façade and the tower opens into a furnished cutaway. The price, area and room list stay beside the model as you move between levels.',
    challenges: ['Make the floors selectable even on a small screen.', 'Keep the drawing and the model aligned as a buyer changes levels.', 'Offer a way to explore without learning 3D controls.'],
    decisions: [
      ['Open a floor', 'The cutaway removes the floors above the apartment. Furniture gives each room scale, and the floor spacing control separates the outlines underneath it.'],
      ['Check the dimensions', 'Switch from the furnished view to the architectural plan on the same level. The full drawing opens separately for anyone who wants to read the dimension lines.'],
      ['Look inside a room', 'A dot on the plan and a name in the room list lead to the same interior view. Returning to the floor keeps the room in context.'],
      ['Walk in from the street', 'The lobby has a separate walking mode. The doors open as you approach, and the controls change from orbiting the building to moving through it.'],
    ],
    results: [['13', 'upper floors'], ['G', 'arrival lobby'], ['B1', 'basement parking'], ['2', 'ways to read a floor: model and drawing']],
    outcome: 'A buyer can move from the street to a particular room, check the drawing and request the floor plan without starting a new search.',
    testimonial: ['James Igbo', 'Gwarinpa Real Estate · original website',
      'The website is easy to use and made it simple to showcase our buildings and information.'],
  },
  {
    slug: 'museum-of-art-in-addis', cat: '3D Web Design', title: 'Eyeta — Museum of Art in Addis',
    kind: 'Museum · 3D gallery and mobile UI',
    problem_line: 'Some visitors want to wander through the museum. Others arrive looking for a particular artist, painting or tour.',
    desc: 'Eyeta brings Ethiopian art to the phone. Visitors can browse artists and rooms, open a work, find it on the floor plan and book a visit.',
    year: '2026', industry: 'Art & Culture', client: 'Art in Addis (EYETA)',
    visit: 'https://eyeta-ground-floor.pages.dev/', domain: 'eyeta-ground-floor.pages.dev',
    pages: 'Gallery, collection, artists and visits',
    cover: 'assets/updates/eyeta-hall.webp',
    gallery: ['hall', 'collection', 'artist', 'about', 'tour'].map(view => `assets/updates/eyeta-${view}.webp`),
    captions: ['Grand Entrance Hall with a floor plan and room navigation', 'Collection index with titles and artist credits', 'Selected works by Mezgebu Tesema', 'Museum of Art in Addis — About', 'Eyeta guided tour reservation page'],
    routes: [['Collection', 'menu'], ['Mezgebu Tesema', 'artists/mezgebu-tesema'], ['About Eyeta', 'about'], ['Book a tour', 'reservation']],
    brief: 'Build an online home for Ethiopian artists where moving through a gallery and looking up one work feel like parts of the same visit.',
    shipped: 'A walk through the Grand Entrance Hall, Oval Promenade and Domed Rotunda, alongside a collection index, artist profiles, the museum story and a reservation page.',
    approach: 'I gave visitors two ways in. Journey starts inside the museum, with a floor plan that follows the visit. Index opens the collection and artist directory so a visitor can go straight to a work.',
    challenges: ['Keep the artworks visible while showing where to go next.', 'Make the collection usable without navigating a 3D scene.', 'Connect a painting to its artist and to a visit in Addis Ababa.'],
    decisions: [
      ['Browse the collection', 'The index lets the paintings carry the page. A short caption under each image gives the title and artist, and the work links back into the gallery.'],
      ['Follow an artist', 'A profile brings the artist’s introduction and selected works together. On Mezgebu Tesema’s page, visitors can compare pieces without walking between rooms.'],
      ['Tell the museum’s story', 'The About page opens with a painting across the full width. The story of the institution follows, then the same three halls visitors can enter online.'],
      ['Plan a visit', 'Book a Tour stays in the header. The reservation page keeps the museum’s typography and artwork while giving the booking form its own space.'],
    ],
    results: [['3', 'connected halls'], ['45', 'works in the collection'], ['3', 'featured artist profiles'], ['2', 'ways to explore: Journey and Index']],
    outcome: 'Visitors can choose a hall, look up a painting by name or go directly to an artist. Each path brings them back to the collection and the option to visit.',
    testimonial: null,
    screensNote: 'The Eyeta companion app moves from an artwork to its artist, through the rooms and on to a tour booking.',
    screens: [
      ['Welcome', 'assets/landing/eyeta-welcome.webp'], ['Home', 'assets/landing/eyeta-home.webp'],
      ['Artwork', 'assets/landing/eyeta-art.webp'], ['Artists A–Z', 'assets/updates/eyeta-artists.webp'],
      ['Artist profile', 'assets/updates/eyeta-profile.webp'], ['Collections', 'assets/updates/eyeta-rooms.webp'],
      ['Floor plan', 'assets/updates/eyeta-map.webp'], ['Book a tour', 'assets/updates/eyeta-book.webp'],
    ],
  },
  {
    slug: 'readbible-reading-app', cat: 'UI / UX Design', title: 'ReadBible',
    externalSite: 'https://readbible-web.pages.dev/',
    kind: 'Reading app · iPhone, desktop &amp; web',
    problem_line: 'Reading, study, saved passages, and prayer needed to live together without turning the scripture view into a crowded dashboard.',
    desc: 'ReadBible brings reading, plans, saved passages, notes, prayer, and study tools into one system for phone, desktop, and browser.',
    year: '2026', industry: 'Faith & spirituality', client: 'ReadBible', duration: 'Ongoing',
    pages: 'Web · desktop · iPhone', stack: 'A reading-centred system that adapts its tools to phone, desktop, and browser.',
    cover: `${W}/readbible-main.jpg`,
    gallery: [],
    brief: 'A Bible reader that had to feel like a quiet place in the word — not a database with verses inside it. Reading, plans, saved passages and prayer designed as one calm habit, on every device the reader owns.',
    shipped: 'A reading app on three surfaces — a web reader, a desktop app and an iPhone app — with the verse of the day, reading plans, a Bible reader, bookmarks, highlights, notes, a prayer list, study tools and settings, in light and dark themes, plus a reading streak.',
    approach: 'Reading is the anchor, and each supporting tool is placed according to how it is used. On a phone, the day’s reading and thumb-ready navigation come first. On desktop, a persistent sidebar keeps study tools close without narrowing the text. Saved passages and notes reconnect to the reader, so the app supports a routine instead of fragmenting it.',
    challenges: ['Keeping study tools close without letting them crowd the reading view.',
      'One system across three postures — a phone in one hand, a desktop window, a browser tab.',
      'Making saved scripture scannable once highlights and bookmarks run into the hundreds.'],
    decisions: [
      ['Start with today’s reading', 'The phone opens on the verse of the day, with the core destinations reachable by thumb so the reader can begin without navigating a menu.'],
      ['Give study its own space', 'The Bible Blueprint has a dedicated surface for exploring scripture, with passages and notes linked back to the reading view.'],
      ['Make saved passages retrievable', 'Bookmarks and highlights share one saved view, and desktop readers can open a passage alongside the current text.'],
      ['Keep the reading surface calm', 'A light theme and dark alternative support longer sessions while preserving the same hierarchy across both.'],
    ],
    results: [['3', 'platforms — web, desktop and phone'], ['5', 'tabs in the phone app'], ['9', 'sections in the desktop sidebar'], ['5', 'movements in the Bible Blueprint']],
    outcome: 'A reading habit with a home on every device — the same app on the phone at night, the desktop in the morning, and the web wherever a browser is open.',
    testimonial: null,
    screens: [
      ['Web · Daily verse', 'assets/updates/readbible-home.webp'],
      ['Web · Chapter reader', 'assets/updates/readbible-reader.webp'],
      ['Library · light', `${W}/bible-app-3.jpg`],
      ['Saved · dark', `${W}/bible-app-4.jpg`],
      ['Plan · dark', `${W}/bible-app-5.jpg`],
      ['iPhone · Home', `${W}/bible-app-1.jpg`],
      ['iPhone · Reader', `${W}/bible-app-2.jpg`],
      ['Verse of the day · light', `${W}/bible-2.jpg`],
      ['Desktop reader · light', `${W}/bible-desktop.jpg`, 'wide'],
      ['Library grid · dark', `${W}/bible-cover.jpg`, 'wide'],
      ['Reading plan · light', `${W}/bible-1.jpg`, 'wide'],
    ],
    screensHead: 'App UI/UX Design',
    screensNote: 'The web reader opens with a daily verse. Start Reading takes you straight to a chapter, with the translation and search controls above the text. The iPhone and desktop screens show how the library, saved passages and plans fit around the reader.',
  },
];

// brand & editorial archive entries (no live site — captured designs)
const ARCHIVE = [
  { slug: 'afri-buna-packed-coffee', cat: 'Branding', title: 'Afri Buna Coffee Packaging',
    kind: 'Brand & packaging', year: '2024', tag: 'Brand · Package',
    problem_line: 'Create a recognizable coffee identity that holds together from a quick shelf read to the packaging details.',
    desc: 'A clear wordmark, warm coffee cues, and an ingredient hierarchy give the pack a consistent voice while keeping product details easy to find.',
    image: `${W}/afribuna-cover.jpg`, pages: 'Identity · pack · guidelines', duration: '4 weeks' },
  { slug: 'dream-faith-journey-book', cat: 'Graphic Design', title: 'Dream, Faith, Journey',
    kind: 'Editorial · cover series', year: '2024', tag: 'Editorial · Cover',
    problem_line: 'Give an abstract story a visual language that feels both hopeful and grounded.',
    desc: 'A restrained cover system pairs symbolic forms with a confident type hierarchy, making the themes of belief and change visible without illustrating them literally.',
    image: `${W}/dreambook-cover.jpg`, pages: '3 covers · system', duration: '6 weeks' },

  // poster & app work — portrait artwork, shown whole (figure: poster / phone)
  { slug: 'habesha-beer-poster', cat: 'Graphic Design', title: 'Habesha Beer — Rooftop Night',
    kind: 'Poster · Campaign', year: '2026', tag: 'Poster · Event', figure: 'poster',
    problem_line: 'Make event, venue, and brand legible at a glance in a crowded social feed.',
    desc: 'Oversized yellow lettering anchors the composition against an Addis rooftop at night; Amharic brand details and the date sit in supporting positions.',
    image: `${W}/poster-habesha.jpg` },
  { slug: 'ethiopian-great-run-poster', cat: 'Graphic Design', title: 'Ethiopian Great Run',
    kind: 'Poster · Event', year: '2025', tag: 'Poster · Event', figure: 'poster',
    problem_line: 'Carry an event invitation from a street poster to a phone screen without losing its message.',
    desc: 'A runner in motion and the line “For a Brighter Tomorrow” create one clear visual anchor, with date and supporting information kept secondary.',
    image: `${W}/poster-greatrun.jpg` },
  { slug: 'buna-tetu-poster', cat: 'Graphic Design', title: 'Buna Tetu — Coffee Ceremony',
    kind: 'Poster · Brand', tag: 'Poster · Culture', figure: 'poster',
    problem_line: 'Invite people to a coffee ceremony by showing its character, not by relying on generic event graphics.',
    desc: 'The jebena pour becomes the central image; Amharic lettering and a direct invitation keep the composition rooted in the ceremony.',
    image: `${W}/poster-bunatetu.jpg` },
  { slug: 'clash-football-poster', cat: 'Graphic Design', title: 'CLASH — Football Tournament',
    kind: 'Poster · Event', year: '2025', tag: 'Poster · Sports', figure: 'poster',
    problem_line: 'Help a football tournament announcement survive a fast-moving feed and make the date easy to catch.',
    desc: 'The tournament name is set over match action, with the event date held in a consistent corner position for a fast scan.',
    image: `${W}/poster-clash.jpg` },
  { slug: 'enkutatash-new-year-poster', cat: 'Graphic Design', title: 'Enkutatash — A Table of Tradition',
    kind: 'Poster · Culture', year: '2019', tag: 'Poster · Culture', figure: 'poster',
    problem_line: 'Represent Ethiopian New Year through a lived cultural scene rather than a familiar national symbol.',
    desc: 'A shared mesob table and seasonal daisies make gathering the focus, while the date sits clearly within the composition.',
    image: `${W}/poster-enkutatash.jpg` },
  { slug: 'focus-editorial-poster', cat: 'Graphic Design', title: 'FOCUS — Editorial Portrait',
    kind: 'Poster · Editorial', tag: 'Poster · Personal', figure: 'poster',
    problem_line: 'Make a personal statement feel specific without burying it in copy.',
    desc: 'A portrait, oversized “FOCUS” lettering, and two short marginal phrases create a direct visual hierarchy around the idea.',
    image: `${W}/poster-focus.jpg` },
  { slug: 'limitless-finance-app', cat: 'UI / UX Design', title: 'Limitless — Finance App',
    kind: 'Product · Mobile app', tag: 'App · Fintech', figure: 'phone',
    problem_line: 'Make the everyday money actions visible before they disappear inside account menus.',
    desc: 'A balance-led home screen brings Send and Request forward, while Home, Payments, and Wallet keep the main destinations easy to reach.',
    image: `${W}/limitless-3.jpg`,
    screens: [['Splash', `${W}/limitless-1.jpg`], ['Onboarding', `${W}/limitless-2.jpg`], ['Home', `${W}/limitless-3.jpg`], ['Payments', `${W}/limitless-4.jpg`], ['Wallet', `${W}/limitless-5.jpg`]],
    screensHead: 'App UI/UX Design',
    screensNote: 'From first launch to a focused balance: onboarding, the home balance, payments, and wallet — five screens that keep the everyday money action in reach.' },
];

const rel = (depth, path) => '../'.repeat(depth) + path;
const ic = (name, cls = 'ic') => `<svg class="${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
function doc(title, depth, body, desc = 'Yohannes Assefa — Digital Designer', active = '', path = '', image = OG_IMAGE) {
  const isHome = active === 'home';
  const root = '../'.repeat(depth);
  const nav = SPRITE + navigation(root, isHome ? 'Digital designer' : active);
  const fonts = `<link rel="preload" as="font" type="font/woff2" crossorigin href="${root}assets/landing/anton.woff2">`;
  const styles = `<link rel="stylesheet" href="${root}landing.css">` + (isHome ? '' : `<link rel="stylesheet" href="${root}site.css">`);
  const foot = `<script defer src="${root}site.js"></script><script defer src="${root}landing.js"></script>`;
  const canonical = `${SITE}/${path}`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>@media(prefers-reduced-motion:no-preference){@view-transition{navigation:auto}}</style><title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#f3f1ea"><script>(function(){var k="portfolio-theme",s;try{s=localStorage.getItem(k)||localStorage.getItem("theme")}catch(e){}var t=s==="dark"||s==="light"?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");var r=document.documentElement;r.dataset.theme=t;r.style.colorScheme=t;var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==="dark"?"#101114":"#f3f1ea"})();</script><link rel="icon" href="${rel(depth, 'assets/site/PIox6BmuKN0gwD010F1NhwXvEIE.png')}">${fonts}<link rel="canonical" href="${canonical}"><meta name="author" content="Yohannes Assefa"><meta property="og:type" content="website"><meta property="og:site_name" content="Yohannes Assefa Portfolio"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${SITE}/${image}"><meta name="twitter:card" content="summary_large_image">${styles}</head><body${isHome ? '' : ' class="interior past-cover"'}>${nav}<main id="main" tabindex="-1">${body}${contact(root, enquiryForm)}</main>${foot}</body></html>`;
}
const enquiryForm = `<form class="form" data-demo-form><div class="field"><label for="cf-name">Your name</label><input id="cf-name" name="name" required autocomplete="name" placeholder="Jane Bekele"></div><div class="field"><label for="cf-email">Email</label><input id="cf-email" name="email" type="email" required autocomplete="email" placeholder="jane@company.com"></div><div class="field"><label for="cf-service">What do you need</label><select id="cf-service" name="service"><option>Website design &amp; build</option><option>UI / UX design</option><option>Brand &amp; identity</option><option>Graphic design</option></select></div><div class="field"><label for="cf-brief">What feels unclear right now</label><textarea id="cf-brief" name="brief" placeholder="What are you building, and what does success look like?"></textarea></div><button class="submit" type="submit">Send a note <span class="orb">${ic('arrow-right')}</span></button><p class="form-status" role="status" aria-live="polite" data-form-status></p></form>`;

function livePreview(p, depth) {
  const frame = `<div class="browser-frame" data-frame>
<div class="frame-bar">
<span class="dots"><i></i><i></i><i></i></span>
<span class="frame-url">${p.domain}</span>
<a class="frame-open" href="${p.visit}" target="_blank" rel="noopener" aria-label="Open full site (opens in a new tab)">Open full site ${ic('arrow-up-right')}</a>
</div>
<div class="device-row" role="group" aria-label="Device size">
<button class="device is-active" data-w="100%" type="button" aria-pressed="true">Desktop</button>
<button class="device" data-w="768px" type="button" aria-pressed="false">Tablet</button>
<button class="device" data-w="390px" type="button" aria-pressed="false">Mobile</button>
</div>
<div class="frame-stage"><div class="frame-screen" style="width:100%">
<button class="frame-load" data-src="${p.visit}" data-title="${p.title}" type="button">
<img src="${rel(depth, p.cover)}" alt="${p.title} cover" loading="lazy">
<span>Load the live experience</span>
</button>
</div></div></div>`;
  return `<section class="page preview" data-chapter="Preview"><div class="wrap">
${secHead('Live preview', 'Live site', 'Choose a device width, then load the site inside the frame.')}
${frame}</div></section>`;
}

function staticScreens(p, depth) {
  // Per-entry shots when the entry supplies them (ReadBible desktop/phone);
  // otherwise the legacy presentation mockups keyed off the slug.
  const shots = p.shots || (p.slug === 'afri-buna-packed-coffee'
    ? [['Desktop', `${W}/afribuna-desktop.jpg`, '100%'], ['Phone', `${W}/afribuna-phone.jpg`, '390px']]
    : [['Desktop', `${W}/dreambook-desktop.jpg`, '100%'], ['Phone', `${W}/dreambook-phone.jpg`, '390px']]);
  const buttons = shots.map(([label, src, w], i) =>
    `<button class="device${i === 0 ? ' is-active' : ''}" data-img="${rel(depth, src)}" data-w="${w}" type="button" aria-pressed="${i === 0}">${label}</button>`).join('');
  const frame = `<div class="browser-frame">
<div class="frame-bar">
<span class="dots"><i></i><i></i><i></i></span>
<span class="frame-url">${p.title}</span>
</div>
<div class="device-row showcase-toggle" role="group" aria-label="Device size">
${buttons}
</div>
<div class="frame-stage"><div class="frame-screen" style="width:min(${shots[0][2]}, 100%)">
<img class="showcase-img" src="${rel(depth, shots[0][1])}" alt="${p.title} — ${shots[0][0].toLowerCase()}" loading="lazy" style="width:100%;height:100%;object-fit:contain;object-position:top;display:block">
</div></div></div>`;

  return `<section class="page preview" data-chapter="Preview"><div class="wrap">
${secHead(p.slug === 'readbible-reading-app' ? '' : 'Selected screens', p.shotsHead || 'Screen views', p.shotsNote || 'The same design system adapts to different screen sizes. Switch views to compare the layout and reading experience.')}
${frame}</div></section>`;
}
const projectLink = (p, depth = 2) => rel(depth, `projects/${p.slug}/index.html`);
const caseImage = p => p.cover || p.image;
const zoom = (src, alt, eager = false) => `<a class="enlarge" data-zoom href="${src}" aria-label="Enlarge ${alt}">
  <img src="${src}" alt="${alt}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}></a>`;

function secHead(label, title, note = '') {
  return `<div class="section-title">${label ? `<small>${label}</small>` : ''}<h2>${title}</h2>${note ? `<p>${note}</p>` : ''}</div>`;
}

function projectHero(p) {
  const facts = [['Client', p.client], ['Industry', p.industry], ['Scope', p.pages], ['Timeline', p.duration]];
  const shape = p.figure === 'poster' || p.figure === 'phone' ? ' portrait-work' : '';
  return `<section class="spread-cover${shape}" data-chapter="${p.cat}">
    <div class="opening">
      <div class="opening-copy">
        <a class="back" href="../index.html">← Projects</a>
        <small>${p.kind}${p.year ? ` · ${p.year}` : ''}</small>
        <h1>${p.title.split(' — ').map((line,i) => i ? ` <span>${line}</span>` : line).join('')}</h1>
        <p>${p.problem_line}</p>
      </div>
      <div class="cover-art">${zoom(rel(2, caseImage(p)), p.title, true)}</div>
    </div>
  </section>
  <section id="content" class="page" data-chapter="The brief">
    <dl class="project-facts">${facts.filter(([,v]) => v).map(([key,value]) =>
      `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('') || `<div><dt>Discipline</dt><dd>${p.cat}</dd></div><div><dt>Format</dt><dd>${p.kind}</dd></div>`}</dl>
    ${p.brief ? `<div class="brief"><article><h2>The brief</h2><p>${p.brief}</p></article>
      <article><h2>What I built</h2><p>${p.shipped}</p></article></div>` :
      `<div class="art-note ticket"><h2>Design notes</h2><p>${p.desc}</p></div>`}
  </section>`;
}

function adjacent(p, collection) {
  const i = collection.indexOf(p);
  return `<nav class="page adjacent" data-chapter="Explore" aria-label="More projects">
    ${[-1, 1].map(step => {
      const item = collection[(i + step + collection.length) % collection.length];
      return `<a href="${projectLink(item)}"><img loading="lazy" src="${rel(2, caseImage(item))}" alt="">
        <div><small>${step < 0 ? '← Previous' : 'Next →'}</small><h2>${item.title}</h2></div></a>`;
    }).join('')}
  </nav>`;
}

function caseStudySections(p) {
  const gallery = p.gallery.length
    ? p.gallery.map((src, i) => zoom(rel(2, src), p.captions?.[i] || `${p.title} — design ${i + 1}`))
    : p.screens.slice(0, 5).map(([label, src]) => zoom(rel(2, src), label));
  return `<section class="page thinking" data-chapter="Approach">
    <div class="approach"><div><small>Approach</small><h2>${p.title}</h2><p>${p.approach}</p></div>
      ${gallery.shift()}</div>
    <div class="constraints"><h3>Design challenges</h3><ul>${p.challenges.map(c => `<li>${c}</li>`).join('')}</ul></div>
  </section>
  <section class="page decisions${p.gallery.length ? '' : ' phone-decisions'}" data-chapter="Decisions">
    ${secHead('Behind the screens', 'Decisions')}
    ${p.decisions.map(([title, copy], i) => `<details${i === 0 ? ' open' : ''}><summary>${title}</summary>
      <div class="answer"><div class="reason"><p>${copy}</p>${p.routes?.[i] ?
        `<a class="link" href="${p.visit}${p.routes[i][1]}">${p.routes[i][0]} ↗</a>` : ''}</div>${gallery[i] || ''}</div></details>`).join('')}
    ${gallery.slice(p.decisions.length).join('')}</section>
  <section class="page outcome" data-chapter="Outcome">
    ${secHead('Project outcome', 'The result', p.outcome)}
    <div class="results">${p.results.map(([value, label]) => `<div><b>${value}</b><small>${label}</small></div>`).join('')}</div>
${p.testimonial ? `<blockquote>“${p.testimonial[2]}”<cite>${p.testimonial[0]} · ${p.testimonial[1]}</cite></blockquote>` : ''}
  </section>`;
}

function screenPlate([label, src, kind], depth, index, link = null) {
  const media = link
    ? `<a href="${link}"><img src="${rel(depth, src)}" alt="${label} — open case study" loading="lazy"></a>`
    : zoom(rel(depth, src), label);
  return `<figure class="screen-plate${kind === 'wide' ? ' is-wide' : ''}">${media}
    <figcaption><b>${String(index + 1).padStart(2, '0')}</b> ${label}</figcaption></figure>`;
}

function appShowcase(p, depth) {
  const phones = p.screens.filter(s => s[2] !== 'wide');
  const wides = p.screens.filter(s => s[2] === 'wide');
  return `<section class="page" id="app-uiux" data-chapter="App UI/UX">
    ${secHead('Interface design', 'App screens', p.screensNote)}${p.externalSite ?
      `<a class="chapter-link" href="${p.externalSite}">Open ${p.title} on the web ↗</a>` : ''}
    <div class="screen-gallery">${[...phones, ...wides].map((s,i) => screenPlate(s,depth,i)).join('')}</div>
  </section>`;
}

function detailPage(p, collection) {
  const study = p.brief ? caseStudySections(p) : '';
  const preview = p.visit ? livePreview(p, 2) : (!p.screens && p.figure !== 'poster' ? staticScreens(p, 2) : '');
  const related = p.slug === 'museum-of-art-in-addis' ? `<a class="page chapter-link" href="../../index.html#identity">Explore the Eyeta brand guide ↗</a><a class="page chapter-link" href="../index.html#film-eyeta">Watch the Eyeta film ↗</a>` : '';
  const body = projectHero(p) + study + preview + (p.screens ? appShowcase(p, 2) : '') + related + adjacent(p, collection);
  return doc(`${p.title} — ${p.brief ? 'Case Study · ' : ''}Yohannes Assefa`, 2, body, p.problem_line, 'projects', `projects/${p.slug}/`, caseImage(p));
}
// ---------------- HOME ----------------
const home = landing(PROJECTS, ARCHIVE);
writeFileSync(join(ROOT, 'index.html'), doc('Yohannes Assefa — Digital Designer', 0, home, 'Websites, mobile UI/UX and brand identities by Yohannes Assefa, digital designer and Framer developer in Addis Ababa, Ethiopia.', 'home', '', 'assets/landing/cover.jpg'));
if (process.argv.includes('--home')) process.exit(0);

// ---------------- ABOUT ----------------
const processSteps = [
  ['Discovery', 'Find the real problem', 'discovery', 'Look past the first symptom and agree on what is actually making the experience difficult.'],
  ['Direction', 'Frame the decision', 'direction', 'Agree on what the person needs to understand or do, and on the evidence that will show it worked.'],
  ['Structure', 'Structure the answer', 'structure', 'Give the information a route through the problem before deciding how any screen should look.'],
  ['Testing', 'Test it in context', 'testing', 'Review working screens with real copy, then check the experience across devices and states.'],
  ['Handoff', 'Leave a durable system', 'handoff', 'Hand over the components, type, and guidance that keep the answer clear as the work grows.'],
];

const about = `<section class="spread-cover bio" data-chapter="About">
  <div class="opening"><div class="opening-copy"><small>Addis Ababa, Ethiopia</small><h1>About me</h1>
  <p>I'm Yohannes Assefa, a digital designer and Framer developer. Architecture taught me to notice how people enter a space, what they see first and where they lose their way.</p>
  <a href="#content" class="link">My practice ↓</a></div>
  <div class="bio-photo"><img src="../assets/work/portrait-about.jpg" alt="Yohannes Assefa in profile" fetchpriority="high"></div></div>
</section>
<section class="page career" id="content" data-chapter="Experience">
  <div><small>Experience</small><h2>From spaces to screens</h2>
    <p>When I design an interface, I look for the same things I studied in buildings: an entrance, a clear route and a reason to pause. At Eyeta, that meant giving a painting the whole screen before introducing the artist.</p>
    <a class="link" href="../projects/museum-of-art-in-addis/index.html">See the museum ↗</a>
  </div>
  <div class="timeline"><article><small>2024 — Present</small><h3>UI/UX and Web Designer · Freelance</h3></article><article><small>2023 — 2024</small><h3>Graphic Designer · PurposeblackEth</h3></article><article><small>2021 — 2023</small><h3>Web Designer · Joye Design Studio</h3></article></div>
</section>
<section class="page" data-chapter="Tools">${secHead('My toolkit', 'Tools')}
  <div class="about-tools-grid"><article class="about-tool"><small>Web</small><h3>Framer</h3><p>For building responsive websites and bringing designed interactions into a live experience.</p></article><article class="about-tool"><small>Interface</small><h3>Figma</h3><p>For mapping flows, testing layout ideas, and creating a shared language for an interface.</p></article><article class="about-tool"><small>Image</small><h3>Paper</h3><p>For sketching compositions, collecting visual references, and shaping image direction.</p></article><article class="about-tool"><small>Image AI</small><h3>ChatGPT</h3><p>For generating image concepts and editing visuals as part of an iterative design process.</p></article><article class="about-tool"><small>Development</small><h3>OpenCode</h3><p>For AI-assisted development that turns design decisions into working interfaces.</p></article><article class="about-tool"><small>Graphics</small><h3>Illustrator</h3><p>For building identity assets, campaign graphics, and precise vector artwork.</p></article></div>
</section>
<section class="page process" id="process" data-chapter="Process">${secHead('How I work', 'Process')}
  <div class="process-frame">
    <div class="process-grid">
      ${processSteps.map(([stage, title, art, text], i) => `<article class="step">
        <button class="step-card" type="button" aria-label="Step ${i+1}: ${title}" aria-controls="step-detail">
          <span class="step-no">0${i+1}</span>
          <span class="step-label">Step 0${i+1} · ${stage}</span>
          <span class="step-title">${title}</span>
          <img src="../assets/process/${art}.svg" alt="">
          <span class="step-open" aria-hidden="true">Read note +</span>
        </button>
        <p>${text}</p>
      </article>`).join('\n      ')}
      <button class="step-close" type="button">All steps ×</button>
      <button class="step-prev" type="button" aria-label="Previous step">←</button>
      <div id="step-detail" aria-live="polite" aria-atomic="true"></div>
      <button class="step-next" type="button" aria-label="Next step">→</button>
    </div>
  </div>
  <a class="chapter-link" href="../projects/index.html">See the projects ↗</a>
</section>`;
mkdirSync(join(ROOT, 'about'), { recursive: true });
writeFileSync(join(ROOT, 'about', 'index.html'), doc('About — Yohannes Assefa', 1, about, 'A digital designer and Framer developer in Addis Ababa — structure first, then the feeling.', 'about', 'about/', 'assets/work/portrait-about.jpg'));

// ---------------- PROJECTS ----------------
const highlighted = [PROJECTS.find(p => p.slug === 'museum-of-art-in-addis'), PROJECTS.find(p => p.slug === 'https-gwarinparealestate-framer-website')];
const selectedCards = [...new Set([...highlighted, ...PROJECTS])].map(p =>
  `<a data-route class="snap-card" href="${rel(1, 'projects/' + p.slug + '/index.html')}" aria-label="Open ${p.title}">
    <figure class="snap-card-visual"><img src="${rel(1, p.cover)}" alt="${p.title} project design" loading="lazy"></figure>
    <span class="snap-card-copy"><span class="kind">${p.kind}</span><strong>${p.title}</strong><span class="go">Read the case ${ic('arrow-right')}</span><span class="snap-card-description">${p.problem_line}</span></span>
  </a>`).join('');
const graphicStudies = ARCHIVE.filter(a => a.slug !== 'limitless-finance-app');
const archiveCards = graphicStudies.map((a, i) =>
  `<a data-route class="design-slide" data-design-slide data-index="${i}" data-kind="${a.kind}" href="${rel(1, 'projects/' + a.slug + '/index.html')}" aria-label="Open ${a.title}">
    <span class="design-image"><img src="${rel(1, a.image)}" alt="${a.title}" loading="lazy"></span>
  </a>`).join('');
const limitless = ARCHIVE.find(a => a.slug === 'limitless-finance-app');
const readBible = PROJECTS.find(p => p.slug === 'readbible-reading-app');
const museum = highlighted[0];
const esx = {
  title: 'Neway ESX',
  desc: 'Compare a quote with its price history, then review an order for the same stock. This trading prototype uses sample prices and a virtual balance.',
  screens: [['Markets', 'assets/updates/esx-markets.webp'], ['Price history', 'assets/updates/esx-chart.webp'], ['Trade', 'assets/updates/esx-trade.webp']],
  film: '#film-esx',
};
// App screens, laid out under each project's own heading. The index previews
// the first five phones; the case study carries the full, numbered set.
const appProject = (p, cta) => {
  const link = p.film || projectLink(p, 1);
  const phones = (p.screens || []).filter(s => s[2] !== 'wide').slice(0, 5);
  return `<article class="app-project${p.film ? ' app-film' : ''}"><div class="app-project-head"><h3>${p.title}</h3><div><p>${p.desc}</p><a data-route class="link" href="${link}">${cta} ${ic('arrow-right')}</a></div></div><div class="screen-gallery is-phone">${phones.map((s, i) => screenPlate(s, 1, i, p.film ? null : link)).join('')}</div></article>`;
};
const appUiuxSection = `<section class="page app-uiux-section" data-chapter="Mobile" id="app-uiux"><div class="wrap">${secHead('Phone UI/UX', 'Mobile', 'Follow a reading session, check a balance or plan a museum visit.')}<div class="app-uiux-projects">${appProject(museum, 'Explore the museum case study')}${appProject(esx, 'Watch the ESX film')}${appProject(readBible, 'Explore the ReadBible case study')}${appProject(limitless, 'Explore the Limitless case study')}</div><a class="chapter-link" href="../index.html#mobile">Eyeta and ESX phone demos ↗</a></div></section>`;
const projectsPage = `<section class="index-cover" data-chapter="Projects">
  <small>Design portfolio</small><h1>Projects</h1>
  <div class="folio-fan" aria-hidden="true">
    ${['assets/work/poster-greatrun.jpg','assets/updates/gwarinpa-tower.webp','assets/updates/eyeta-about.webp','assets/work/afribuna-cover.jpg','assets/work/poster-focus.jpg'].map(src =>
      `<img alt="" src="../${src}">`).join('')}
  </div>
  <nav aria-label="Browse by discipline">
    <a href="#selected">Digital</a><a href="#ideas">Graphics</a><a href="#app-uiux">Mobile</a><a href="#brand">Brand</a><a href="#films">Films</a>
  </nav>
</section>
<div id="content"></div>
<section class="page" id="selected" data-chapter="Digital"><div class="wrap">${secHead('Case studies', 'Digital work')}<div class="selected-snap" data-snap-carousel><div class="snap-tools"><div class="snap-controls"><button class="snap-control" type="button" data-snap-prev aria-label="Previous project">${ic('arrow-left')}</button><button class="snap-control" type="button" data-snap-next aria-label="Next project">${ic('arrow-right')}</button></div></div><div class="snap-track" data-snap-track tabindex="0" role="region" aria-label="Case studies. Scroll horizontally to browse.">${selectedCards}</div></div></div></section>
<section class="page ideas-section" data-chapter="Graphic design" id="ideas" style="--gallery-scroll:${(graphicStudies.length - 1) * 45}svh" data-carousel-pin><div data-design-carousel class="wrap ideas-pin-stage">${secHead('Graphic design', 'Graphics')}<div class="design-carousel"><button class="design-arrow design-prev" type="button" aria-label="Previous design">${ic('arrow-left')}</button><div class="design-stage" tabindex="0" role="region" aria-label="Poster and social media designs. Scroll to move through the work, or use the controls." data-design-stage><div class="design-backdrop" aria-hidden="true"></div><div class="design-track">${archiveCards}</div></div><button class="design-arrow design-next" type="button" aria-label="Next design">${ic('arrow-right')}</button></div><div class="design-caption" aria-live="polite"><span class="design-caption-title" data-design-title>${graphicStudies[0].title}</span><span class="design-caption-kind" data-design-kind>${graphicStudies[0].kind}</span></div></div></section>
${appUiuxSection}
<section id="brand" class="page brand-story" data-chapter="Brand design">
  <a href="../index.html#identity"><img src="../assets/landing/eyeta-guide-1.webp" loading="lazy" alt="Eyeta museum identity guidelines"></a>
  <div><small>Brand identity</small><h2>Eyeta</h2>
  <p>From a gallery entrance to a ticket, how much of a museum’s identity fits in a single frame? Explore the wordmark, palette, typography and their applications.</p>
  <a class="link" href="../index.html#identity">Read the guide ↗</a></div>
</section>
${releaseFilms('../')}`;
mkdirSync(join(ROOT, 'projects'), { recursive: true });
writeFileSync(join(ROOT, 'projects', 'index.html'), doc('Selected work — Yohannes Assefa', 1, projectsPage, 'A portfolio of digital design and visual studies shaped around the problems each experience needed to solve.', 'projects', 'projects/'));
// ---------------- CASE STUDIES & ARTWORK ----------------
for (const collection of [PROJECTS, ARCHIVE]) {
  for (const p of collection) {
    const dir = join(ROOT, 'projects', p.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), detailPage(p, collection));
  }
}
// ---------------- BLOGS ----------------
const posts = [
  { img: 'assets/site/1MKyBh4nyMajaj7mqPEZiCiuAiU.jpg', slug: 'design-trends-that-will-define-2025', date: 'Feb 7, 2025', title: 'Design choices should earn their place', desc: 'A visual pattern only helps when it makes the content clearer, the task easier, or the character of the work more specific.', body: [['Interaction with a purpose', 'Motion and depth earn their place when they show relationships, reveal a process, or help someone understand a space. Without that job, they compete with the information.', 'assets/site/IHxJW1bKUhAj9C6slDiHfYZk.jpg'], ['Start with the human task', 'Tools change quickly; the questions that guide a useful design remain steady. Who is here, what are they trying to do, and what is getting in their way?', 'assets/site/mqYI8iGnOdVn7is3WMoGmnLwc.jpg'], ['Structure before shape', 'A modular layout can organize unlike pieces of information, but only when each size and position reflects a real difference in importance.', 'assets/site/rcirnYWcwUy8ZXqykfvozbbyCDE.jpg'], ['Material should clarify', 'A surface treatment can suggest what is touchable or important. If it does not make the interface easier to read, it is only another layer.', 'assets/site/umg7xrt0J22YAW0X8LsdSo9U1w.jpg'], ['Typography is part of the route', 'Type scale, line length, and spacing shape how someone moves through the message. A distinctive headline cannot compensate for body copy that is difficult to read.']] },
  { img: 'assets/site/SQgfnjbRI9uSNscu7wFDXpuJeRo.jpg', slug: 'the-power-of-typography-in-web-design', date: 'May 2, 2025', title: 'Typography as navigation', desc: 'Type does more than set a tone. It tells readers what belongs together, what matters first, and where to continue.', body: [['Voice and hierarchy share the same system', 'A display face can establish a point of view, but it has to share a clear scale with labels and reading text.'], ['Give every level a reason', 'A compact type scale makes the relationship between headline, section title, label, and paragraph easier to understand.'], ['Design for the full paragraph', 'Line length, line height, contrast, and real copy all matter. Judge the type system by the reading experience, not the specimen word.'], ['Carry the rules into the controls', 'Navigation, buttons, captions, and long-form reading are different contexts. Consistency comes from clear roles, not identical styling.']] },
];
const blogs = `<section class="index-cover" data-chapter="Blog">
  <small>Writing on design</small><h1>Field notes</h1>
</section>
<section class="page journal" data-chapter="Articles" id="content">
  ${posts.map(post => `<a class="journal-entry" href="${post.slug}/index.html">
    <div class="journal-art"><img src="${rel(1, post.img)}" alt=""></div>
    <div><small>${post.date}</small><h2>${post.title}</h2><p>${post.desc}</p><span class="link">Read the note ↗</span></div></a>`).join('')}
</section>`;
mkdirSync(join(ROOT, 'blogs'), { recursive: true });
writeFileSync(join(ROOT, 'blogs', 'index.html'), doc('Field notes — Yohannes Assefa', 1, blogs, 'Notes on typography, interaction and design decisions.', 'blogs', 'blogs/'));

for (const [i, post] of posts.entries()) {
  const next = posts[(i + 1) % posts.length];
  const page = `<article>
    <header class="index-cover story-title" data-chapter="Field notes">
      <a class="back" href="../index.html">← Field notes</a><h1>${post.title}</h1><small>${post.date}</small>
    </header>
    <div id="content" class="page essay" data-chapter="Reading">
      <p class="lede">${post.desc}</p>
      ${zoom(rel(2, post.img), post.title, true)}
      ${post.body.map(([head, text, img]) => `<section><h2>${head}</h2><p>${text}</p>${img ? zoom(rel(2, img), head) : ''}</section>`).join('')}
    </div>
    <a class="chapter-link page" href="../${next.slug}/index.html">Next: ${next.title} ↗</a>
  </article>`;
  const d = join(ROOT, 'blogs', post.slug);
  mkdirSync(d, { recursive: true });
  writeFileSync(join(d, 'index.html'), doc(post.title + ' — Yohannes Assefa', 2, page, post.desc, 'blogs', 'blogs/' + post.slug + '/', post.img));
}
