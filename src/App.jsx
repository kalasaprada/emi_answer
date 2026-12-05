
import React, { useState } from "react";

const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value);

function calculateEMI(principal, annualRate, tenureMonths) {
  const monthlyRate = annualRate / 12 / 100;

  if (monthlyRate === 0) {
    return principal / tenureMonths;
  }

  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  return (principal * monthlyRate * factor) / (factor - 1);
}

export default function App() {
  const [amount, setAmount] = useState("500000");
  const [rate, setRate] = useState("8.5");
  const [tenure, setTenure] = useState("5");
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);
  const [calculatedPrincipal, setCalculatedPrincipal] = useState(null);

  function validateAndCalculate(event) {
    event.preventDefault();

    const nextErrors = {};
    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (!amount.trim() || !Number.isFinite(principal) || principal <= 0) {
      nextErrors.amount = "Enter a loan amount greater than 0.";
    }

    if (!rate.trim() || !Number.isFinite(annualRate) || annualRate < 0) {
      nextErrors.rate = "Enter a valid interest rate (0 or more).";
    }

    if (!tenure.trim() || !Number.isFinite(years) || years <= 0) {
      nextErrors.tenure = "Enter a tenure greater than 0 years.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const months = Math.round(years * 12);
    if (months <= 0) {
      setErrors({ tenure: "Enter a valid loan tenure." });
      return;
    }

    const emi = calculateEMI(principal, annualRate, months);
    const totalPayment = emi * months;

    setResult({
      emi,
      totalPayment,
      totalInterest: totalPayment - principal,
      months,
    });

    setCalculatedPrincipal(principal);
  }

  function updateField(setter, key, value) {
    setter(value);

    if (errors[key]) {
      setErrors((current) => ({ ...current, [key]: "" }));
    }
  }

  return (
    <main className="page-shell">
      <section className="calculator-card" aria-labelledby="page-title">
        <div className="intro">
          <span className="eyebrow">SIMPLE FINANCE TOOL</span>
          <h1 id="page-title">Loan EMI Calculator</h1>
          <p>Estimate your monthly payment, total interest, and total repayment.</p>
        </div>

        <div className="content-grid">
          <form className="input-panel" onSubmit={validateAndCalculate} noValidate>
            <h2>Loan details</h2>

            <div className="field">
              <label htmlFor="amount">Loan amount (₹)</label>
              <input
                id="amount"
                type="number"
                min="1"
                step="any"
                value={amount}
                onChange={(event) => updateField(setAmount, "amount", event.target.value)}
                aria-invalid={Boolean(errors.amount)}
                placeholder="e.g. 500000"
              />
              {errors.amount && <small className="error">{errors.amount}</small>}
            </div>

            <div className="field">
              <label htmlFor="rate">Annual interest rate (%)</label>
              <input
                id="rate"
                type="number"
                min="0"
                step="any"
                value={rate}
                onChange={(event) => updateField(setRate, "rate", event.target.value)}
                aria-invalid={Boolean(errors.rate)}
                placeholder="e.g. 8.5"
              />
              {errors.rate && <small className="error">{errors.rate}</small>}
            </div>

            <div className="field">
              <label htmlFor="tenure">Loan tenure (years)</label>
              <input
                id="tenure"
                type="number"
                min="0.01"
                step="any"
                value={tenure}
                onChange={(event) => updateField(setTenure, "tenure", event.target.value)}
                aria-invalid={Boolean(errors.tenure)}
                placeholder="e.g. 5"
              />
              {errors.tenure && <small className="error">{errors.tenure}</small>}
            </div>

            <button className="calculate-button" type="submit">
              Calculate EMI
            </button>

            <p className="helper-text">
              Use a positive loan amount and tenure. A 0% interest rate is supported.
            </p>
          </form>

          <section className="result-panel" aria-live="polite">
            <div className="result-heading">
              <span className="result-icon" aria-hidden="true">₹</span>
              <div>
                <h2>Your repayment summary</h2>
                <p>Based on the last calculated details</p>
              </div>
            </div>

            {result ? (
              <>
                <div className="emi-highlight">
                  <span>Monthly EMI</span>
                  <strong>{formatINR(result.emi)}</strong>
                  <small>For {result.months} monthly payments</small>
                </div>

                <div className="summary-list">
                  <div className="summary-row">
                    <span>Loan principal</span>
                    <strong>{formatINR(calculatedPrincipal)}</strong>
                  </div>

                  <div className="summary-row">
                    <span>Total interest</span>
                    <strong>{formatINR(result.totalInterest)}</strong>
                  </div>

                  <div className="summary-row total-row">
                    <span>Total payment</span>
                    <strong>{formatINR(result.totalPayment)}</strong>
                  </div>
                </div>
              </>
            ) : (
              <div className="empty-state">
                <span aria-hidden="true">↗</span>
                <p>
                  Enter valid loan details and select
                  <strong> Calculate EMI </strong>
                  to see your result.
                </p>
              </div>
            )}
          </section>
        </div>

        <footer>
          Estimates are for illustration only. Actual lender calculations may vary.
        </footer>
      </section>
    </main>
  );
}
