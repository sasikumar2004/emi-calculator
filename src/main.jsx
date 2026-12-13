import React from "react";
import ReactDOM from "react-dom/client";
import EmiCalculator from "./components/EmiCalculator";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <header className="nav">
      <div className="container nav__inner">
        <span className="nav__logo">
          <span className="nav__mark">₹</span> LoanCalc
        </span>
        <span className="nav__tag">EMI Calculator</span>
      </div>
    </header>

    <main className="container">
      <section className="hero">
        <h1>Loan EMI Calculator</h1>
        <p>Work out your monthly instalment and the total interest you'll pay on a loan.</p>
      </section>

      <EmiCalculator />

      <section className="info">
        <h2>How is EMI calculated?</h2>
        <p className="info__formula">EMI = P × r × (1 + r)<sup>n</sup> / ((1 + r)<sup>n</sup> − 1)</p>
        <p>
          <b>P</b> is the loan amount, <b>r</b> is the monthly interest rate (annual rate ÷ 12 ÷ 100) and{" "}
          <b>n</b> is the number of monthly instalments.
        </p>
      </section>
    </main>

    <footer className="footer">
      <div className="container">Figures are estimates for illustration only.</div>
    </footer>
  </React.StrictMode>
);
