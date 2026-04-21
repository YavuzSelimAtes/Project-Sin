import { findOfVariable, createEquationForManual } from '../equation';
import { calculateIncremantalInstallment } from './incremantalInstallment';

export const manualCalculateIncremantalInstallment = (amount, downPayment, term, preMonths, increaseRate, increasePeriod) => {

  const numberOfIncrease = Math.floor(term / increasePeriod);
  const remainingAmount = Math.floor(amount - downPayment)

  const equationWrapper = (rate) => {
    return createEquationForManual(rate, term, numberOfIncrease, increasePeriod, increaseRate);
  };
  
  let preMonthly = (findOfVariable(equationWrapper, remainingAmount))
  let amountPaid;
  let afterMonthly;
  if (preMonths > increasePeriod){
    amountPaid =(preMonthly*increasePeriod) + ((preMonthly + (preMonthly * increaseRate)) * (preMonths-increasePeriod)) + downPayment
    if( amountPaid< amount * 0.4)
        return calculateIncremantalInstallment(amount, downPayment, term, preMonths, increasePeriod)
    else afterMonthly = preMonthly + (preMonthly * increaseRate);
  }
  else {
    amountPaid =(preMonthly*preMonths) + downPayment
    if(amountPaid < amount * 0.4)
        return calculateIncremantalInstallment(amount, downPayment, term, preMonths, increasePeriod)
    afterMonthly = preMonthly;
  }

  const final = Math.floor((amount - downPayment) 
                - (afterMonthly * (term - preMonths - 1)) 
                - (preMonthly * preMonths));

  return {
    preMonthly,
    afterMonthly,
    final,
    annualIncrease: increaseRate
  };
};