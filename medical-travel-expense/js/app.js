/**
 * app.js
 * -----------------------------------------------------------------------
 * Handles: initial render, dataset dropdown wiring, and the print button.
 * No rendering markup lives here — it calls into Renderer (renderer.js)
 * and reads from datasets (data.js).
 * -----------------------------------------------------------------------
 */

(() => {

  const els = {
    datasetSelect: document.getElementById("dataset-select"),
    printButton: document.getElementById("print-button"),

    headerPage1: document.getElementById("header-page1"),
    workerIntro: document.getElementById("worker-intro"),

    tablePrescription: document.getElementById("table-prescription"),
    tableOtc: document.getElementById("table-otc"),
    tableSupplies: document.getElementById("table-supplies"),
    tableParking: document.getElementById("table-parking"),
    tableMileage: document.getElementById("table-mileage"),
    tableBusTaxi: document.getElementById("table-bustaxi"),

    privacyNotice: document.getElementById("privacy-notice"),

    footerPage1: document.getElementById("footer-page1"),
    footerPage2: document.getElementById("footer-page2")
  };

  /** Renders the entire document from a given dataset key. */
  function renderDocument(datasetKey) {
    const data = datasets[datasetKey];
    if (!data) {
      console.error(`Unknown dataset key: ${datasetKey}`);
      return;
    }

    els.headerPage1.innerHTML = Renderer.renderHeader(data);
    els.workerIntro.innerHTML = Renderer.renderWorkerIntro(data);

    els.tablePrescription.innerHTML = Renderer.renderPrescriptionDrugs(data);
    els.tableOtc.innerHTML = Renderer.renderOTCDrugs(data);
    els.tableSupplies.innerHTML = Renderer.renderMedicalSupplies(data);
    els.tableParking.innerHTML = Renderer.renderParking(data);
    els.tableMileage.innerHTML = Renderer.renderMileage(data);
    els.tableBusTaxi.innerHTML = Renderer.renderBusTaxi(data);

    els.privacyNotice.innerHTML = Renderer.renderPrivacyNotice(data);

    els.footerPage1.innerHTML = Renderer.renderFooter(data, 1, 2);
    els.footerPage2.innerHTML = Renderer.renderFooter(data, 2, 2);
  }

  function handleDatasetChange(event) {
    renderDocument(event.target.value);
  }

  function handlePrintClick() {
    window.print();
  }

  function init() {
    els.datasetSelect.addEventListener("change", handleDatasetChange);
    els.printButton.addEventListener("click", handlePrintClick);

    // Initial render uses whatever the dropdown currently shows,
    // so the two always stay in sync.
    renderDocument(els.datasetSelect.value);
  }

  document.addEventListener("DOMContentLoaded", init);

})();
