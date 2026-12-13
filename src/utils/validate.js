// Limits for each input. Kept in one place so the UI and validation agree.
export const LIMITS = {
  amount: { min: 1000, max: 100000000 }, // ₹1,000 to ₹10 crore
  rate: { min: 0, max: 50 }, // % per year
  tenure: { min: 1, max: 30 }, // years
};

/**
 * Validates the raw string values from the form.
 * Returns an object with an error message per invalid field (empty if all valid).
 */
export function validate({ amount, rate, tenure }) {
  const errors = {};

  const a = Number(amount);
  if (amount.trim() === "") errors.amount = "Loan amount is required.";
  else if (Number.isNaN(a)) errors.amount = "Enter a valid number.";
  else if (a < LIMITS.amount.min || a > LIMITS.amount.max)
    errors.amount = `Enter an amount between ₹${LIMITS.amount.min.toLocaleString("en-IN")} and ₹${LIMITS.amount.max.toLocaleString("en-IN")}.`;

  const r = Number(rate);
  if (rate.trim() === "") errors.rate = "Interest rate is required.";
  else if (Number.isNaN(r)) errors.rate = "Enter a valid number.";
  else if (r < LIMITS.rate.min || r > LIMITS.rate.max)
    errors.rate = `Enter a rate between ${LIMITS.rate.min}% and ${LIMITS.rate.max}%.`;

  const t = Number(tenure);
  if (tenure.trim() === "") errors.tenure = "Tenure is required.";
  else if (Number.isNaN(t)) errors.tenure = "Enter a valid number.";
  else if (!Number.isInteger(t)) errors.tenure = "Tenure must be a whole number of years.";
  else if (t < LIMITS.tenure.min || t > LIMITS.tenure.max)
    errors.tenure = `Enter a tenure between ${LIMITS.tenure.min} and ${LIMITS.tenure.max} years.`;

  return errors;
}
