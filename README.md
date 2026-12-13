# Loan EMI Calculator (React)

A small React component that calculates the monthly EMI, total interest and total payment for a loan.

**Live demo:** https://emi-calculator-murex-iota.vercel.app/

## Run it

```bash
npm install
npm run dev     # open http://localhost:5173
npm test        # unit tests for the EMI formula and validation
npm run build   # production build in dist/
```

## How it works

**Formula** (`src/utils/emi.js`)

```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```

- `P` = loan amount, `r` = annual rate ÷ 12 ÷ 100 (monthly rate), `n` = tenure in years × 12 (months)
- At 0% interest the formula divides by zero, so EMI = `P / n`.
- EMI is rounded to 2 decimals; total payment = EMI × months; total interest = total payment − P.
- Because the EMI is rounded, total payment can land a few paise below `P` at 0%, so total interest is clamped at 0.

**Validation** (`src/utils/validate.js`)

| Field         | Rule                                  |
| ------------- | ------------------------------------- |
| Loan amount   | Required, ₹1,000 – ₹10,00,00,000      |
| Interest rate | Required, 0% – 50% per year           |
| Tenure        | Required, whole number, 1 – 30 years  |

**UI** (`src/components/EmiCalculator.jsx`)

- Each field has a number box and a slider that share the same state.
- Results update as you type; there's no submit button.
- Inputs are kept as strings in state so a field can be empty or half-typed (`7.`) without being forced to a number.
- An invalid field gets a red border and a message, and the result panel asks for valid details instead of showing numbers.
- The result panel shows the monthly EMI, a principal vs interest bar, total interest and total payment.
- Amounts are formatted in Indian style (`₹5,00,000`) with `Intl.NumberFormat("en-IN")`.
- Works on mobile: the two columns stack below 720px.

## Project structure

```
src/
  components/EmiCalculator.jsx   calculator component
  utils/emi.js                   EMI calculation (pure function)
  utils/validate.js              input validation + limits
  utils/emi.test.js              Vitest tests
  main.jsx                       page layout (header, hero, footer)
  index.css                      styles
```

Keeping the maths and validation as pure functions outside the component makes them easy to test and reuse.
