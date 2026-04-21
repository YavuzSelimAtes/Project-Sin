export const calculateFixedInstallment = (amount, downPayment, preMonths, term) => {
  const remainingDebt = amount - downPayment;
  var preMonthly = Math.ceil(remainingDebt / term);

  for (let i = 0.99; i > 0; i -= 0.1) {
    preMonthly = Math.ceil(remainingDebt / (term + i));
    if (downPayment + preMonthly * preMonths >= amount * 0.4) {
      break;
    }
    else preMonthly = Math.ceil(remainingDebt / term);
  }

  return {
    preMonthly,
    afterMonthly: preMonthly,
    final: Math.floor(remainingDebt - (preMonthly * (term - 1))),
    annualIncrease: 0
  };
};