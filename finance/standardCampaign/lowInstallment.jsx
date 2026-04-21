export const calculateLowInstallment = (amount, downPayment, term, preMonths) => {
  let preMonthly = Math.ceil(((amount * 0.4) - downPayment) / preMonths);

  if (downPayment >= amount * 0.35) {
    preMonthly = (amount - downPayment) / 120;
  }

  const remainingPrincipal = amount - (preMonthly * preMonths) - downPayment;
  const remainingTerm = term - preMonths;

  const afterMonthly = Math.ceil(remainingPrincipal / remainingTerm);

  const increaseRate = (afterMonthly - preMonthly)/preMonthly;
  
  const final = Math.floor(amount - downPayment) 
                - (afterMonthly * (remainingTerm - 1)) 
                - (preMonthly * preMonths);

  return {
    preMonthly,
    afterMonthly,
    final,
    annualIncrease: increaseRate
  };
};