# Worker Progress Report — Dynamic Web Interface

## Overview

This project recreates the supplied **Worker Progress Report** PDF (Workers
Compensation Board of Manitoba) as a dynamic, data-driven web document using
plain **HTML**, **CSS**, and **vanilla JavaScript** — no frameworks, no
backend, no database.

The goal was not to produce a static HTML copy of the PDF. Instead, the PDF
was analyzed to separate its **static structure** (labels, headings, borders,
legal text, layout) from its **dynamic content** (worker name, claim details,
dates, checkbox selections, pain level, medical information, etc.), and the
document is rendered entirely from a JavaScript data model so it can support
any number of different worker reports while keeping the exact same visual
structure.

## Features

- PDF-inspired 3-page document, faithful to the source layout, borders, and
  section ordering
- Fully dynamic rendering — no report content is hard-coded in the HTML
- Three sample datasets demonstrating different worker scenarios
- Dynamic checkbox states (return-to-work status, work status, recovery,
  medical treatment, medication, home exercises)
- Dynamic 1–10 pain scale selection
- Dynamic worker information, dates, and free-text fields
- Reusable footer with dynamic Worker App ID, Submitted date/time, and
  auto-numbered "Page X of 3"
- Print-friendly A4 layout with correct page breaks and no application UI in
  the printed output
- Responsive document preview (horizontal scroll on narrow viewports instead
  of breaking the A4 proportions)
- Clean, modular architecture (`data.js` / `renderer.js` / `app.js`)

## Tech Stack

- HTML5
- CSS3
- JavaScript ES6+ (vanilla, no libraries or frameworks)

## Project Structure

```
worker-progress-report/
│
├── index.html              # Document structure (3 pages) + app shell
│
├── css/
│   ├── style.css            # App shell + PDF-faithful document styling
│   └── print.css            # A4 print rules, page breaks, hides app shell
│
├── js/
│   ├── data.js               # Data model: 3 sample datasets
│   ├── renderer.js           # Pure render functions (data -> DOM)
│   └── app.js                 # Bootstraps the app, wires up controls
│
├── assets/
│   └── images/
│       └── wcb-logo.png       # Logo extracted directly from the reference PDF
│
├── AI-PROMPTS.md
├── README.md
└── .gitignore
```

## How to Run

This is a static site with no build step. Open it with any local HTTP server
(opening `index.html` directly via `file://` also works in most browsers,
but a local server is recommended for consistent behavior):

- **VS Code**: install the "Live Server" extension, right-click
  `index.html`, and choose "Open with Live Server".
- **Python**: `python3 -m http.server 8080` from the project folder, then
  visit `http://localhost:8080`.
- **Node**: `npx serve .` from the project folder.

## Dynamic Demonstration

Use the **Dataset** dropdown in the top application bar to switch between:

- **Reference Data** — the values transcribed directly from the supplied
  reference PDF (including its blank fields, left blank).
- **Alternative Data (Demo)** — a worker who has not yet returned to work
  and is in active treatment.
- **Recovery Data (Demo)** — a worker who has returned to full duties and
  fully recovered.

Switching datasets updates every dynamic field, checkbox selection, and the
pain scale instantly, without a page reload.

## Printing

Click **Print / Preview** in the application bar, or press `Ctrl+P` /
`Cmd+P`. The print stylesheet (`css/print.css`) removes the application
shell (toolbar, dataset picker, background) and produces a clean 3-page A4
printout with correct page breaks and preserved headers/footers/page
numbers.

## Assumptions

- The reference PDF's "Return to Work", "Work Status", "Recovery",
  "Medical Treatment", "Medication", and "Home Exercises" sections are each
  modeled as a single-select status field (e.g. `"returned"`,
  `"notReturned"`), since only one checkbox in each group can be selected
  at a time in the source document.
- Fields that are blank in the reference PDF (e.g. "concerns about
  returning to work", "employer contact", pain level, treatment status) are
  kept blank in the Reference Data dataset rather than filled with invented
  values, per the source-fidelity requirement.
- The header (logo, address, claim number) and footer are only defined
  once per page in the data-driven sense — `renderFooter()` is called once
  per page's footer element rather than the header being repeated on pages
  2 and 3, since the reference PDF only shows the full header on page 1.
- Page 3 checkboxes (certification and privacy notice) are treated as
  always-required agreements tied to `certification.certified` and
  `certification.privacyNoticeAccepted` in the data model, rather than a
  free-form checkbox group, since the source PDF shows both as checked
  with no unchecked alternative shown.
- The print stylesheet uses `@page { size: letter; }` rather than the
  ISO A4 size mentioned in the brief. The reference PDF's own page
  geometry (612 x 792pt) is US Letter (8.5in x 11in), not A4, so printing
  at Letter is what actually keeps the printed output proportional to the
  source document and to the on-screen preview (also sized at 8.5in wide).
  This follows the brief's own stated priority of PDF fidelity first.

## Challenges and Solutions

- **Logo extraction**: the WCB logo in the source PDF is stored as a JPEG
  image with a separate soft-mask (alpha channel) object, not a simple
  embedded PNG. It was reconstructed by extracting both the base image and
  the soft mask via `pypdf` and recombining them with Pillow to produce a
  proper transparent PNG.
- **Rendering verification**: an older headless rendering engine used for
  an initial visual check silently failed to execute part of the
  JavaScript (ES6 arrow functions/`const` in some code paths), which made
  it look like dynamic text fields weren't rendering. Switching to a
  modern headless Chromium engine for verification confirmed the
  JavaScript itself was correct — this was a tooling issue during
  development, not a bug in the shipped code.
- **Pain scale alignment**: the 1–10 grid needed to sit to the right of the
  scale's intro sentence, matching the PDF's layout, without disturbing
  document flow when the sentence wraps to a second line at narrower
  widths.

## AI Usage

AI assistance (Claude) was used during the development of this project —
for analyzing the reference PDF's structure, generating the HTML/CSS/JS
implementation, and verifying the rendered output. The prompt history is
documented in [`AI-PROMPTS.md`](./AI-PROMPTS.md).
