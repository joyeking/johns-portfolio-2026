# Yohannes Assefa Portfolio

A static, multi-page portfolio shaped around the problem each design solves and
the approach that led to it.

**Live:** https://joyeking.github.io/johns-portfolio-2026/

## Pages

| Path | Page |
|---|---|
| `/` | Illustrated introduction, websites, mobile UI/UX, Eyeta identity, print, contact |
| `/about/` | Background, tools, and design method |
| `/projects/` | Digital case studies and visual studies |
| `/projects/<slug>/` | Challenge, approach, decisions, outcomes, and project media |
| `/blogs/` | Field notes on visual systems and design decisions |
| `/blogs/<slug>/` | Individual notes |

## Design system

See `DESIGN.md` for the section flow, typography and interaction details.
The portfolio uses a red, cream and ink palette, an illustrated cover,
expandable project notes and image galleries. The layout follows the system
theme until a visitor chooses a theme in the menu.

## Stack

- Static HTML, CSS and JavaScript.
- `build_site.mjs` contains project records and interior templates.
- `landing.mjs` contains the homepage, navigation and contact templates.
- `landing.css` and `landing.js` supply the shared interface and homepage
  effects. `site.css` adds the interior layouts. `site.js` handles project
  controls, theme preference and the email draft form.

## Rebuild

Run `node build_site.mjs` after editing a template or project record.
Use `node build_site.mjs --home` for homepage-only changes.

## Preview locally

Run `node dev-server.mjs` for http://localhost:4321/ or pass a free port,
for example `node dev-server.mjs 4322`.

## Project media

The Gwarinpa and Eyeta case studies retain their original route names.
Their current website captures and the ESX phone screens are in
`assets/updates/`. Edit the project records in `build_site.mjs` to change
the screen sequence, captions or destination links.

To add a film, place `<id>.mp4` and `<id>.webp` in `assets/films/`, then
add its title, runtime, orientation, description and destination to
`releases` in `landing.mjs`. Regenerate all pages. The homepage and
Projects page share this list. Videos use native controls and load on
request. The local server accepts byte ranges for seeking.
