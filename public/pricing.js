(function () {
  const { calculateSummary, formatMoney } = window.PricingLogic;

  const elements = {
    plan: document.getElementById("plan"),
    billing: document.getElementById("billing"),
    checkoutButton: document.getElementById("checkoutButton"),
    checkoutPanel: document.getElementById("checkoutPanel"),
    country: document.getElementById("country"),
    extraSeats: document.getElementById("extraSeats"),
    prioritySupport: document.getElementById("prioritySupport"),
    promoCode: document.getElementById("promoCode"),
    applyPromoButton: document.getElementById("applyPromoButton"),
    promoMessage: document.getElementById("promoMessage"),
    summaryPlanName: document.getElementById("summaryPlanName"),
    summaryBilling: document.getElementById("summaryBilling"),
    basePriceValue: document.getElementById("basePriceValue"),
    addonsValue: document.getElementById("addonsValue"),
    discountValue: document.getElementById("discountValue"),
    taxesValue: document.getElementById("taxesValue"),
    totalValue: document.getElementById("totalValue"),
    extraSeatsValue: document.getElementById("extraSeatsValue"),
    prioritySupportValue: document.getElementById("prioritySupportValue"),
    conversionNote: document.getElementById("conversionNote"),
    taxNote: document.getElementById("taxNote")
  };

  let promoApplied = false;

  function renderSummary() {
    const summary = calculateSummary({
      plan: elements.plan.value,
      billing: elements.billing.value,
      country: elements.country.value,
      extraSeats: elements.extraSeats.value,
      prioritySupport: elements.prioritySupport.checked,
      promoCode: elements.promoCode.value,
      promoApplied
    });

    elements.summaryPlanName.textContent = summary.planName;
    elements.summaryBilling.textContent = summary.billingLabel;
    elements.basePriceValue.textContent = formatMoney(summary.base, summary.country);
    elements.addonsValue.textContent = formatMoney(summary.addons, summary.country);
    elements.discountValue.textContent = `-${formatMoney(summary.discount, summary.country)}`;
    elements.taxesValue.textContent = formatMoney(summary.taxes, summary.country);
    elements.totalValue.textContent = formatMoney(summary.total, summary.country);
    elements.extraSeatsValue.textContent = formatMoney(summary.extraSeats, summary.country);
    elements.prioritySupportValue.textContent = formatMoney(summary.prioritySupport, summary.country);

    if (summary.country === "India") {
      elements.conversionNote.textContent = `INR conversion uses $1 = ₹${summary.exchangeRate}.`;
    } else {
      elements.conversionNote.textContent = "USD pricing shown for USA.";
    }

    elements.taxNote.textContent = `Tax is calculated after discount at ${summary.taxRate * 100}% for ${summary.country}.`;
  }

  function applyPromo() {
    const promoCode = elements.promoCode.value.trim().toUpperCase();
    if (promoCode === "SAVE10") {
      promoApplied = true;
      elements.promoMessage.textContent = "Promo applied: SAVE10 gives 10% off before tax.";
    } else {
      promoApplied = false;
      elements.promoMessage.textContent = promoCode ? "Promo code not recognized." : "";
    }
    renderSummary();
  }

  elements.checkoutButton.addEventListener("click", () => {
    elements.checkoutPanel.classList.remove("hidden");
    renderSummary();
  });

  elements.plan.addEventListener("change", renderSummary);
  elements.billing.addEventListener("change", renderSummary);
  elements.country.addEventListener("change", renderSummary);
  elements.extraSeats.addEventListener("input", renderSummary);
  elements.prioritySupport.addEventListener("change", renderSummary);
  elements.applyPromoButton.addEventListener("click", applyPromo);
  elements.promoCode.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      applyPromo();
    }
  });

  renderSummary();
})();
