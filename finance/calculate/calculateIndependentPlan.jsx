import { manualCalculateIncremantalInstallment } from '../independentCampaign/manualIncremantalInstallment';
import { manualCalculateLowInstallment } from '../independentCampaign/manualLowInstallment';
import { calculateIndependentBased } from '../plans/independentBased';

export const calculateIndependentPlan = ({
    amount,
    installment,
    downPayment,
    campaignType,
    increaseRate
}) => {
    if (campaignType === 'fixedInstallment' || !campaignType) {
        const fixedResult = calculateIndependentBased(amount, installment, downPayment);
        return {
            ...fixedResult,
            campaignType: 'fixedInstallment',
        };
    }

    let result = {};
    
  switch (campaignType) {
    case 'lowInstallment': 
      result = manualCalculateLowInstallment(amount, downPayment, installment, increaseRate);
      break;
      
    case 'annualIncrease':
      result = manualCalculateIncremantalInstallment(amount, downPayment, installment, increaseRate, 12);
      break;
      
    case 'sixMonthIncrease':
      result = manualCalculateIncremantalInstallment(amount, downPayment, installment, increaseRate, 6);
      break;
  } 

    return {
        ...result,
        campaignType,
        downPayment
    };
};