import { MONTH_NAMES } from '@/constants';
import { calculateNextInstallmentBase } from './incrementConrol';

export const generatePostDeliverySchedule = ({
  plan,
  amount,
  selectedCampaign,
  currentMonthIndex
}) => {
  const scheduleList = [];
  const remainingAmount = (amount - plan.calculatedDownPayment);
  let regularPostPayment = plan.afterMonthly;
  let paymentNumber = plan.preMonths + 1;
  const postMonths = Math.floor(plan.totalTerm - plan.preMonths);

  if (plan.preMonths > 12 && selectedCampaign === 'sixMonthIncrease') {
    let numberOfIncreases = Math.floor(plan.preMonths / 6) - 1;
    if(plan.preMonths === 18) numberOfIncreases -= 1 ;
    for(let i = 0; i < numberOfIncreases; i++) {
      regularPostPayment += plan.afterMonthly * plan.annualIncrease;
    }
  }

  let targetPostDeliveryTotal;

  if(selectedCampaign === 'annualIncrease') {
    if (plan.preMonths > 12) {
      targetPostDeliveryTotal = remainingAmount - (Math.floor(plan.preMonthly) * 12) - (Math.floor(regularPostPayment) * (plan.preMonths - 12));
    }
    else targetPostDeliveryTotal = remainingAmount - ((Math.floor(plan.preMonthly) * plan.preMonths));
  }
  else if (selectedCampaign === 'sixMonthIncrease') {
    if(plan.preMonths > 6 && plan.preMonths <= 12){
      targetPostDeliveryTotal = remainingAmount - (Math.floor(plan.preMonthly) * 6) - (Math.floor(plan.afterMonthly) * (plan.preMonths - 6));
    }
    else if (plan.preMonths > 12){
      targetPostDeliveryTotal = remainingAmount
      - (Math.floor(plan.preMonthly) * 6)
      - (Math.floor(plan.afterMonthly) * 6)
      - (Math.floor(regularPostPayment) *(plan.preMonths - 12));
    }
    else targetPostDeliveryTotal = remainingAmount - (Math.floor(plan.preMonthly) * plan.preMonths);
  }
  let accumulatedTotal = 0;

  for (let i = 0; i < postMonths; i++) {
    const totalMonths = currentMonthIndex + plan.preMonths + i;
    const monthIndex = totalMonths % 12;
    const yearOffset = Math.floor(totalMonths / 12);
    const currentYear = new Date().getFullYear() + yearOffset;

    regularPostPayment = calculateNextInstallmentBase(
      regularPostPayment,
      paymentNumber,
      plan.annualIncrease,
      selectedCampaign
    );

    let paymentAmount = Math.ceil(regularPostPayment);

    if (i === postMonths - 1 && (selectedCampaign === 'annualIncrease' || selectedCampaign === 'sixMonthIncrease')) {
      paymentAmount = Math.floor(targetPostDeliveryTotal - accumulatedTotal);
      plan.final = paymentAmount;
    }
    else if (i === postMonths - 1) {
      paymentAmount = plan.final;
    }
    
    scheduleList.push({
      number: paymentNumber,
      amount: paymentAmount.toLocaleString('tr-TR'),
      month: `${MONTH_NAMES[monthIndex]} ${currentYear}`,
      isDelivery: false
    });
    accumulatedTotal += paymentAmount;
    paymentNumber++;
  }

  return scheduleList;
};