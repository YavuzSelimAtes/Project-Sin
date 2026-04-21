import { findDeliveryMonth, findTotalTerm } from "../equation";

export const calculateAnnualIncrease = (amount, term, preMonths, increasePeriod, increaseRate) => {

  let preMonthly = Math.ceil(amount/term);

  preMonths = findDeliveryMonth(amount, 0, preMonthly, increasePeriod, increaseRate);
  const [final, totalTerm] = findTotalTerm(amount, 0, preMonthly, increasePeriod, increaseRate);

  let afterMonthly = preMonthly + (preMonthly * increaseRate);
  return {
    preMonthly,
    preMonths,
    afterMonthly,
    final,
    annualIncrease: increaseRate,
    totalTerm
  };
};