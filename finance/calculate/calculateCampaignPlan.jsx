import { calculateFixedInstallment } from '../standardCampaign/fixedInstallment';
import { calculateLowInstallment } from '../standardCampaign/lowInstallment';
import { calculateIncremantalInstallment } from '../standardCampaign/incremantalInstallment';
import {manualCalculateIncremantalInstallment} from '../standardCampaign/manualIncremantalInstallment';
import {manualCalculateLowInstallment} from '../standardCampaign/manualLowInstallment';
import { ca } from 'date-fns/locale';

export const calculateCampaignPlan = ({
  amount,
  selectedDate,
  desiredMaturity,
  campaignType,
  increaseRate
}) => {
  const currentMonthIndex = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const yearDiff = selectedDate.year - currentYear;
  const deliveryIndex = (yearDiff * 12) + selectedDate.month - 1 - currentMonthIndex;
  let preMonths = deliveryIndex + 1; 
  
  const fourtyPercentOfTerm = desiredMaturity * 0.4;
  const diff = fourtyPercentOfTerm - preMonths;
  let percentageOfDownPayment = diff < 0 ? 0 : (100 * diff) / fourtyPercentOfTerm;
  
  let calculatedDownPayment = Math.ceil(amount * percentageOfDownPayment / 100);
  calculatedDownPayment = Math.ceil(calculatedDownPayment / 1000) * 1000;

  let activeCampaign = campaignType;
  if (calculatedDownPayment === 0) activeCampaign = 'fixedInstallment';

  let result = {};

  switch (activeCampaign) {
    case 'fixedInstallment':
      result = calculateFixedInstallment(amount, calculatedDownPayment, preMonths, desiredMaturity);
      break;
      
    case 'lowInstallment':
      if (increaseRate) result = manualCalculateLowInstallment(amount, calculatedDownPayment, desiredMaturity, preMonths, increaseRate);
      else  result = calculateLowInstallment(amount, calculatedDownPayment, desiredMaturity, preMonths);
      break;
      
    case 'annualIncrease':
      if(increaseRate)  result = manualCalculateIncremantalInstallment(amount, calculatedDownPayment, desiredMaturity, preMonths, increaseRate, 12);
      else result = calculateIncremantalInstallment(amount, calculatedDownPayment, desiredMaturity, preMonths, 12);
      break;
      
    case 'sixMonthIncrease':
      if(increaseRate)  result = manualCalculateIncremantalInstallment(amount, calculatedDownPayment, desiredMaturity, preMonths, increaseRate, 6);
      else result = calculateIncremantalInstallment(amount, calculatedDownPayment, desiredMaturity, preMonths, 6);
      break;
      
    default:
      result = calculateFixedInstallment(amount, calculatedDownPayment, desiredMaturity);
  }

  return {
    ...result,
    totalTerm: desiredMaturity,
    calculatedDownPayment,
    preMonths
  };
};