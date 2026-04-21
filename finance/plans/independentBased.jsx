export const calculateIndependentBased = (investmentAmount, installmentAmount, downPaymentAmount) => {
  const amount = Number(investmentAmount);
  let downPayment = Number(downPaymentAmount || 0)

  if(downPayment > amount* 0.6) downPayment = amount * 0.6;

  const remainingAmount= amount - downPayment
  let preMonthly = Number(installmentAmount);

  if(preMonthly * 10 > remainingAmount) preMonthly = Math.ceil(remainingAmount/10);
  else if ( preMonthly * 120 < remainingAmount) preMonthly = Math.ceil(remainingAmount/120);
  
  let totalTerm = Math.ceil(remainingAmount/preMonthly);
  let preMonths = Math.ceil(totalTerm * 0.4)
  
  const afterMonthly = preMonthly;
  let final = remainingAmount - (preMonthly * (totalTerm - 1));

  if(final < preMonthly * 0.9){
    totalTerm --;
    if (Math.ceil(totalTerm * 0.4) * preMonthly + downPayment > amount *0.4 ) preMonths = Math.ceil(totalTerm * 0.4)
    final = remainingAmount - (preMonthly * (totalTerm - 1));
  }
  let percentageOfDownPayment; let waningMonth;

  if(preMonths>6 && downPayment >0) 
  {
    percentageOfDownPayment = (downPayment)/amount;
    waningMonth = preMonths * percentageOfDownPayment;
    preMonths = Math.ceil(preMonths - waningMonth);
  }

  if(preMonths <6) preMonths =6;

  return { 
    preMonths,
    preMonthly, 
    afterMonthly, 
    final, 
    totalTerm, 
    calculatedDownPayment: downPayment,
    type: 'independent'
  };
};