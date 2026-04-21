export const calculateNextInstallmentBase = (
  currentBasePayment, 
  paymentNumber,     
  increaseRate,       
  campaignType,
  drawCampaignType       
) => {
  let nextPayment = currentBasePayment;

  if (increaseRate > 0 && (paymentNumber - 1) > 0) {
    if (
      (campaignType === 'annualIncrease' && (paymentNumber - 1) % 12 === 0) ||
      (campaignType === 'sixMonthIncrease' && (paymentNumber - 1) % 6 === 0) ||
      (drawCampaignType === 'sixMonthTwentyIncrease' && (paymentNumber - 1) % 6 === 0 ) ||
      (drawCampaignType === 'sixMonthThirtyIncrease' && (paymentNumber - 1) % 6 === 0 ) ||
      (drawCampaignType === 'thirtyAnnualIncrease' && (paymentNumber - 1) % 12 === 0 ) ||
      (drawCampaignType === 'twentyAnnualIncrease' && (paymentNumber - 1) % 12 === 0 ))
    {
      nextPayment += nextPayment * increaseRate;
    }
  }

  return nextPayment;
};