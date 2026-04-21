"use client"

import { useState, useEffect, useCallback, useMemo } from "react"
import { parseMoney } from "@/finance/formatters"
import { calculateStandardPlan } from "@/finance/plans/individualBased"
import { calculateDrawBasedPlan } from "@/finance/plans/drawBased"
import { calculateIndependentBased } from '@/finance/plans/independentBased'
import { calculateCampaignPlan } from "@/finance/calculate/calculateCampaignPlan"
import { generatePaymentScheduleList } from "@/finance/scheduleGenerator"
import { calculateDrawCampaignPlan } from "@/finance/calculate/calculateDrawPlan"
import { calculateIndependentPlan } from "@/finance/calculate/calculateIndependentPlan"
import { se } from "date-fns/locale"
import { set } from "date-fns"

export function useCampaignCalculator() {

  const [selectedOption, setSelectedOption] = useState(null)
  const [investmentAmount, setInvestmentAmount] = useState(0)
  const [installmentAmount, setInstallmentAmount] = useState(0)
  const [downPaymentAmount, setDownPaymentAmount] = useState(0)
  const [selectedDate, setSelectedDate] = useState({ month: null, year: null });
  const [selectedGroup, setSelectedGroup] = useState("")

  const [campaignPlan, setCampaignPlan] = useState(null)
  const [downPaymentOption, setDownPaymentOption] = useState('withoutDP')
  const [initialDownPaymentOption, setInitialDownPaymentOption] = useState('withoutDP')
  const [showCalculation, setShowCalculation] = useState(false)

  const [recalculatedPlanResult, setRecalculatedPlanResult] = useState(null)
  const [selectedCampaign, setSelectedCampaign] = useState(null)
  const [selectedDrawCampaign, setSelectedDrawCampaign] = useState(null)
  const [installmentType, setInstallmentType] = useState('sabit')

  const [activeTab, setActiveTab] = useState("before")
  const [isMonthPanelOpen, setIsMonthPanelOpen] = useState(false)
  const [isCampaignPanelOpen, setIsCampaignPanelOpen] = useState(false)
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false)
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false)
  const [shareMessage, setShareMessage] = useState("")
  const [customPhoneNumber, setCustomPhoneNumber] = useState("")
  const [increaseRate, setIncreaseRate] = useState(null)

  const [focusedField, setFocusedField] = useState(null);
  const [sloganComplete, setSloganComplete] = useState(false)

  const [selectedCompany, setSelectedCompany] = useState(null)

  useEffect(() => {
    if (recalculatedPlanResult) {
      setRecalculatedPlanResult(null);
    }
  }, [investmentAmount, selectedGroup, selectedDate, installmentAmount, downPaymentAmount]);

  const handleSelectDownPayment = (option) => {
    setDownPaymentOption(option);
  }

  const handleSelectCampaignPlan = (option) => {
    if (option === 'draw') setCampaignPlan('draw');
    else if (option === 'individual') setCampaignPlan('individual');
    else setCampaignPlan('independent');
  };

  const activePlan = useMemo(() => {
    if (recalculatedPlanResult) return recalculatedPlanResult;
    if (!investmentAmount || (!selectedDate && !selectedGroup && !installmentAmount)) return null;

    const amount = parseMoney(investmentAmount);
    const installment = parseMoney(installmentAmount)
    const downPayment = parseMoney(downPaymentAmount) || 0

    if (campaignPlan === 'draw') {
      return calculateDrawBasedPlan(amount, selectedGroup);
    } else if (campaignPlan === 'individual') {
      const currentMonthIndex = new Date().getMonth();
      const currentYear = new Date().getFullYear();

      const yearDiff = selectedDate.year - currentYear;
      const deliveryMonth = Number.parseInt(selectedDate.month - 1);
      const deliveryIndex = (yearDiff * 12) + deliveryMonth - currentMonthIndex;
      let preMonths = deliveryIndex + 1;

      return calculateStandardPlan(amount, preMonths);
    } else {
      return calculateIndependentBased(amount, installment, downPayment)
    }
  }, [recalculatedPlanResult, investmentAmount, selectedDate, selectedGroup, installmentAmount, downPaymentAmount, downPaymentOption]);

  const stats = useMemo(() => {
    const amount = parseMoney(investmentAmount);
    if (!amount) return { workingFee: 0, downPayment: 0, totalCost: 0 };

    let workingFee;
    let downPayment;

    if (recalculatedPlanResult) {
      downPayment = recalculatedPlanResult.calculatedDownPayment;
    } else {
      downPayment = Number(downPaymentAmount) || 0
    }

    if (campaignPlan === 'draw') workingFee = amount ? (amount * 0.085) : 0;
    else workingFee = amount ? (amount * 0.07) : 0;

    const totalCost = amount + workingFee;

    return { workingFee, downPayment, totalCost };
  }, [investmentAmount, downPaymentOption, recalculatedPlanResult, activePlan]);

  const schedules = useMemo(() => {
    if (!activePlan) return { before: [], after: [] };

    const params = {
      numericAmount: investmentAmount,
      numericInstallmentAmount: installmentAmount,
      numericDownPayment: downPaymentAmount,
      selectedDate,
      selectedGroup,
      downPaymentOption,
      recalculatedPlanResult,
      selectedCampaign,
      selectedDrawCampaign,
      workingFee: stats.workingFee,
      downPayment: stats.downPayment,
      campaignPlan
    };

    return {
      before: generatePaymentScheduleList({ ...params, isAfterDownPayment: false }),
      after: generatePaymentScheduleList({ ...params, isAfterDownPayment: true })
    };
  }, [activePlan, stats, investmentAmount, installmentAmount, downPaymentAmount, selectedDate, selectedGroup, downPaymentOption, recalculatedPlanResult, selectedCampaign]);

  useEffect(() => {
    if (campaignPlan !== 'independent' || !activePlan) return;

    if (focusedField !== 'downPayment') {
      const currentDP = parseMoney(downPaymentAmount);
      const calculatedDP = activePlan.calculatedDownPayment;

      if (calculatedDP !== undefined && calculatedDP !== currentDP) {
        setDownPaymentAmount(calculatedDP);
      }
    }

    if (focusedField !== 'installment') {
      const currentInstallment = parseMoney(installmentAmount);
      const calculatedInstallment = activePlan.preMonthly;

      if (calculatedInstallment !== undefined && calculatedInstallment !== currentInstallment) {
        setInstallmentAmount(calculatedInstallment);
      }
    }

  }, [activePlan, campaignPlan, focusedField]);

  const handleCalculate = (forcedPlanType) => {
    const currentPlan = forcedPlanType || campaignPlan;
    if ((investmentAmount && selectedOption && (selectedDate || selectedGroup)) || currentPlan === 'independent') {
      setShowCalculation(true);
    }
  };

  const backToCampaign = () => {
    setInvestmentAmount("");
    setInstallmentAmount("");
    setDownPaymentAmount("");
    setSelectedDate("");
    setShowCalculation(false);
    setDownPaymentOption(null);
    setRecalculatedPlanResult(null);
    setInitialDownPaymentOption(null);
    setCampaignPlan(null);
    setSelectedCampaign(null);
    setSelectedDrawCampaign(null);
    setInstallmentType('sabit');
    setIsMonthPanelOpen(false);
    setIsCampaignPanelOpen(false);
    setIsWhatsAppModalOpen(false);
    setIsDownloadModalOpen(false);
    setCustomPhoneNumber("");
    setIncreaseRate(null);
  };

  const handleRecalculatePlan = (desiredMaturity, campaignType, customRate) => {
    const amount = parseMoney(investmentAmount);
    const campaignToUse = campaignType || selectedCampaign;
    const rateToUse = customRate !== undefined ? customRate : increaseRate;

    if (campaignType) setSelectedCampaign(campaignType);

    const newPlan = calculateCampaignPlan({
      amount,
      selectedDate,
      desiredMaturity,
      campaignType: campaignToUse,
      increaseRate: rateToUse
    });

    setRecalculatedPlanResult(newPlan);

    if (newPlan && newPlan.annualIncrease !== undefined) {
      if (newPlan.annualIncrease !== rateToUse) {
        setIncreaseRate(newPlan.annualIncrease);
      }
    }

    const calcDP = newPlan.calculatedDownPayment;
    if (calcDP >= amount * 0.2) setDownPaymentOption('highDP');
    else if (calcDP === 0) setDownPaymentOption('withoutDP');
    else setDownPaymentOption('lowDP');

    setActiveTab("before");
  };

  const handleRecalculateDrawPlan = (campaignType) => {
    const amount = parseMoney(investmentAmount);

    const campaignToUse = campaignType || selectedDrawCampaign;

    if (campaignType) {
      setSelectedDrawCampaign(campaignType);
    }

    const newPlan = calculateDrawCampaignPlan({
      amount,
      selectedGroup,
      campaignType: campaignToUse,
    });

    setRecalculatedPlanResult(newPlan);

    setActiveTab("before");
  };

  const handleRecalculateIndependentPlan = (campaignType, customRate) => {
    const amount = parseMoney(investmentAmount);
    const installment = parseMoney(installmentAmount);
    const downPayment = parseMoney(downPaymentAmount);

    const campaignToUse = campaignType || selectedCampaign;
    const rateToUse = customRate !== undefined ? customRate : increaseRate;

    if (campaignType) setSelectedCampaign(campaignType);

    const newPlan = calculateIndependentPlan({
      amount,
      installment,
      downPayment,
      campaignType: campaignToUse,
      increaseRate: rateToUse
    });
    setRecalculatedPlanResult(newPlan);

    if (newPlan && newPlan.annualIncrease !== undefined) {
      if (newPlan.annualIncrease !== rateToUse) {
        setIncreaseRate(newPlan.annualIncrease);
      }
    }

    setActiveTab("before");
  };

  useEffect(() => {
    if (!activePlan || !stats) {
      setShareMessage("");
      return;
    }

    const totalTerm = activePlan.totalTerm || (activePlan.term || 0);
    const monthlyPayment = activePlan.preMonthly || installmentAmount;
    const final = activePlan.final || 0;
    const isIndividualOrIndependent = campaignPlan === 'individual' || campaignPlan === 'independent';
    const isDraw = campaignPlan === 'draw';

    let isIncreasing = false;
    let isLowInstallment = false;
    let periodLength = 12;

    if (isIndividualOrIndependent) {
      if (selectedCampaign === 'annualIncrease') isIncreasing = true;
      else if (selectedCampaign === 'sixMonthIncrease') { isIncreasing = true; periodLength = 6; }
      else if (selectedCampaign === 'lowInstallment') isLowInstallment = true;
    } else if (isDraw) {
      if (selectedDrawCampaign?.includes('sixMonth')) { isIncreasing = true; periodLength = 6; }
      else if (selectedDrawCampaign?.includes('twenty') || selectedDrawCampaign?.includes('thirty')) isIncreasing = true;
    }

    let deliveryRow = "";
    let deliveryDiff = 0; // Teslimat farkını yukarı taşıdım, preMonths hesabında kullanacağız

    if (isDraw) {
      const minD = 6;
      const maxD = activePlan.preMonths;
      deliveryRow = `Teslim Tarihi: ${minD}-${maxD} ay arasında çekilişle teslim`;
    } else {
      const today = new Date();
      const targetMonth = selectedDate?.month;
      const targetYear = selectedDate?.year;
      if (targetMonth && targetYear) {
        deliveryDiff = (targetYear - today.getFullYear()) * 12 + (targetMonth - today.getMonth());
        const monthName = new Intl.DateTimeFormat('tr-TR', { month: 'long' }).format(new Date(targetYear, targetMonth - 1));
        deliveryRow = `Teslim Tarihi: ${monthName} ${targetYear}`;
      }
    }

    const parsedAmount = parseFloat(investmentAmount.toString().replace(/\./g, "").replace(",", "."));
    const orgFee = stats.workingFee || 0;
    const pesinatKrediKart = orgFee * 0.375;
    const taksitliKalan = orgFee * 0.625;
    const aylikTaksitKrediKart = taksitliKalan / 5;
    const pesinat = Math.ceil(stats.downPayment) || downPaymentAmount || 0;

    let installmentLines = [];
    const lastInstallmentMonth = totalTerm - 1;
    const increaseRate = activePlan.annualIncrease || 0;

    // Finali yazdırıp yazdırmayacağımızı tutan flag (Varsayılan olarak final 0'dan büyükse yazdır)
    let shouldPrintFinal = final > 0;

    // --- TAKSİT DÜZENİ ---
    if (isLowInstallment) {
      // preMonths objede yoksa, teslimat ayına (deliveryDiff) kadar olan süreyi baz alıyoruz
      const preMonths = activePlan.preMonths || deliveryDiff || 1;
      const preAmount = monthlyPayment;
      const postAmount = activePlan.afterMonthly || 0;
      const finalAmount = final;

      installmentLines.push(`Teslimat öncesi taksit: ${Math.floor(preAmount).toLocaleString('tr-TR')} ₺ x ${preMonths} Ay`);

      if (finalAmount === postAmount) {
        // Final tutarı ile teslimat sonrası aynıysa: Kalan tüm ayları (totalTerm - preMonths) birleştir
        const postMonths = totalTerm - preMonths;
        if (postMonths > 0) {
          installmentLines.push(`Teslimat sonrası taksit: ${Math.floor(postAmount).toLocaleString('tr-TR')} ₺ x ${postMonths} Ay`);
        }
        shouldPrintFinal = false; // Finali yukarıdaki satıra yedirdik, tekrar yazdırma
      } else {
        // Final tutarı farklıysa: (totalTerm - 1 - preMonths) kadar postAmount yazdır, finali sona bırak
        const postMonths = totalTerm - 1 - preMonths;
        if (postMonths > 0) {
          installmentLines.push(`Teslimat sonrası taksit: ${Math.floor(postAmount).toLocaleString('tr-TR')} ₺ x ${postMonths} Ay`);
        }
        shouldPrintFinal = true;
      }

    } else if (isIncreasing) {
      const finalAmount = Math.floor(final);
      let currentMonth = 1;
      let currentAmount = monthlyPayment;
      while (currentMonth <= lastInstallmentMonth) {
        let endMonth = Math.min(currentMonth + periodLength - 1, lastInstallmentMonth);
        
        // currentMonth teslimat ayından küçük veya eşitse preDelivery (floor), değilse postDelivery (ceil)
        let roundedAmount = currentMonth <= activePlan.preMonths
          ? Math.floor(currentAmount)
          : Math.ceil(currentAmount);

        if (endMonth === lastInstallmentMonth && roundedAmount === finalAmount) {
          endMonth += 1; // Bitiş ayını 1 uzat (final ayını içeri al)
          shouldPrintFinal = false; // Son satır basma görevini iptal et
        }

        // Ay başlangıcı ve bitişi aynıysa tekil, değilse aralık yazdır
        let monthLabel = currentMonth === endMonth
          ? `${currentMonth}. ay`
          : `${currentMonth}-${endMonth} ay`;

        installmentLines.push(`${monthLabel} taksit: ${roundedAmount.toLocaleString('tr-TR')} ₺`);

        currentMonth = endMonth + 1;
        currentAmount = currentAmount * (1 + increaseRate);
      }
    } else {
      const finalAmount = Math.floor(final);
      const roundedMonthly = Math.floor(monthlyPayment);
      
      if (roundedMonthly === finalAmount) {
        installmentLines.push(`Taksit: ${roundedMonthly.toLocaleString('tr-TR')} ₺ x ${lastInstallmentMonth + 1} Ay`);
        shouldPrintFinal = false;
      } else {
        installmentLines.push(`Taksit: ${roundedMonthly.toLocaleString('tr-TR')} ₺ x ${lastInstallmentMonth} Ay`);
      }
    }

    // Son taksit flag'i true ise ekle
    if (shouldPrintFinal) {
      installmentLines.push(`Son taksit: ${Math.floor(final).toLocaleString('tr-TR')} ₺`);
    }

    const content = [
      `Finans Tutarı: ${parsedAmount.toLocaleString('tr-TR')} ₺`,
      deliveryRow,
      "",
      `Org. Ücreti: ${orgFee.toLocaleString('tr-TR')} ₺ (${pesinatKrediKart.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ tek çekim, kalanı ${aylikTaksitKrediKart.toLocaleString('tr-TR', { maximumFractionDigits: 0 })} ₺ x 5 ay taksit - Kredi Kartına)`,
      "",
      `Peşinat: ${pesinat.toLocaleString('tr-TR')} ₺`,
      "",
      ...installmentLines,
      "",
      `Toplam Vade: ${totalTerm} Ay`
    ].join('\n').trim();

    setShareMessage(content);

  }, [activePlan, stats, investmentAmount, campaignPlan, selectedCampaign, selectedDrawCampaign, selectedDate, installmentAmount, downPaymentAmount]);

  return {
    state: {
      selectedOption,
      investmentAmount,
      installmentAmount,
      downPaymentAmount,
      selectedDate,
      selectedGroup,
      downPaymentOption,
      initialDownPaymentOption,
      campaignPlan,
      showCalculation,
      recalculatedPlanResult,
      selectedCampaign,
      selectedDrawCampaign,
      installmentType,
      activeTab,
      isMonthPanelOpen,
      isCampaignPanelOpen,
      isWhatsAppModalOpen,
      isDownloadModalOpen,
      shareMessage,
      customPhoneNumber,
      increaseRate,
      sloganComplete,
      selectedCompany
    },
    data: {
      activePlan,
      stats,
      schedules
    },
    actions: {
      setSelectedOption,
      setInvestmentAmount,
      setInstallmentAmount,
      setDownPaymentAmount,
      setSelectedDate,
      setSelectedGroup,
      setDownPaymentOption,
      handleSelectDownPayment,
      handleSelectCampaignPlan,
      setInitialDownPaymentOption,
      setRecalculatedPlanResult,
      setSelectedCampaign,
      setSelectedDrawCampaign,
      setInstallmentType,
      setActiveTab,
      setIsMonthPanelOpen,
      setIsCampaignPanelOpen,
      setIsWhatsAppModalOpen,
      setIsDownloadModalOpen,
      setShareMessage,
      setCustomPhoneNumber,
      setIncreaseRate,
      setSloganComplete,
      handleCalculate,
      backToCampaign,
      handleRecalculatePlan,
      handleRecalculateDrawPlan,
      handleRecalculateIndependentPlan,
      setFocusedField,
      setSelectedCompany,
      validateInstallment: () => {
        if (activePlan && activePlan.preMonthly) {
          setInstallmentAmount(activePlan.preMonthly);
        }
      },
      validateDownPayment: () => {
        if (activePlan && activePlan.calculatedDownPayment) {
          setDownPaymentAmount(activePlan.calculatedDownPayment);
        }
      }
    }
  };
}