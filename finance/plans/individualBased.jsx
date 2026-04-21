export const calculateStandardPlan = (investmentAmount, preMonthsInput) => {
  const amount = Number(investmentAmount);
  const calculatedDownPayment = 0;

  const totalTerm = Math.floor(preMonthsInput * 100 / 40);

  var preMonthly = Math.ceil(amount / totalTerm);

  for (let i = 0.99; i > 0; i -= 0.1) {
      preMonthly = Math.ceil(amount / (totalTerm + i));
    if (preMonthly * preMonthsInput >= amount * 0.4) {
      break;
    }
    else preMonthly = Math.ceil(amount / totalTerm);
  }
  
  const afterMonthly = preMonthly;
  const final = amount - (preMonthly * (totalTerm-1));
  return {
    preMonths: preMonthsInput,
    preMonthly,
    afterMonthly,
    final,
    totalTerm,
    calculatedDownPayment,
    type: 'individual'
  };
};