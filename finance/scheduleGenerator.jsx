import { MONTH_NAMES } from '@/constants';
import { resolveActivePlan } from './planResolver';
import { generatePostDeliverySchedule } from './increment/incrementPostDelivery';
import { generatePostDeliveryDrawSchedule } from './increment/incrementDrawPostDelivery'
import { generatePostDeliveryIndependentSchedule } from './increment/incrementIndependentPostDelivery';
import { calculateNextInstallmentBase } from './increment/incrementConrol';

export const generatePaymentScheduleList = ({
  isAfterDownPayment,
  numericAmount,
  numericInstallmentAmount,
  numericDownPayment,
  selectedDate,
  selectedGroup,
  campaignPlan,
  recalculatedPlanResult,
  selectedCampaign,
  selectedDrawCampaign,
  workingFee,
  downPayment
}) => {
  const plan = resolveActivePlan({
    numericAmount,
    numericInstallmentAmount,
    numericDownPayment,
    selectedDate,
    selectedGroup,
    campaignPlan,
    recalculatedPlanResult
  });

  if (!plan) return [];

  const amount = Number.parseFloat(numericAmount);
  const currentMonthIndex = new Date().getMonth();
  const scheduleList = [];

  if (!isAfterDownPayment) {
    let paymentNumber = 1;
    let currentInstallmentAmount = plan.preMonthly;

    for (let i = 0; i < plan.preMonths; i++) {
      currentInstallmentAmount = calculateNextInstallmentBase(
        currentInstallmentAmount,
        paymentNumber,
        plan.annualIncrease,
        selectedCampaign,
        selectedDrawCampaign
      );

      const totalMonths = currentMonthIndex + i;
      const monthIndex = totalMonths % 12;
      const yearOffset = Math.floor(totalMonths / 12);
      const currentYear = new Date().getFullYear() + yearOffset;
      const isDeliveryMonth = (i === plan.preMonths - 1);

      scheduleList.push({
        number: paymentNumber++,
        amount: Math.floor(currentInstallmentAmount).toLocaleString('tr-TR'),
        month: `${MONTH_NAMES[monthIndex]} ${currentYear}`,
        isDelivery: isDeliveryMonth
      });
    }
    return scheduleList
  }
  else {
    if (campaignPlan === 'individual')
      return generatePostDeliverySchedule({
        plan,
        amount,
        selectedCampaign,
        currentMonthIndex
      });
    else if (campaignPlan === 'draw')
      return generatePostDeliveryDrawSchedule({
        plan,
        amount,
        selectedDrawCampaign,
        currentMonthIndex
      });
    else
      return generatePostDeliveryIndependentSchedule({
        plan,
        amount,
        selectedCampaign,
        currentMonthIndex
      });
  }

  return [];
};