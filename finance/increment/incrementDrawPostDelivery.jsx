import { MONTH_NAMES } from '@/constants';
import { calculateNextInstallmentBase } from './incrementConrol';

export const generatePostDeliveryDrawSchedule = ({
  plan,
  amount,
  selectedDrawCampaign,
  currentMonthIndex
}) => {
  const scheduleList = [];
  let campaignIncrease;
  if(selectedDrawCampaign === 'twentyAnnualIncrease' || selectedDrawCampaign === 'thirtyAnnualIncrease') campaignIncrease = 'annualIncrease'
  else if(selectedDrawCampaign === 'sixMonthTwentyIncrease' || selectedDrawCampaign === 'sixMonthThirtyIncrease') campaignIncrease = 'sixMonthIncrease'
  else campaignIncrease = null
  let regularPostPayment = plan.afterMonthly;
  let paymentNumber = plan.preMonths + 1;
  const postMonths = Math.floor(plan.totalTerm - plan.preMonths);

  if (campaignIncrease === 'sixMonthIncrease') {
    for(let i = (plan.preMonths / 12); i>0; i--){
      regularPostPayment += Math.floor(regularPostPayment * plan.annualIncrease);
    }
  }else if(plan.preMonths >24 && campaignIncrease === 'annualIncrease' ){
    for(let i = (plan.preMonths / 24); i>0; i--){
      regularPostPayment += regularPostPayment * plan.annualIncrease;
    }
  }
  let targetPostDeliveryTotal = 0;
  let period = plan.preMonths;
  
  if (campaignIncrease === 'annualIncrease') {
    for(let i = Math.floor((plan.preMonths / 12)); i>=0; i--){
      targetPostDeliveryTotal +=  ((period -(12*i)) * Math.floor((plan.preMonthly)) * ((plan.annualIncrease + 1) ** i));
      period -= period -(12*i)
    }
  } 
  else if (campaignIncrease === 'sixMonthIncrease') {
    for(let i = Math.floor((plan.preMonths / 6)); i>=0; i--){
      targetPostDeliveryTotal +=  (period -(6*i)) * Math.floor((plan.preMonthly) * ((plan.annualIncrease + 1) ** i))
      period -= period -(6*i)
    }
  } 
  else {
    targetPostDeliveryTotal = (amount) - (Math.floor(plan.preMonthly) * plan.preMonths);
  }
  targetPostDeliveryTotal = amount - targetPostDeliveryTotal
  console.log(targetPostDeliveryTotal)

  let accumulatedTotal = 0;

  for (let i = 0; i < postMonths; i++) {
    const monthIndex = (currentMonthIndex + plan.preMonths + i) % 12;
    
    regularPostPayment = calculateNextInstallmentBase(
      regularPostPayment,
      paymentNumber,
      plan.annualIncrease,
      campaignIncrease
    );
    let paymentAmount = Math.ceil(regularPostPayment);

    if (i === postMonths - 1 && (campaignIncrease === 'annualIncrease' || campaignIncrease === 'sixMonthIncrease')) {
      paymentAmount = Math.floor(targetPostDeliveryTotal - accumulatedTotal);
      plan.final = paymentAmount;
    }
    else if (i === postMonths - 1) {
      paymentAmount = plan.final; 
    }

    scheduleList.push({
      number: paymentNumber,
      amount: paymentAmount.toLocaleString('tr-TR'),
      month: MONTH_NAMES[monthIndex],
      isDelivery: false
    });

    accumulatedTotal += paymentAmount;
    paymentNumber++;
  }

  return scheduleList;
};