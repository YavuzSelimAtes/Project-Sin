export const calculateDrawBasedPlan = (investmentAmount, groupType) => {
  const amount = Number(investmentAmount);
  const groupNumber = Number.parseInt(groupType);
  
  let totalTerm;
  let preMonths;

  switch (groupNumber) {
    case 0: 
      preMonths = 12;
      totalTerm = 30;
      break;
    case 1: 
      preMonths = 24;
      totalTerm = 60;
      break;
    case 2:
      preMonths = 48;
      totalTerm = 120;
      break;
  }

  const preMonthly = Math.ceil(amount/ totalTerm);
  const afterMonthly = preMonthly;
  const final = (amount) - (preMonthly * (totalTerm - 1));

  return { 
    preMonths, 
    preMonthly, 
    afterMonthly, 
    final, 
    totalTerm, 
    calculatedDownPayment: 0,
    type: 'draw'
  };
};