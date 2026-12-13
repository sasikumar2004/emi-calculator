import { describe, it, expect } from "vitest";
import { EMIcalculator } from "./emi";
import { validate } from "./validate";

describe("EMIcalculator", () => {
  it("calculates EMI for ₹5,00,000 at 10% for 5 years", () => {
    expect(EMIcalculator(500000, 10, 5)).toEqual({
      monthlyEMI: 10623.52,
      totalPayment: 637411.2,
      totalInterest: 137411.2,
    });
  });

  it("handles 0% interest without dividing by zero", () => {
    expect(EMIcalculator(500000, 0, 5)).toEqual({
      monthlyEMI: 8333.33,
      totalPayment: 499999.8,
      totalInterest: 0,
    });
  });
});

describe("validate", () => {
  const ok = { amount: "500000", rate: "10", tenure: "5" };

  it("accepts valid input", () => {
    expect(validate(ok)).toEqual({});
  });

  it("rejects empty fields", () => {
    const errors = validate({ amount: "", rate: "", tenure: "" });
    expect(Object.keys(errors)).toEqual(["amount", "rate", "tenure"]);
  });

  it("rejects out-of-range and non-integer values", () => {
    expect(validate({ ...ok, amount: "-5" }).amount).toBeDefined();
    expect(validate({ ...ok, rate: "60" }).rate).toBeDefined();
    expect(validate({ ...ok, tenure: "2.5" }).tenure).toBeDefined();
  });
});
