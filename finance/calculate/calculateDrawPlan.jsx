import { calculateAnnualIncrease } from '../drawCampaign/annualIncrease';
import {calculateDrawBasedPlan} from '../plans/drawBased';

export const calculateDrawCampaignPlan = ({
  amount,
  selectedGroup,
  campaignType,
}) => {

  if (campaignType === 'fixedInstallment' || !campaignType) {
    const fixedResult = calculateDrawBasedPlan(amount, selectedGroup);
    return {
      ...fixedResult,
      campaignType: 'fixedInstallment',
      group: selectedGroup
    };
  }
  
  let term; let preMonths;
  switch (selectedGroup) {
    case "1": term = 60; preMonths=24; break; 
    case "2": term = 120; preMonths=48; break;
  }

  let result = {};

  switch (campaignType) {
    case 'twentyAnnualIncrease':
      if (selectedGroup == 1) result = calculateAnnualIncrease(amount, term, preMonths, 12, 0.2)
      else result = calculateAnnualIncrease(amount, term, preMonths, 12, 0.2)
      break;

    case 'thirtyAnnualIncrease':
      result = calculateAnnualIncrease(amount, term, preMonths, 12, 0.3)
      break;

    case 'sixMonthTwentyIncrease':
      result = calculateAnnualIncrease(amount, term, preMonths, 6, 0.2)
      break;

    case 'sixMonthThirtyIncrease': 
      result = calculateAnnualIncrease(amount, term, preMonths, 6, 0.3)
      break;
  }

  return {
    ...result,
    campaignType,
    group: selectedGroup,
    calculatedDownPayment: 0,
  };
};