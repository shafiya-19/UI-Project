/**
 * renderer.js
 * -----------------------------------------------------------------------
 * ONLY document-rendering functions live here. Each function takes the
 * active dataset (or a slice of it) and returns/injects markup for one
 * part of the document. No event listeners and no dataset-switching
 * logic belong in this file — see app.js.
 * -----------------------------------------------------------------------
 */

const Renderer = (() => {

  /** Escapes text before it is placed into innerHTML, since every value
   *  on screen comes from data.js rather than static markup. */
  function esc(value) {
    if (value === undefined || value === null || value === "") return "";
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /** Builds a <table> from a column spec + row array. Renders a single
   *  "No expenses reported" row when the array is empty. */
  function buildTable(columns, rows) {
    const theadCells = columns.map(c => `<th>${esc(c.label)}</th>`).join("");

    let tbodyRows;
    if (!rows || rows.length === 0) {
      tbodyRows = `<tr class="empty-state-row"><td colspan="${columns.length}">No expenses reported</td></tr>`;
    } else {
      tbodyRows = rows.map(row => {
        const cells = columns.map(c => `<td>${esc(row[c.key])}</td>`).join("");
        return `<tr>${cells}</tr>`;
      }).join("");
    }

    return `<table class="doc-table"><thead><tr>${theadCells}</tr></thead><tbody>${tbodyRows}</tbody></table>`;
  }

  function renderHeader(data) {
    return `
      <div class="logo-block">
        <img src="assets/images/wcb-logo.png" alt="Workers Compensation Board of Manitoba logo">
      </div>
      <div class="contact-block">
        333 Broadway<br>
        Winnipeg, MB R3C 4W3<br>
        Phone: (204) 954-4321<br>
        Toll Free: 1-855-954-4321<br>
        wcb.mb.ca
      </div>
      <div class="title-block">
        <h1>Medical &amp; Travel Expense Request</h1>
        <span class="claim-box">Claim No. ${esc(data.claimNumber)}</span>
      </div>
    `;
  }

  function renderWorkerIntro(data) {
    return `<span class="worker-name">${esc(data.workerName)}</span> requested reimbursement for the following medical and/or travel expenses:`;
  }

  function renderPrescriptionDrugs(data) {
    const columns = [
      { key: "drugName", label: "Drug Name" },
      { key: "prescriptionDate", label: "Prescription Date" },
      { key: "datePurchased", label: "Date Purchased" },
      { key: "healthcareProvider", label: "Healthcare Provider Name" },
      { key: "paidAmount", label: "Paid Amount" }
    ];
    return buildTable(columns, data.prescriptionDrugs);
  }

  function renderOTCDrugs(data) {
    const columns = [
      { key: "drugName", label: "Drug Name" },
      { key: "datePurchased", label: "Date Purchased" },
      { key: "paidAmount", label: "Paid Amount" },
      { key: "sellerName", label: "Seller's Name" },
      { key: "reason", label: "Reason for Purchasing" }
    ];
    return buildTable(columns, data.overTheCounterDrugs);
  }

  function renderMedicalSupplies(data) {
    const columns = [
      { key: "itemPurchased", label: "Item Purchased" },
      { key: "datePurchased", label: "Date Purchased" },
      { key: "prescribed", label: "Was this Prescribed?" },
      { key: "healthcareProvider", label: "Healthcare Provider Name" },
      { key: "paidAmount", label: "Paid Amount" },
      { key: "sellerName", label: "Seller's Name" }
    ];
    return buildTable(columns, data.medicalSupplies);
  }

  function renderParking(data) {
    const columns = [
      { key: "facilityAddress", label: "Address of Healthcare Provider/Medical Facility" },
      { key: "date", label: "Date" },
      { key: "paidAmount", label: "Paid Amount" },
      { key: "meterUsed", label: "Meter Used?" },
      { key: "meterNumber", label: "Meter Number" }
    ];
    return buildTable(columns, data.parking);
  }

  function renderMileage(data) {
    const columns = [
      { key: "appointmentDate", label: "Appointment Date" },
      { key: "healthcareFacility", label: "Address of Healthcare Provider/Medical Facility" },
      { key: "workplace", label: "Address of Workplace" },
      { key: "kilometers", label: "Number of km (Round Trip)" }
    ];
    return buildTable(columns, data.mileage);
  }

  function renderBusTaxi(data) {
    const columns = [
      { key: "appointmentDate", label: "Appointment Date" },
      { key: "startingPoint", label: "Address of Starting Point" },
      { key: "healthcareFacility", label: "Address of Healthcare Provider/Medical Facility" },
      { key: "transportType", label: "Bus or Taxi (indicate one)" },
      { key: "totalFare", label: "Total Fare Paid" }
    ];
    return buildTable(columns, data.busTaxi);
  }

  function renderPrivacyNotice(data) {
    const box = data.privacyNoticeAccepted ? "\u2611" : "\u2610";
    return `
      <span class="checkbox" aria-hidden="true">${box}</span>
      <span>I understand that the <a href="#" onclick="return false;">Privacy Notice</a> applies to the personal information collected in this document.</span>
    `;
  }

  function renderFooter(data, pageNumber, totalPages) {
    return `
      <div class="footer-left">Worker App ID: ${esc(data.workerAppId)}</div>
      <div class="footer-right">
        <div>Submitted: ${esc(data.submittedAt)}</div>
        <div>Page ${pageNumber} of ${totalPages}</div>
      </div>
    `;
  }

  return {
    renderHeader,
    renderWorkerIntro,
    renderPrescriptionDrugs,
    renderOTCDrugs,
    renderMedicalSupplies,
    renderParking,
    renderMileage,
    renderBusTaxi,
    renderPrivacyNotice,
    renderFooter
  };

})();
