import { findDeliveryMonth, findTotalTerm  } from "../equation";

export const manualCalculateIncremantalInstallment = (amount, downPayment, preMonthly, increaseRate, increasePeriod) => {
  if (!increaseRate) increaseRate = 0.1;
  
  let preMonths = findDeliveryMonth(amount, downPayment, preMonthly, increasePeriod, increaseRate);   if (preMonths < 6) preMonths = 6;  
  const [final, totalTerm] = findTotalTerm(amount, downPayment, preMonthly, increasePeriod, increaseRate);
  // const percentageOfDownPayment = downPayment / amount;
  // const diff = preMonths * percentageOfDownPayment;

  //if(preMonths >= 6) preMonths = Math.ceil(preMonths - diff); if (preMonths < 6) preMonths = 6; 

  if(preMonths * preMonthly > (amount * 0.4 - downPayment)){
    preMonths = Math.ceil((amount * 0.4 - downPayment) / preMonthly);
  }

  let numberOfIncrease = Math.floor((preMonths-1)/increasePeriod)
  let afterMonthly = preMonthly;
  
  for(let i=0; i<numberOfIncrease; i++){
    afterMonthly += (afterMonthly * increaseRate)
  }

  return {
    preMonthly,
    preMonths,
    afterMonthly,
    final,
    annualIncrease: increaseRate,
    totalTerm,
    calculatedDownPayment: downPayment
  };
};