# Portfolio visual system

## Landing page

In the reference, the portrait overlaps the title (0–3 s), changes costume
on scroll and gives way to a crest and profile (3–7 s). The next sections
alternate a split view, large titles and illustrated panels. The timeline
(13–19 s) expands in place, then the gallery and menu reuse its frames.

- **Cover to profile.** The Amharic name sits above the English title.
  As the title recedes, the portrait puts on headphones. The flower on the
  jacket returns as a stamp in the introduction.
- **Websites to phone UI.** Each row pairs a brief and design decisions with
  two screens. The last site introduces the museum. The first phone sequence
  shows how a visitor explores its collection.
- **Mobile to identity.** The same controls let visitors switch phone
  projects and then browse Eyeta's brand guide. The boards retain Forum
  lettering and museum colours. Open an image for detail and click again
  to see it at native size.
- **Identity to enquiry.** The brand applications lead into packaging and
  editorial work, then client notes and the contact form. The flower
  returns as the link back to the cover.

On narrow screens the surname sits higher, the annotations move below the
work and the chapter choices wrap. Reduced motion removes the extra scroll
distance and entrance animations. The menu includes a dark mode switch.

Edit `landing.mjs` for phone sequences, brand commentary and print work.
Website records come from `PROJECTS` in `build_site.mjs`.

## Interior pages

All routes use the same menu, side labels, image viewer, contact form and
footer. On an interior page the middle header link goes home. The menu
links to the full Projects index as well as the homepage chapters. Relative
URLs support the site's GitHub Pages subdirectory.

- **About:** the profile photo sits inside an arch. Experience, tools and
  five illustrated process notes expand in a nine-cell grid and lead to Projects.
- **Projects:** a fan of work opens onto a horizontal case-study rail. The
  graphic gallery has its own scroll range; controls, left/right arrows,
  dragging and side images also move the selection. Keep the title and
  discipline in sync. App screens and the Eyeta guide follow the artwork.
- **Digital case studies:** the opening spread pairs a challenge with the
  work. The brief, constraints, design decisions and results lead to a
  preview or a screen gallery. The external site loads only on request.
- **Graphic projects:** the opening spread shows the full poster, package
  or cover. Design notes explain the visual choices. The coffee and book
  projects have desktop and phone views; Limitless has a phone gallery.
- **Field notes:** each article has its own title page, reading column,
  illustrations and link to the next note.

## Visual language

The light theme pairs cream `#f3ede1` with dark red `#b7002c`. The dark
theme uses ink `#1b1311` and cream. Covers and expanded decisions use
`#c50032`. Anton carries the large titles, Inter handles body text and
controls, and Noto Sans Ethiopic sets the Amharic name. Font files and
licenses live in `assets/landing/`.

Keep the artwork intact in the image viewer and the graphic gallery.
Use the owner's project facts and client quotes. Keep timelines and scope
figures where they explain the work. Omit portfolio-wide totals.

## Interaction and maintenance

The browser preference sets the initial theme. The directory switch saves
an explicit choice. Reduced motion disables entrance animations, page
wipes and scroll pinning. Image links open a native dialog with Escape
and a close button. Select the image again to inspect it at native size.

Run `node build_site.mjs` to regenerate all pages. The templates use
`landing.css` for shared styles and `site.css` for the interior layouts.
`site.js` handles the form, theme, project galleries and previews.
`landing.js` controls the directory, image viewer, chapter labels and
homepage effects. The original files under `engine/` remain untouched.
