const assert = require("assert");
const { calculateSummary } = require("../public/pricing-logic.js");

const indiaBaseOnly = calculateSummary({
  plan: "growth",
  billing: "monthly",
  country: "India",
  extraSeats: 0,
  prioritySupport: false,
  promoCode: "",
  promoApplied: false
});

assert.strictEqual(indiaBaseOnly.base, 4067);

const indiaWithAddons = calculateSummary({
  plan: "growth",
  billing: "monthly",
  country: "India",
  extraSeats: 3,
  prioritySupport: true,
  promoCode: "",
  promoApplied: false
});

assert.strictEqual(indiaWithAddons.addons, 5395);

const indiaWithPromo = calculateSummary({
  plan: "growth",
  billing: "monthly",
  country: "India",
  extraSeats: 3,
  prioritySupport: true,
  promoCode: "SAVE10",
  promoApplied: true
});

assert.strictEqual(indiaWithPromo.discount, 946.2);
assert.strictEqual(indiaWithPromo.taxes, 1533.01);
assert.strictEqual(indiaWithPromo.total, 10048.81);

console.log("Pricing calculations verified.");
