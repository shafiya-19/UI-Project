# AI Prompt History

This project was built with AI assistance (Claude). The development was
driven by a single detailed brief rather than many separate back-and-forth
prompts, so this history reflects that: the one real prompt that was given,
followed by the verification work Claude did on its own initiative while
carrying it out.

## Prompt 1 — Full Assignment Brief

The actual prompt supplied to the assistant was a single comprehensive
brief (attached alongside the reference PDF), acting as a senior frontend
engineer/UI-UX designer completing a recruitment coding assignment. It
specified, in full:

- The tech stack constraint (HTML/CSS/vanilla JavaScript only — no React,
  Angular, Bootstrap, Tailwind, backend, or database)
- That the reference PDF must be analyzed first, page by page, to separate
  static structure from dynamic data before any code was written
- The full field list to capture as dynamic data (claim details, worker
  info, return-to-work status, recovery, pain scale, medical treatment,
  medication, exercises, additional information, certification)
- A specific suggested JavaScript data-model shape (`workerReports` object)
- A requirement to build at least 3 realistic sample datasets and a
  dataset switcher that updates the document live, without a page reload
- Detailed page-by-page structure (what belongs on page 1 vs. 2 vs. 3)
- Print/PDF requirements (`@page` A4, `page-break` rules, no application
  chrome in print output, exactly 3 printed pages)
- Code-quality, accessibility, and folder-structure requirements, including
  a specific target folder layout
- Documentation requirements: this file (`AI-PROMPTS.md`) and `README.md`,
  including an "Assumptions" section for any ambiguity encountered
- A closing instruction to prioritize, in order: PDF fidelity, dynamic
  data, clean code, print quality, and professional UI — without
  sacrificing PDF structure for visual flair

## Prompt 2 — (Self-directed) PDF Structure Analysis

Before writing any code, Claude inspected all 3 pages of the reference PDF
(both the extracted text and a rasterized image of each page) to build the
static/dynamic field inventory described in the brief, and extracted the
WCB logo directly from the PDF's embedded image and soft-mask objects
rather than sourcing a logo from elsewhere.

## Prompt 3 — (Self-directed) Implementation

Claude implemented the data model (`data.js`), the render layer
(`renderer.js`), the bootstrap script (`app.js`), the document markup
(`index.html`), and both stylesheets (`style.css`, `print.css`) in line
with the brief's suggested architecture and page structure.

## Prompt 4 — (Self-directed) Visual Verification

Claude served the project locally and rendered it with a headless browser
to visually check PDF fidelity, dynamic field population, checkbox and
pain-scale behavior across all three sample datasets, and the print output
(confirming exactly 3 printed A4 pages with no application chrome).

## Prompt 5 — Continue

A follow-up "Continue" prompt was given to complete the remaining
verification and documentation steps (dataset-switching screenshots, print
output check, this file, and `README.md`).
