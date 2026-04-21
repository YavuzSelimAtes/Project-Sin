import { calculateStandardPlan } from './plans/individualBased'; 
import { calculateDrawBasedPlan } from './plans/drawBased';
import { calculateIndependentBased } from './plans/independentBased';

export const resolveActivePlan = ({
  numericAmount,
  numericInstallmentAmount,
  numericDownPayment,
  selectedDate,
  selectedGroup,
  campaignPlan,
  recalculatedPlanResult
}) => {
  if (!numericAmount) return null;

  const amount = Number.parseFloat(numericAmount);
  const installmentAmount = Number.parseFloat(numericInstallmentAmount);
  const downPayment = Number.parseFloat(numericDownPayment);

  if (recalculatedPlanResult) {
    return recalculatedPlanResult;
  }

  if (campaignPlan === 'individual') {
    const currentYear = new Date().getFullYear();
    const currentMonthIndex = new Date().getMonth();
    
    let preMonths = 0;
    if (selectedDate && selectedDate.month && selectedDate.year) {
      const yearDiff = selectedDate.year - currentYear;
      const deliveryMonth = Number.parseInt(selectedDate.month - 1);
      const deliveryIndex = (yearDiff * 12) + deliveryMonth - currentMonthIndex;
      preMonths = deliveryIndex + 1; 
    }

    const rules = calculateStandardPlan(amount, preMonths);
    
    return {
      preMonths: preMonths,
      preMonthly: rules.preMonthly,
      afterMonthly: rules.afterMonthly,
      calculatedDownPayment: rules.calculatedDownPayment,
      final: rules.final,
      totalTerm: rules.totalTerm,
      annualIncrease: 0 
    };
  } 
  else if(campaignPlan === 'draw') {
    const rules = calculateDrawBasedPlan(amount, selectedGroup); 
    return {
      preMonths: rules.preMonths,
      preMonthly: rules.preMonthly,
      afterMonthly: rules.afterMonthly,
      calculatedDownPayment: 0,
      final: rules.final,
      totalTerm: rules.totalTerm,
      annualIncrease: 0
    };
  }
  else {
    const rules = calculateIndependentBased(amount, installmentAmount, downPayment);
    return {
      preMonths: rules.preMonths,
      preMonthly: rules.preMonthly,
      afterMonthly: rules.afterMonthly,
      calculatedDownPayment: rules.calculatedDownPayment,
      final: rules.final,
      totalTerm: rules.totalTerm,
      annualIncrease: 0
    };
  }
};