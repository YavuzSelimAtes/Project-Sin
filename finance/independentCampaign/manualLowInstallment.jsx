export const manualCalculateLowInstallment = (amount, downPayment, preMonthly, increaseRate) => {
  if (!increaseRate) increaseRate = 0;
  let remainingAmount = Math.floor(amount - downPayment)
  const percentageOfDownPayment = downPayment / amount;
  const afterMonthly = Math.ceil(preMonthly + (preMonthly * increaseRate))
  let totalTerm = Math.ceil(remainingAmount / (preMonthly * (0.4 * (1 - percentageOfDownPayment)) + afterMonthly * (1 + (0.4 * (percentageOfDownPayment - 1)))))

  const waningMonth = (totalTerm * 0.4) * percentageOfDownPayment;
  let preMonths = Math.ceil((totalTerm * 0.4) - waningMonth); if (preMonths < 6) preMonths = 6;
  let afterMonths = Math.ceil((remainingAmount - (preMonths * preMonthly)) / afterMonthly)
  totalTerm = afterMonths + preMonths

  if (preMonths * preMonthly < (amount * 0.4) - downPayment) {
    preMonths = Math.ceil(((amount * 0.4) - downPayment) / preMonthly); if (preMonths < 6) preMonths = 6;
    afterMonths = Math.ceil((remainingAmount - (preMonths * preMonthly)) / afterMonthly)
    totalTerm = afterMonths + preMonths
  }
  remainingAmount -= preMonthly * preMonths;
  if (afterMonths < 0) {
    afterMonths = Math.ceil((amount - remainingAmount) / afterMonthly)
    totalTerm = afterMonths + preMonths
  }
  
  let final = Math.floor((amount - downPayment)
    - (afterMonthly * (afterMonths - 1))
    - (preMonthly * preMonths));

  if (final < afterMonthly * 0.9 && afterMonths > 2) {
    totalTerm--;
    if (Math.ceil(totalTerm * 0.4) * preMonthly > ((amount * 0.4) - downPayment)) preMonths = Math.ceil((totalTerm * 0.4) - waningMonth); if (preMonths < 6) preMonths = 6;

    afterMonths = totalTerm - preMonths;
    final = Math.floor((amount - downPayment)
      - (afterMonthly * (afterMonths - 1))
      - (preMonthly * preMonths));
  }

  if (final < 0) {
    afterMonths = Math.floor(-final / afterMonthly);
    totalTerm = afterMonths + preMonths;
    preMonths = Math.ceil((totalTerm * 0.4) - waningMonth); if (preMonths < 6) preMonths = 6;
    final = Math.floor((amount - downPayment)
      - (afterMonthly * (afterMonths - 1))
      - (preMonthly * preMonths));

  }

  if (afterMonths == 1) increaseRate = (final / preMonthly) - 1
  else increaseRate = (afterMonthly / preMonthly) - 1

  return {
    preMonthly,
    afterMonthly,
    totalTerm,
    preMonths,
    final,
    annualIncrease: increaseRate,
    calculatedDownPayment: downPayment
  };
};