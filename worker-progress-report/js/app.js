/**
 * app.js
 * ------------------------------------------------------------------
 * Bootstraps the demo application: renders the initial dataset and
 * wires up the (print-excluded) dataset switcher and print button.
 * ------------------------------------------------------------------
 */

(function initApp() {
  const select = document.getElementById("dataset-select");
  const note = document.getElementById("dataset-note");
  const printButton = document.getElementById("print-button");

  function applyDataset(key) {
    const dataset = workerReports[key];
    if (!dataset) return;
    Renderer.render(dataset);
    note.textContent = dataset.meta.note;
  }

  select.addEventListener("change", (event) => {
    applyDataset(event.target.value);
  });

  printButton.addEventListener("click", () => {
    window.print();
  });

  applyDataset(select.value);
})();
