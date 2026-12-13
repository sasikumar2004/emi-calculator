/**
 * Calculates the monthly EMI for a loan.
 *
 * EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
 *   P = principal, r = monthly interest rate, n = number of months
 *
 * @param {number} p - Loan amount (principal)
 * @param {number} r - Annual interest rate in percent (e.g. 10 for 10%)
 * @param {number} n - Tenure in years
 * @returns {{ monthlyEMI: number, totalPayment: number, totalInterest: number }}
 */
export function EMIcalculator(p, r, n) {
  const InterestRate = r / 12 / 100;
  const loanTenure = n * 12;

  let emi;

  // At 0% the formula divides by zero, so the EMI is just principal / months
  if (InterestRate === 0) {
    emi = p / loanTenure;
  } else {
    const power = (1 + InterestRate) ** loanTenure;
    emi = (p * InterestRate * power) / (power - 1);
  }

  emi = Math.round(emi * 100) / 100;

  const totalPayment = Math.round(emi * loanTenure * 100) / 100;
  // Rounding the EMI can make totalPayment a few paise below p at 0% interest,
  // so clamp to 0 rather than show a negative interest.
  const totalInterest = Math.max(0, Math.round((totalPayment - p) * 100) / 100);

  return {
    monthlyEMI: emi,
    totalPayment: totalPayment,
    totalInterest: totalInterest,
  };
}
