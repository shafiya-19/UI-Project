# AI Prompt History

This project was built with the assistance of Claude (Anthropic). This file
documents the actual prompt used during development, broken into the
sections the assignment asks for. Development was driven by a single
detailed brief rather than many separate back-and-forth prompts, so several
sections below draw on different parts of that same brief plus the follow-up
verification steps that were run against the output.

## Prompt 1 — PDF Analysis

The initial prompt supplied the two-page WCB "Medical & Travel Expense
Request" PDF and asked for a careful analysis of both pages before writing
any code: identifying static vs. dynamic content, every table and its
columns, the header, footer, page numbers, images, and the privacy
acknowledgment — without inventing sections that don't exist in the source
document. This analysis directly shaped the data model (`js/data.js`) and
the section list in `index.html`.

## Prompt 2 — HTML Structure

The brief specified an exact two-page structure (Page 1: header, worker
intro, Prescription Drugs, OTC Drugs, Medical Supplies, Parking, Mileage,
footer; Page 2: Bus/Taxi, privacy notice, footer) and required two A4-sized
page containers (210mm × 297mm) rather than a single continuous scroll.
This became `index.html`, with each section given a stable `id` that
`renderer.js` and `app.js` target directly.

## Prompt 3 — Dynamic Data

The brief required a JavaScript data model (`js/data.js`) holding three
datasets — Reference Data (matching the PDF exactly), a Multiple Expenses
Demo with several rows per table, and a Minimal Expenses Demo including one
fully empty table — with no worker name, claim number, or expense value
hard-coded into the HTML.

## Prompt 4 — Dynamic Tables

The brief required every table to be generated from an array via a shared
column-spec pattern, so a table with zero rows renders an empty state
("No expenses reported") and a table with several rows automatically grows,
without needing separate markup per table. This became the `buildTable()`
helper in `js/renderer.js`, reused by all six expense tables.

## Prompt 5 — CSS/PDF Layout

The brief asked for the application shell (toolbar, dataset dropdown, print
button, neutral gray canvas) to look modern and polished while the document
itself stays visually faithful to the PDF — same header layout, claim
number box, table borders, footer placement, and typography — using
`css/style.css`, with long addresses wrapping instead of overflowing or
causing horizontal scroll.

## Prompt 6 — Print Optimization

The brief required `@page { size: A4; margin: 0; }` and `@media print`
rules (`css/print.css`) so that clicking "Print / Preview" or pressing
Ctrl/Cmd+P hides the toolbar and gray background, prints the two A4 pages
cleanly, and produces exactly two printed pages without tables splitting
across a page break.

## Prompt 7 — Testing and Bug Fixes

After the initial build, the app was verified end-to-end with a headless
browser (Playwright): rendering each of the three datasets in turn
(confirming row counts and the empty-state/unchecked-checkbox behavior of
the Minimal dataset), checking the browser console for errors across all
three dataset switches, and rendering the print stylesheet to confirm the
output is exactly two A4 pages with page breaks landing correctly between
Page 1 and Page 2.

## Note on the logo asset

The source PDF was supplied as pasted document content rather than as a
file on disk, so its embedded logo image could not be extracted
programmatically. The logo actually used (`assets/images/wcb-logo.png`)
was recreated from scratch (SVG wordmark + icon, rasterized to PNG) to
visually match the PDF header rather than being extracted pixel-for-pixel.
This was called out explicitly rather than left undocumented.
