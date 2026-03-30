(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.PricingLogic = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  const EXCHANGE_RATE = 83;
  const FORCE_RUPEE_SYMBOL = true;
  const TAX_RATES = {
    USA: 0.08,
    India: 0.18
  };

  const pricingCatalog = {
    starter: {
      name: "Starter Plan",
      monthlyBaseUsd: 19
    },
    growth: {
      name: "Growth Plan",
      monthlyBaseUsd: 49
    },
    scale: {
      name: "Scale Plan",
      monthlyBaseUsd: 99
    }
  };

  const addons = {
    seatMonthlyUsd: 12,
    prioritySupportMonthlyUsd: 29
  };

  function roundMoney(value) {
    return Math.round(value * 100) / 100;
  }

  function getBillingMultiplier(billing) {
    return billing === "yearly" ? 10 : 1;
  }

  function convertCurrency(usdAmount, country) {
    return country === "India" ? roundMoney(usdAmount * EXCHANGE_RATE) : roundMoney(usdAmount);
  }

  function getCurrencySymbol(country) {
    if (FORCE_RUPEE_SYMBOL) {
      return "₹";
    }
    return country === "India" ? "₹" : "$";
  }

  function formatMoney(amount, country) {
    return `${getCurrencySymbol(country)}${amount.toFixed(2)}`;
  }

  function calculateSummary(input) {
    const selectedPlan = pricingCatalog[input.plan];
    const billingMultiplier = getBillingMultiplier(input.billing);
    const country = input.country;
    const extraSeats = Math.max(Number(input.extraSeats) || 0, 0);
    const prioritySupportEnabled = Boolean(input.prioritySupport);
    const promoCode = String(input.promoCode || "").trim().toUpperCase();

    const baseUsd = selectedPlan.monthlyBaseUsd * billingMultiplier;
    const seatAddonUsd = addons.seatMonthlyUsd * extraSeats * billingMultiplier;
    const prioritySupportUsd = (prioritySupportEnabled ? addons.prioritySupportMonthlyUsd : 0) * billingMultiplier;
    const addonsUsd = seatAddonUsd + prioritySupportUsd;
    const subtotalUsd = baseUsd + addonsUsd;
    const discountUsd = input.promoApplied && promoCode === "SAVE10" ? roundMoney(subtotalUsd * 0.1) : 0;
    const taxableUsd = subtotalUsd - discountUsd;
    const taxUsd = roundMoney(taxableUsd * TAX_RATES[country]);
    const totalUsd = roundMoney(taxableUsd + taxUsd);

    return {
      country,
      planName: selectedPlan.name,
      billingLabel: input.billing === "monthly" ? "Monthly" : "Yearly",
      base: convertCurrency(baseUsd, country),
      extraSeats: convertCurrency(seatAddonUsd, country),
      prioritySupport: convertCurrency(prioritySupportUsd, country),
      addons: convertCurrency(addonsUsd, country),
      discount: convertCurrency(discountUsd, country),
      taxes: convertCurrency(taxUsd, country),
      total: convertCurrency(totalUsd, country),
      exchangeRate: EXCHANGE_RATE,
      taxRate: TAX_RATES[country]
    };
  }

  return {
    EXCHANGE_RATE,
    FORCE_RUPEE_SYMBOL,
    TAX_RATES,
    pricingCatalog,
    addons,
    roundMoney,
    calculateSummary,
    getCurrencySymbol,
    formatMoney
  };
});
