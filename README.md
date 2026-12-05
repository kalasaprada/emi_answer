# Loan EMI Calculator

A responsive React web app that calculates monthly loan EMI, total interest, and total repayment.

## Features

- Inputs for loan amount, annual interest rate, and tenure in years
- Input validation with clear error messages
- Supports a 0% interest rate
- Displays monthly EMI, total interest, and total payment
- Responsive layout for desktop and mobile
- Uses INR currency formatting

## Run locally

You need Node.js and npm installed.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## EMI formula

For a non-zero monthly interest rate:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = loan principal
- `r` = monthly interest rate (annual rate / 12 / 100)
- `n` = total number of monthly payments

For a 0% interest rate, `EMI = P / n`.

## Validation

- Loan amount must be greater than zero.
- Annual interest rate must be zero or greater.
- Tenure must be greater than zero.
- Empty and non-numeric values are rejected.
