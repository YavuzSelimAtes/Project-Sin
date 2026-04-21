import { findOfVariable, createEquation } from '../equation';

export const calculateIncremantalInstallment = (amount, downPayment, term, preMonths, increasePeriod) => {
  
  let preMonthly = Math.ceil(((amount * 0.4) - downPayment) / preMonths);
  let remainingTerm = term;
  let totalFactor = 0;
  let period = 0;

  while (remainingTerm > 0) {
    const chunk = remainingTerm >= increasePeriod ? increasePeriod : remainingTerm;
    const multiplier = Math.pow(2, period); 
    totalFactor += chunk * multiplier;
    remainingTerm -= chunk;
    period += 1;
  }
  if (totalFactor > 150) totalFactor = 150;

  if (downPayment >= amount * 0.2) {
    preMonthly = (amount - downPayment) / totalFactor;
    if (preMonthly * preMonths + downPayment < (amount * 0.4)) {
       preMonthly = ((amount * 0.4) - downPayment) / preMonths;
    }
  }
  
  const remainingAmount = (amount - downPayment) - (preMonthly * increasePeriod);
  const numberOfIncrease = Math.floor(term / increasePeriod);

  const equationWrapper = (rate) => {
    return createEquation(rate, term, numberOfIncrease, increasePeriod, preMonthly);
  };
  
  let percentageOfIncrease = findOfVariable(equationWrapper, remainingAmount);
  if (percentageOfIncrease > 1) percentageOfIncrease = 1;

  let afterMonthly;
  if (preMonths > increasePeriod)
    afterMonthly = preMonthly + (preMonthly * percentageOfIncrease);
  else 
    afterMonthly = preMonthly;

  const final = Math.floor((amount - downPayment) 
                - (afterMonthly * (term - preMonths - 1)) 
                - (preMonthly * preMonths));

  return {
    preMonthly,
    afterMonthly,
    final,
    annualIncrease: percentageOfIncrease
  };
};