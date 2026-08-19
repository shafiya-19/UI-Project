/**
 * renderer.js
 * ------------------------------------------------------------------
 * Turns a dataset object (see data.js) into DOM content. No dataset
 * values live in this file — everything here is structure/behaviour.
 * app.js is responsible for calling render() with the active dataset.
 * ------------------------------------------------------------------
 */

const Renderer = (() => {

  const TOTAL_PAGES = 3;

  /* ---------------------------------------------------------- *
   * Generic helpers
   * ---------------------------------------------------------- */

  /** Reads a (possibly nested) value from an object via "a.b.c" path. */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc == null ? acc : acc[key]), obj);
  }

  /** Empties an element and appends any number of children/strings. */
  function setContent(el, ...children) {
    el.textContent = "";
    children.forEach((child) => {
      if (child == null) return;
      el.append(child);
    });
  }

  /**
   * Builds a single checkbox glyph. `checked` toggles the filled state.
   * Exposed as an accessible checkbox (role + aria-checked) rather than
   * a purely decorative glyph, so the selected option in each group is
   * announced to assistive technology, not just conveyed visually.
   */
  function createCheckbox(checked) {
    const span = document.createElement("span");
    span.className = "checkbox" + (checked ? " checkbox--checked" : "");
    span.setAttribute("role", "checkbox");
    span.setAttribute("aria-checked", String(checked));
    return span;
  }

  /** Builds one selectable row: [checkbox] label (label may include extra inline nodes). */
  function createOption(labelText, checked, extraNode) {
    const wrap = document.createElement("div");
    wrap.className = "option";

    wrap.append(createCheckbox(checked));

    const textWrap = document.createElement("span");
    textWrap.className = "option__label";
    textWrap.append(labelText);
    if (extraNode) textWrap.append(extraNode);
    wrap.append(textWrap);

    return wrap;
  }

  /** Appends the small caption label ("Select one:", "I am working:") shown atop a checkbox box. */
  function appendBoxLabel(container, text) {
    const label = document.createElement("p");
    label.className = "checkbox-box__label";
    label.textContent = text;
    container.append(label);
  }

  /** A short underlined fill-in span used inline within an option (e.g. a date). */
  function createInlineFill(value, captionText) {
    const box = document.createElement("span");
    box.className = "inline-fill";

    const valueSpan = document.createElement("span");
    valueSpan.className = "inline-fill__value fill";
    valueSpan.textContent = value || "";
    box.append(valueSpan);

    if (captionText) {
      const caption = document.createElement("span");
      caption.className = "inline-fill__caption";
      caption.textContent = captionText;
      box.append(caption);
    }
    return box;
  }

  function formatDateTimeSplit(dateTimeString) {
    // "March 19, 2024 19:21" -> renders as-is; kept as a single
    // formatted string since the source data already stores it
    // pre-formatted (see data.js).
    return dateTimeString || "";
  }

  /* ---------------------------------------------------------- *
   * Header (Page 1 only)
   * ---------------------------------------------------------- */
  function renderHeader(container, data) {
    setContent(container);

    const brand = document.createElement("div");
    brand.className = "report-header__brand";

    const logo = document.createElement("img");
    logo.src = "assets/images/wcb-logo.png";
    logo.alt = "Workers Compensation Board of Manitoba logo";
    logo.className = "report-header__logo";
    brand.append(logo);

    const contact = document.createElement("div");
    contact.className = "report-header__contact";
    contact.innerHTML = `
      <p>333 Broadway</p>
      <p>Winnipeg, MB R3C 4W3</p>
      <p>Phone: (204) 954-4321</p>
      <p>Toll Free: 1-855-954-4321</p>
      <p>wcb.mb.ca</p>
    `;
    brand.append(contact);

    const titleBlock = document.createElement("div");
    titleBlock.className = "report-header__title-block";

    const title = document.createElement("p");
    title.className = "report-header__title";
    title.textContent = "Worker Progress Report";
    titleBlock.append(title);

    const claimRow = document.createElement("div");
    claimRow.className = "report-header__claim-row";

    const claimBox = document.createElement("div");
    claimBox.className = "claim-box";
    claimBox.innerHTML = `Claim No. <span class="fill">${escapeHtml(data.claimNumber)}</span>`;

    const typeBox = document.createElement("div");
    typeBox.className = "claim-type-box";
    typeBox.textContent = data.claimType;

    claimRow.append(claimBox, typeBox);
    titleBlock.append(claimRow);

    container.append(brand, titleBlock);
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  /* ---------------------------------------------------------- *
   * Return to Work — status box
   * ---------------------------------------------------------- */
  function renderReturnToWorkStatus(container, rtw) {
    setContent(container);
    appendBoxLabel(container, "Select one:");

    const row = document.createElement("div");
    row.className = "option-row option-row--3";

    row.append(
      createOption("I have not missed time from work", rtw.status === "notMissed"),
      createOption("I have not returned to work", rtw.status === "notReturned"),
      createOption(
        "I returned to work on:",
        rtw.status === "returned",
        createInlineFill(rtw.returnDate, "Date")
      )
    );

    container.append(row);
  }

  /* ---------------------------------------------------------- *
   * Return to Work — work status box
   * ---------------------------------------------------------- */
  function renderWorkStatus(container, rtw) {
    setContent(container);
    appendBoxLabel(container, "I am working:");

    const row = document.createElement("div");
    row.className = "option-row option-row--4";
    row.append(
      createOption("Full duties, regular hours", rtw.workStatus === "fullRegular"),
      createOption("Full duties, reduced hours", rtw.workStatus === "fullReduced"),
      createOption("Modified duties, regular hours", rtw.workStatus === "modifiedRegular"),
      createOption("Modified duties, reduced hours", rtw.workStatus === "modifiedReduced")
    );

    const otherRow = document.createElement("div");
    otherRow.className = "option-row option-row--1";
    const otherFill = document.createElement("span");
    otherFill.className = "underline-fill fill";
    otherFill.textContent = rtw.otherText || "";
    otherRow.append(createOption("Other:", rtw.workStatus === "other", otherFill));

    container.append(row, otherRow);
  }

  /* ---------------------------------------------------------- *
   * Recovery status box
   * ---------------------------------------------------------- */
  function renderRecoveryStatus(container, recovery) {
    setContent(container);
    appendBoxLabel(container, "Select one:");

    const row = document.createElement("div");
    row.className = "option-row option-row--2";
    row.append(
      createOption("I have not fully recovered from my workplace injury.", recovery.status === "notRecovered"),
      createOption("I have fully recovered from my workplace injury.", recovery.status === "fullyRecovered")
    );
    container.append(row);
  }

  /* ---------------------------------------------------------- *
   * Pain scale (1–10)
   * ---------------------------------------------------------- */
  function renderPainScale(container, painLevel) {
    setContent(container);

    const grid = document.createElement("div");
    grid.className = "pain-scale__grid";

    for (let n = 1; n <= 10; n += 1) {
      const item = document.createElement("div");
      item.className = "pain-scale__item" + (painLevel === n ? " pain-scale__item--selected" : "");
      item.append(createCheckbox(painLevel === n));
      const num = document.createElement("span");
      num.textContent = n;
      item.append(num);
      grid.append(item);
    }
    container.append(grid);
  }

  /* ---------------------------------------------------------- *
   * Medical treatment status box
   * ---------------------------------------------------------- */
  function renderTreatmentStatus(container, treatment) {
    setContent(container);
    appendBoxLabel(container, "Select one:");

    const row = document.createElement("div");
    row.className = "option-row option-row--2 option-row--provider";

    row.append(
      createOption(
        "I am not continuing to receive medical treatment for my workplace injury.",
        treatment.status === "notContinuing"
      ),
      createOption(
        "I am continuing to receive medical treatment for my workplace injury from:",
        treatment.status === "continuing"
      )
    );

    const providerFill = document.createElement("div");
    providerFill.className = "provider-fill";
    providerFill.append(createInlineFill(treatment.providerType, "(Medical Provider Type)"));

    row.append(providerFill);
    container.append(row);
  }

  /* ---------------------------------------------------------- *
   * Medication status box
   * ---------------------------------------------------------- */
  function renderMedicationStatus(container, medication) {
    setContent(container);
    appendBoxLabel(container, "Select one:");

    const row = document.createElement("div");
    row.className = "option-row option-row--2 option-row--medication";

    row.append(
      createOption("I am not taking medication for my workplace injury.", medication.status === "notTaking"),
      createOption("I am taking medication for my workplace injury:", medication.status === "taking")
    );

    const nameFill = document.createElement("div");
    nameFill.className = "provider-fill";
    nameFill.append(createInlineFill(medication.name, "(Name of prescribed medication)"));
    row.append(nameFill);

    container.append(row);
  }

  /* ---------------------------------------------------------- *
   * Home exercises status box
   * ---------------------------------------------------------- */
  function renderExerciseStatus(container, exercises) {
    setContent(container);
    appendBoxLabel(container, "Select one:");

    const row = document.createElement("div");
    row.className = "option-row option-row--2";
    row.append(
      createOption("I am not doing home exercises for my workplace injury.", exercises.status === "notDoing"),
      createOption("I am doing home exercises for my workplace injury.", exercises.status === "doing")
    );
    container.append(row);
  }

  /* ---------------------------------------------------------- *
   * Simple text-fill fields (paragraphs, field lines)
   * ---------------------------------------------------------- */
  function renderTextFields(root, data) {
    root.querySelectorAll("[data-field]").forEach((el) => {
      const path = el.getAttribute("data-field");
      const value = getByPath(data, path);
      el.textContent = value || "";
      el.classList.toggle("fill--empty", !value);
    });
  }

  /* ---------------------------------------------------------- *
   * Footer (all pages)
   * ---------------------------------------------------------- */
  function renderFooter(container, data) {
    const page = Number(container.getAttribute("data-page"));
    setContent(container);

    const left = document.createElement("p");
    left.className = "report-footer__id";
    left.innerHTML = `Worker App ID: <span class="fill">${escapeHtml(data.workerAppId)}</span>`;

    const right = document.createElement("div");
    right.className = "report-footer__right";

    const submitted = document.createElement("p");
    submitted.innerHTML = `Submitted: <span class="fill">${escapeHtml(formatDateTimeSplit(data.submittedAt))}</span>`;

    const pageNum = document.createElement("p");
    pageNum.className = "report-footer__page";
    pageNum.textContent = `Page ${page} of ${TOTAL_PAGES}`;

    right.append(submitted, pageNum);
    container.append(left, right);
  }

  /* ---------------------------------------------------------- *
   * Certification checkboxes (Page 3)
   * ---------------------------------------------------------- */
  function renderCertification(data) {
    const certEl = document.getElementById("cert-check");
    const privacyEl = document.getElementById("privacy-check");
    const certified = !!data.certification.certified;
    const privacyAccepted = !!data.certification.privacyNoticeAccepted;

    if (certEl) {
      certEl.classList.toggle("checkbox--checked", certified);
      certEl.setAttribute("aria-checked", String(certified));
    }
    if (privacyEl) {
      privacyEl.classList.toggle("checkbox--checked", privacyAccepted);
      privacyEl.setAttribute("aria-checked", String(privacyAccepted));
    }
  }

  /* ---------------------------------------------------------- *
   * Top-level entry point
   * ---------------------------------------------------------- */
  function render(data) {
    // Page 1
    renderHeader(document.getElementById("report-header"), data);
    renderReturnToWorkStatus(document.getElementById("box-rtw-status"), data.returnToWork);
    renderWorkStatus(document.getElementById("box-work-status"), data.returnToWork);
    renderRecoveryStatus(document.getElementById("box-recovery-status"), data.recovery);

    // Page 2
    renderPainScale(document.getElementById("pain-scale"), data.medical.painLevel);
    renderTreatmentStatus(document.getElementById("box-treatment-status"), data.medical.treatment);
    renderMedicationStatus(document.getElementById("box-medication-status"), data.medical.medication);
    renderExerciseStatus(document.getElementById("box-exercise-status"), data.medical.exercises);

    // Page 3
    renderCertification(data);

    // Plain text-fill fields across all pages
    renderTextFields(document, data);

    // Footers on every page
    document.querySelectorAll(".report-footer").forEach((footer) => renderFooter(footer, data));
  }

  return { render, getByPath };
})();
