# Medical & Travel Expense Request

A browser-based, print-ready recreation of the WCB Manitoba **Medical & Travel
Expense Request** PDF, built as a reusable, data-driven document generator
with vanilla HTML, CSS, and JavaScript.

## Overview

The supplied PDF (`Medical and Travel Expense Request(2).pdf`) is a 2-page
WCB form summarizing a worker's medical and travel expense claim. This
project reproduces that document as a live web page rather than a static
copy: every value on the page — the worker's name, claim number, and every
table row — is generated at runtime from a JavaScript data model. Switching
the "Dataset" dropdown re-renders the entire document instantly, with no
page reload, proving the page is a genuine document generator rather than a
hard-coded HTML replica.

The application also supports clean browser printing (via `window.print()`
or Ctrl/Cmd+P), producing exactly two A4 pages that match the original PDF's
layout.

## Features

- PDF-inspired 2-page document (header, worker intro, six expense tables,
  privacy acknowledgment, footer, and page numbers)
- Fully dynamic data — nothing about the worker, claim, or expenses is
  hard-coded into `index.html`
- Three switchable datasets (Reference / Multiple / Minimal) to demonstrate
  the renderer scaling from 0 to many rows
- Dynamic tables generated from arrays, column-spec driven
- Empty-state handling ("No expenses reported") for tables with zero rows
- Dynamic privacy acknowledgment checkbox (☑ / ☐) driven by data
- A4 print layout via `@page` / `@media print`, with the toolbar and gray
  canvas hidden when printing
- Responsive browser preview (desktop, tablet, mobile)

## Tech Stack

- HTML5 (semantic markup)
- CSS3 (no frameworks — plain CSS with custom properties)
- Vanilla JavaScript (no build step, no libraries, no backend)

## Project Structure

```
medical-travel-expense/
│
├── index.html            # Page shell: toolbar + two A4 page containers
│
├── css/
│   ├── style.css          # Application shell + PDF-faithful document styling
│   └── print.css          # @page / @media print rules for clean 2-page output
│
├── js/
│   ├── data.js             # Dataset definitions ONLY — no rendering logic
│   ├── renderer.js         # Pure rendering functions (one per document section)
│   └── app.js               # Wires up initial render, dataset switch, print button
│
├── assets/
│   └── images/
│       └── wcb-logo.png    # WCB logo, recreated to match the PDF header
│
├── README.md
├── AI-PROMPTS.md
└── .gitignore
```

**Why this split?** `data.js` never touches the DOM, `renderer.js` never
listens for events, and `app.js` never defines markup — each file has one
job, which keeps the code easy to read and easy to extend with a fourth
dataset or a seventh table.

## How to Run

No build step is required. From the project root:

```bash
python -m http.server 3000
```

Then open:

```
http://localhost:3000
```

(Any static file server works — e.g. `npx serve` — since the project is
plain HTML/CSS/JS with no bundler.)

## How to Test Dynamic Behavior

Use the **Dataset** dropdown in the toolbar to switch between:

1. **Reference Data** — reproduces the exact values from the source PDF
   (1 row in most tables, 2 bus/taxi rows), to verify fidelity.
2. **Multiple Expenses Demo** — 3 prescription rows, 3 OTC rows, 3 medical
   supply rows, 2 parking rows, 3 mileage rows, and 4 bus/taxi rows, to
   verify the tables grow correctly.
3. **Minimal Expenses Demo** — mostly single rows, with the
   Over-the-Counter Drugs table intentionally empty, to verify the
   "No expenses reported" empty state and that the privacy checkbox
   correctly renders unchecked (☐) for this dataset.

Each switch re-renders the whole document in place — no page reload.

## Printing

Click **Print / Preview** in the toolbar (or press Ctrl/Cmd+P). The toolbar
and gray background are hidden automatically for print, and the two A4
pages print as exactly two pages, matching `Page 1 of 2` / `Page 2 of 2` in
the document footers.

## Assumptions

- The uploaded PDF was provided as pasted content rather than as a file on
  disk, so its embedded logo image could not be extracted directly. The WCB
  logo (`assets/images/wcb-logo.png`) is instead a close recreation —
  wordmark, colors, and the three-figure icon — built to match the PDF's
  header, not a pixel-exact extraction. Swap in the original logo file if
  pixel-perfect fidelity is required.
- The "Privacy Notice" link in the footer is inert (`href="#"`) since no
  target page was supplied — its label and placement match the PDF.
- Table column widths use `table-layout: fixed` with word-wrapping so long
  addresses (e.g. the bus/taxi facility addresses) wrap cleanly instead of
  overflowing or forcing horizontal scroll, matching the PDF's behavior.
- Currency, date, and address strings are stored as pre-formatted display
  strings in `data.js` (matching the PDF's own formatting) rather than
  parsed/re-formatted at render time, since the PDF itself doesn't expose
  raw numeric/date types to recreate.
