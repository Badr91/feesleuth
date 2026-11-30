/* FeeSleuth — Lightweight Interactive Helpers (0 dependencies) */
(function () {
  // 1. Mobile Navigation Toggle
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav-links]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
  }

  // 2. Freelance Tax Reserve Calculator (Homepage)
  const revenueInput = document.getElementById("calc-revenue");
  const expensesInput = document.getElementById("calc-expenses");
  const rateSelect = document.getElementById("calc-rate");
  const outNet = document.getElementById("out-net");
  const outTax = document.getElementById("out-tax");
  const outQuarterly = document.getElementById("out-quarterly");
  const outTakeHome = document.getElementById("out-takehome");

  function fmt(num) {
    return "$" + Math.max(0, Math.round(num)).toLocaleString("en-US");
  }

  function updateCalc() {
    if (!revenueInput || !expensesInput || !rateSelect) return;
    const rev = parseFloat(revenueInput.value) || 0;
    const exp = parseFloat(expensesInput.value) || 0;
    const rate = parseFloat(rateSelect.value) || 0.25;
    const net = Math.max(0, rev - exp);
    const monthlyTax = net * rate;
    const quarterlyTax = monthlyTax * 3;
    const takeHome = net - monthlyTax;

    if (outNet) outNet.textContent = fmt(net) + " / mo";
    if (outTax) outTax.textContent = fmt(monthlyTax) + " / mo";
    if (outQuarterly) outQuarterly.textContent = fmt(quarterlyTax) + " / qtr";
    if (outTakeHome) outTakeHome.textContent = fmt(takeHome) + " / mo";
  }

  if (revenueInput) {
    [revenueInput, expensesInput, rateSelect].forEach(function (el) {
      el.addEventListener("input", updateCalc);
      el.addEventListener("change", updateCalc);
    });
    updateCalc();
  }

  // 3. Category Filter Tabs (/tools page)
  const filterBtns = document.querySelectorAll("[data-filter]");
  const toolCards = document.querySelectorAll("[data-category]");
  if (filterBtns.length && toolCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const chosen = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        toolCards.forEach(function (card) {
          const cat = card.getAttribute("data-category");
          card.style.display = (chosen === "all" || cat === chosen) ? "flex" : "none";
        });
      });
    });
  }
})();
