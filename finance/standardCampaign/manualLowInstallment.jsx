import { calculateLowInstallment } from './lowInstallment'

export const manualCalculateLowInstallment = (amount, downPayment, term, preMonths, increaseRate) => {

  const afterMonths = term - preMonths  
  let preMonthly = Math.ceil((amount- downPayment) / (term + (afterMonths * increaseRate)));

  if( (preMonthly * preMonths) + downPayment < amount*0.4) return calculateLowInstallment(amount, downPayment, term, preMonths)


  const afterMonthly = Math.ceil(preMonthly + (preMonthly * increaseRate))
  
  const final = Math.floor((amount - downPayment) 
                - (afterMonthly * (afterMonths - 1)) 
                - (preMonthly * preMonths));

  return {
    preMonthly,
    afterMonthly,
    final,
    annualIncrease: increaseRate
  };
};