import { useState } from "react";
import { EMIcalculator } from "../utils/emi";
import { validate, LIMITS } from "../utils/validate";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const FIELDS = [
  { name: "amount", label: "Loan amount", unit: "₹", step: 1000, sliderMax: 10000000 },
  { name: "rate", label: "Interest rate (p.a.)", unit: "%", step: 0.1, sliderMax: 30 },
  { name: "tenure", label: "Loan tenure", unit: "Years", step: 1, sliderMax: 30 },
];

export default function EmiCalculator() {
  // Inputs are kept as strings so a field can be empty or half-typed ("7.").
  const [values, setValues] = useState({ amount: "500000", rate: "10", tenure: "5" });

  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;
  const result = isValid
    ? EMIcalculator(Number(values.amount), Number(values.rate), Number(values.tenure))
    : null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  // Share of the total payment that is principal, for the breakdown bar.
  const principalShare = result
    ? (Number(values.amount) / (Number(values.amount) + result.totalInterest)) * 100
    : 0;

  return (
    <div className="calc">
      <form className="calc__form" noValidate onSubmit={(e) => e.preventDefault()}>
        {FIELDS.map(({ name, label, unit, step, sliderMax }) => {
          const num = Number(values[name]);
          const sliderValue = Number.isNaN(num)
            ? LIMITS[name].min
            : Math.min(Math.max(num, LIMITS[name].min), sliderMax);
          return (
            <div className="field" key={name}>
              <div className="field__top">
                <label htmlFor={name}>{label}</label>
                <div className={`field__box ${errors[name] ? "field__box--error" : ""}`}>
                  {unit === "₹" && <span className="field__unit">₹</span>}
                  <input
                    id={name}
                    name={name}
                    type="number"
                    step={step}
                    value={values[name]}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${name}-error` : undefined}
                  />
                  {unit !== "₹" && <span className="field__unit">{unit}</span>}
                </div>
              </div>
              <input
                className="field__slider"
                type="range"
                name={name}
                aria-label={`${label} slider`}
                min={LIMITS[name].min}
                max={sliderMax}
                step={step}
                value={sliderValue}
                onChange={handleChange}
              />
              {errors[name] && (
                <p className="field__error" id={`${name}-error`}>
                  {errors[name]}
                </p>
              )}
            </div>
          );
        })}
      </form>

      <aside className="calc__result" aria-live="polite">
        {result ? (
          <>
            <p className="calc__label">Monthly EMI</p>
            <p className="calc__emi">{inr.format(result.monthlyEMI)}</p>

            <div className="bar" aria-hidden="true">
              <div className="bar__principal" style={{ width: `${principalShare}%` }} />
            </div>
            <div className="legend">
              <span><i className="dot dot--principal" /> Principal</span>
              <span><i className="dot dot--interest" /> Interest</span>
            </div>

            <dl className="summary">
              <div>
                <dt>Principal amount</dt>
                <dd>{inr.format(Number(values.amount))}</dd>
              </div>
              <div>
                <dt>Total interest</dt>
                <dd>{inr.format(result.totalInterest)}</dd>
              </div>
              <div className="summary__total">
                <dt>Total payment</dt>
                <dd>{inr.format(result.totalPayment)}</dd>
              </div>
            </dl>
          </>
        ) : (
          <p className="calc__empty">Enter valid loan details to see your EMI.</p>
        )}
      </aside>
    </div>
  );
}
