import { MONTH_NAMES } from '@/constants';
import { calculateNextInstallmentBase } from './incrementConrol';

export const generatePostDeliveryIndependentSchedule = ({
    plan,
    amount,
    selectedCampaign,
    currentMonthIndex
}) => {
    const scheduleList = [];
    
    let regularPostPayment = plan.afterMonthly;
    if((selectedCampaign === 'annualIncrease' && plan.preMonths == 12) || (selectedCampaign === 'sixMonthIncrease' && plan.preMonths == 6)) 
        regularPostPayment = plan.preMonthly

    let paymentNumber = plan.preMonths + 1;
    const postMonths = Math.floor(plan.totalTerm - plan.preMonths);
    let increasePeriod;
    if (selectedCampaign === 'annualIncrease') increasePeriod = 12;
    else if (selectedCampaign === 'sixMonthIncrease') increasePeriod = 6;

    let targetPostDeliveryTotal = 0;
    let collectionInstallment = plan.preMonthly;

    let numberOfIncrease = Math.ceil(plan.preMonths / increasePeriod)


    if (selectedCampaign === 'annualIncrease' || selectedCampaign === 'sixMonthIncrease') {
        for (let i = 0; i < numberOfIncrease; i++) {
            if(i + 1 == numberOfIncrease)   targetPostDeliveryTotal += (collectionInstallment * (plan.preMonths - (increasePeriod * (i))))
            else targetPostDeliveryTotal += (collectionInstallment * increasePeriod)
            collectionInstallment += Math.floor(collectionInstallment * plan.annualIncrease)
        }
        targetPostDeliveryTotal = amount - targetPostDeliveryTotal - plan.calculatedDownPayment
    }
    else {
        targetPostDeliveryTotal = (amount - plan.calculatedDownPayment) - (plan.preMonthly * plan.preMonths);
    }
    
    let accumulatedTotal = 0;

    for (let i = 0; i < postMonths; i++) {
        const monthIndex = (currentMonthIndex + plan.preMonths + i) % 12;

        regularPostPayment = calculateNextInstallmentBase(
            regularPostPayment,
            paymentNumber,
            plan.annualIncrease,
            selectedCampaign
        );

        let paymentAmount = Math.ceil(regularPostPayment);

        if (i === postMonths - 1 && (selectedCampaign === 'annualIncrease' || selectedCampaign === 'sixMonthIncrease' )) {
            paymentAmount = Math.floor(targetPostDeliveryTotal - accumulatedTotal);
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