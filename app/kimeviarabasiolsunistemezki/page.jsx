"use client"

import { useEffect, useMemo } from "react"
import { useCampaignCalculator } from "@/utils/useCalculator"
import HeroSection from "@/components/parts/HeroSection"
import PlanSelector from "@/components/parts/PlanSelector"
import CalculationForm from "@/components/parts/CalculationForm"
import PlanResults from "@/components/parts/PlanResults"
import ShareModal from "@/components/parts/ShareModal"
import ChanelModal from "@/components/parts/ChanelModal"
import DownloadModal from "@/components/parts/DownloadModal"

export default function IyiFinansCampaign() {
  const { state, data, actions } = useCampaignCalculator();

  // Marka bilgilerini brands.js'den buraya kalıcı olarak gömdük.
  const currentBrand = useMemo(() => ({
    id: "sinpasasor", 
    name: "Sinpaş", 
    theme: "theme-sinpas", 
    slogan: "Kim evi ya da arabası olsun istemez ki?",
    highlightWords: ["evi", "arabası", "istemez"],
    logo: "/sinpas-logo1.png",   
    logo2: "/sinpas-logo2.png",  
    logo3: "/sinpas-logo3.png",
    color: "#64013D"
  }), []);

  useEffect(() => {
    if (currentBrand) {
      actions.setSelectedCompany(currentBrand.id);
    }
  }, [currentBrand, actions]);

  const handleDateChange = (valueString) => {
    if (typeof valueString === 'string' && valueString.includes('-')) {
      const [year, month] = valueString.split('-').map(Number);
      actions.setSelectedDate({ month, year });
    } else {
      actions.setSelectedDate(valueString);
    }
  };

  return (
    <div className="bg-background flex flex-col items-center">

      {!state.selectedOption && (
        <HeroSection
          selectedOption={state.selectedOption}
          brand={currentBrand}
          onStatusChange={actions.setSloganComplete}
        />
      )}

      {!state.showCalculation && state.sloganComplete && (
        <PlanSelector
          selectedOption={state.selectedOption}
          campaignPlan={state.campaignPlan}
          onSelectOption={actions.setSelectedOption}
          onSelectDownPayment={actions.handleSelectDownPayment}
          onSelectCampaignPlan={actions.handleSelectCampaignPlan}
          onSelectStandardAndIndependentCampaign={actions.setSelectedCampaign}
          onSelectDrawCampaign={actions.setSelectedDrawCampaign}
          onResetOption={() => actions.setSelectedOption(null)}
          onCalculate={actions.handleCalculate}
          brand={currentBrand}
        />
      )}

      {state.selectedOption && state.campaignPlan && !state.showCalculation && state.campaignPlan !== 'independent' && (
        <CalculationForm
          selectedOption={state.selectedOption}
          campaignPlan={state.campaignPlan}
          investmentAmount={state.investmentAmount}
          installmentAmount={state.installmentAmount}
          selectedMonth={state.selectedDate}
          selectedGroup={state.selectedGroup}
          onInvestmentChange={actions.setInvestmentAmount}
          onInstallmentChange={actions.setInstallmentAmount}
          onMonthChange={handleDateChange}
          onGroupChange={actions.setSelectedGroup}
          onCalculate={actions.handleCalculate}
          onBack={actions.backToCampaign}
          brand={currentBrand}
        />
      )}

      {state.showCalculation && (
        <PlanResults
          state={state}
          data={data}
          actions={actions}
          brand={currentBrand}
        />
      )}

      <ShareModal
        isOpen={state.isWhatsAppModalOpen}
        onClose={() => actions.setIsWhatsAppModalOpen(false)}
        customPhoneNumber={state.customPhoneNumber}
        onPhoneChange={actions.setCustomPhoneNumber}
        message={state.shareMessage}
      />

      <DownloadModal
        isOpen={state.isDownloadModalOpen}
        onClose={() => actions.setIsDownloadModalOpen(false)}
        state={state}
        data={data}
      />

      <ChanelModal />
    </div>
  )
}