"use client"

import Image from "next/image"
import { useEffect } from "react"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { NumericFormat } from 'react-number-format'
import { generateMonthOptions } from "@/finance/formatters"
import { CAMPAIGN_TYPES, DRAWCAMPAIGN_TYPES } from "@/constants"
import { CampaignButtons, CampaignRateAdjuster, DrawCampaignSelector } from "./CampaignSelector";

export default function PlanResults({ state, data, actions, brand}) {
  const {
    selectedOption, investmentAmount, installmentAmount, downPaymentAmount,
    selectedDate, downPaymentOption, campaignPlan,
    selectedCampaign, selectedDrawCampaign, activeTab,
    isMonthPanelOpen, isCampaignPanelOpen, selectedGroup, increaseRate
  } = state;

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

  const { activePlan, stats, schedules } = data;

  const monthOptions = generateMonthOptions();

  const minVal = 6;
  const maxVal = activePlan?.preMonths || 24;

  const renderScheduleList = (list) => {

    return list.map((item) => {
      const rowNum = Number(item.number);

      let shouldShadow = false;
      let shouldHighlight = false;
      let labelSuffix = "";

      if (campaignPlan === 'draw') {
        if (rowNum == minVal) {
          shouldShadow = true;
          shouldHighlight = true;
          labelSuffix = " (İlk Teslimat)";
        } else if (rowNum > minVal && rowNum < maxVal) {
          shouldHighlight = true;

        } else if (rowNum == maxVal) {
          shouldShadow = true;
          shouldHighlight = true;
          labelSuffix = " (Son Teslimat)"
        }
      } else {
        if (item.isDelivery) {
          shouldShadow = true;
          shouldHighlight = true;
          labelSuffix = " (Teslimat)";
        }
      }

      return (
        <div
          key={item.number}
          className={`grid grid-cols-3 gap-1 sm:gap-4 py-2 items-center 
      ${shouldShadow ? "rounded-lg font-bold bg-secondary text-primary shadow-lg shadow-accent" : ""}
      ${shouldHighlight && !shouldShadow ? "text-primary font-semibold" : ""} 
    `}
        >
          <div className="text-center font-medium text-sm sm:text-base text-muted-foreground">
            {item.number}
          </div>
          <div className="text-center text-sm sm:text-base whitespace-nowrap text-muted-foreground">
            {item.amount} ₺
          </div>
          <div className="text-center text-xs sm:text-base leading-tight text-muted-foreground">
            {item.month}{labelSuffix}
          </div>
        </div>
      );
    });
  };

  const renderRecalculationButtons = () => {
    const currentTotalTerm = schedules.before.length + schedules.after.length;
    const rawInvestmentAmount = Number(String(state.investmentAmount || 0).replace(/\./g, ""));
    const currentDownPaymentPercentage = rawInvestmentAmount > 0
      ? (stats.downPayment / rawInvestmentAmount) * 100
      : 0;

    return (
      <div className=" space-y-4">
        <div className="flex justify-center gap-4 pt-2 mb-2">
          {campaignPlan === 'individual' && currentDownPaymentPercentage < 50 && (
            <div className="flex flex-col items-center gap-1">
              <Button
                variant="outline"
                onClick={() => {
                  actions.handleRecalculatePlan(currentTotalTerm + 1, null, null);
                  actions.setIncreaseRate(null)
                }}
              >
                Taksiti Düşür
              </Button>
            </div>
          )}

          {(campaignPlan === 'individual' && currentDownPaymentPercentage > 0) && (
            <div className="flex flex-col items-center gap-1">
              <Button
                variant="outline"
                onClick={() => {
                  if (currentTotalTerm > 1) {
                    actions.handleRecalculatePlan(currentTotalTerm - 1, null, null);
                    actions.setIsMonthPanelOpen(false)
                    actions.setIsCampaignPanelOpen(false)
                    actions.setIncreaseRate(null)
                  }
                }}
              >
                Peşinatı Düşür
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div id="print-area" className="min-h-screen bg-background flex flex-col items-center justify-start p-2 sm:p-8 w-full max-w-5xl mx-auto">

      <div className="text-center mb-8 w-full">
        <Image 
          src={brand?.logo3 || "/enIyiKampanya-logo3.png"} 
          alt={brand?.name || "En İyi Kampanya"} 
          width={400} 
          height={200} 
          className="mx-auto mb-6" 
        />
      </div>

      <div className="text-center mb-6 w-full">
        <div className="flex items-center justify-center gap-4 text-2xl font-semibold mb-4">
          <span className="text-secondary">{selectedOption === "ev" ? "Konut" : "Araba"}</span>
          <div className="flex items-center gap-2">
            <NumericFormat
              value={investmentAmount || 0}
              onValueChange={(values) => {
                actions.setInvestmentAmount(values.value)
                actions.setRecalculatedPlanResult(null);
                actions.setDownPaymentOption('withoutDP');
                actions.setActiveTab("before");
                actions.setSelectedCampaign(CAMPAIGN_TYPES.SABIT);
                actions.setIncreaseRate(null)
              }}
              thousandSeparator="."
              decimalSeparator=","
              customInput={Input}
              className="w-48 text-2xl font-semibold text-center text-secondary bg-transparent border-b-2 border-primary focus:outline-none focus:ring-0"
              onFocus={(e) => e.target.select()}
            />
            <span className="text-foreground">₺</span>
          </div>
        </div>

        {campaignPlan === 'independent' && (
          <div className="w-full max-w-md mx-auto">
            <div className="flex items-center rounded-xl border-2 border-gray-200 overflow-hidden focus-within:border-secondary focus-within:ring-1 focus-within:ring-secondary transition-all shadow-sm">
              <div className="flex-1 relative p-2 group bg-white">
                <label className="block text-[16px] font-bold text-secondary uppercase tracking-wide text-center mb-0.5">PEŞİNAT</label>
                <div className="flex justify-center items-center">
                  <NumericFormat
                    value={downPaymentAmount || 0}
                    onValueChange={(values) => {
                      actions.setDownPaymentAmount(values.value);
                      if (selectedCampaign !== CAMPAIGN_TYPES.SABIT) {
                        actions.setSelectedCampaign(CAMPAIGN_TYPES.SABIT);
                        actions.setIncreaseRate(null);
                      }
                    }}
                    thousandSeparator="."
                    decimalSeparator=","
                    customInput={Input}
                    onFocus={(e) => {
                      e.target.select();
                      actions.setFocusedField('downPayment');
                    }}
                    onBlur={() => {
                      actions.setFocusedField(null);
                      actions.validateDownPayment();
                    }}
                    className="text-center"
                  />
                </div>
              </div>

              <div className="w-[1px] h-10 bg-gray-200 self-center"></div>

              <div className="flex-1 relative p-2 group bg-white">
                <label className="block text-[16px] font-bold text-secondary uppercase tracking-wide text-center mb-0.5">TAKSİT</label>
                <div className="flex justify-center items-center">
                  <NumericFormat
                    value={installmentAmount || 0}
                    onValueChange={(values) => {
                      actions.setInstallmentAmount(values.value);
                      if (selectedCampaign !== CAMPAIGN_TYPES.SABIT) {
                        actions.setSelectedCampaign(CAMPAIGN_TYPES.SABIT);
                        actions.setIncreaseRate(null);
                      }
                    }}
                    thousandSeparator="."
                    decimalSeparator=","
                    customInput={Input}
                    onFocus={(e) => {
                      e.target.select();
                      actions.setFocusedField('installment');
                    }}
                    onBlur={() => {
                      actions.setFocusedField(null);
                      actions.validateInstallment();
                    }}
                    className="text-center"
                  />
                </div>
              </div>

            </div>
          </div>
        )}

        {campaignPlan === 'individual' && (
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2">
              <span className="text-primary font-semibold">Peşinat</span>
              <span className="text-primary font-semibold text-xl">
                {(stats.downPayment || 0).toLocaleString("tr-TR", { maximumFractionDigits: 0 })} ₺
              </span>
            </div>
          </div>
        )}

        <div className="text-center mt-6">
          <Button
            onClick={() => {
              actions.setActiveTab("before");
              actions.backToCampaign();
            }}
            variant="outline"
            className="px-6 py-2 text-base hover:bg-secondary hover:text-secondary-foreground bg-transparent"

          >
            🔄 Ödeme Planı Değiştir
          </Button>
        </div>
      </div>

      {campaignPlan === 'individual' && (
        <div className="w-full flex flex-col items-center mb-6">

          {/* {downPaymentOption === 'withoutDP' && (
            <div className="flex flex-wrap justify-center gap-2">
              <h3 className="w-full text-center text-lg font-bold mb-2">Teslimat Ayını Seç</h3>
              {monthOptions.map((month) => (
                <button
                  key={month.value}
                  onClick={() => {
                    actions.setSelectedCampaign(CAMPAIGN_TYPES.SABIT);
                    actions.setSelectedDate({ month: month.month, year: month.year });
                    actions.setRecalculatedPlanResult(null);
                    actions.setDownPaymentOption('withoutDP');
                    actions.setActiveTab("before");
                  }}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${`${selectedDate.year}-${selectedDate.month}` === month.value
                    ? 'bg-secondary text-white'
                    : 'bg-[#FFFFFF] text-gray-800 hover:bg-gray-300'
                    }`}
                >
                  {month.label}
                </button>
              ))}
            </div>
          )} */}

          <div className="flex justify-center gap-5 w-full">
            {(downPaymentOption === 'lowDP' || downPaymentOption === 'highDP' || downPaymentOption === 'withoutDP') && (

              <button
                type="button"
                onClick={() => {
                  actions.setIsMonthPanelOpen(!isMonthPanelOpen);
                  if (!isMonthPanelOpen) actions.setIsCampaignPanelOpen(false);
                }}
                className="text-center text-lg font-bold px-4 py-2 rounded-lg bg-white hover:bg-muted transition-colors"
              >
                Teslimat Ayını Seç {isMonthPanelOpen ? '▲' : '▼'}
              </button>
            )}

            {(downPaymentOption === 'lowDP' || downPaymentOption === 'highDP') && (
              <button
                type="button"
                onClick={() => {
                  actions.setIsCampaignPanelOpen(!isCampaignPanelOpen);
                  if (!isCampaignPanelOpen) actions.setIsMonthPanelOpen(false);
                }}
                className="text-center text-lg font-bold px-4 py-2 rounded-lg bg-white hover:bg-muted transition-colors"
              >
                Kampanya Seç {isCampaignPanelOpen ? '▲' : '▼'}
              </button>
            )}
          </div>

          {isMonthPanelOpen && (
            <div className="flex flex-wrap justify-center gap-2 w-full pt-4 animate-in slide-in-from-top-2">
              {monthOptions.map((month) => (
                <button
                  key={month.value}
                  onClick={() => {
                    actions.setSelectedCampaign(CAMPAIGN_TYPES.SABIT);
                    actions.setSelectedDate({ month: month.month, year: month.year });
                    actions.setRecalculatedPlanResult(null);
                    actions.setDownPaymentOption("withoutDP");
                    actions.setIsMonthPanelOpen(false);
                    actions.setActiveTab("before");
                    actions.setIncreaseRate(null)
                  }}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${`${selectedDate.year}-${selectedDate.month}` === month.value
                    ? 'bg-secondary text-white'
                    : 'bg-[#FFFFFF] text-gray-800 hover:bg-gray-300'
                    }`}
                >
                  {month.label}
                </button>
              ))}
            </div>
          )}

          {isCampaignPanelOpen && (
            <CampaignButtons
              selectedCampaign={selectedCampaign}
              onSelectCampaign={(campId) => {
                const currentMaturity = activePlan.totalTerm;
                actions.handleRecalculatePlan(currentMaturity, campId, null);
                actions.setIsCampaignPanelOpen(false);
                actions.setActiveTab("before");
                actions.setIncreaseRate(null);
              }}
            />
          )}
          <CampaignRateAdjuster
            selectedCampaign={selectedCampaign}
            activePlan={activePlan}
            increaseRate={increaseRate}
            downPaymentOption={downPaymentOption}
            onUpdateRate={(newRate) => actions.setIncreaseRate(newRate)}
            onRateCommit={(finalRate) => {
              actions.handleRecalculatePlan(activePlan.totalTerm, selectedCampaign, finalRate);
            }}
          />
        </div>
      )}

      {campaignPlan === 'draw' && (
        <DrawCampaignSelector
          selectedGroup={selectedGroup}
          selectedDrawCampaign={selectedDrawCampaign}

          onSelectGroup={(groupValue) => {
            actions.setSelectedGroup(groupValue);
            actions.setSelectedDrawCampaign('fixedInstallment');
            actions.setRecalculatedPlanResult(null);
            actions.setActiveTab("before");
          }}

          onSelectCampaign={(campaignValue) => {
            actions.handleRecalculateDrawPlan(campaignValue);
          }}
        />
      )}

      {campaignPlan === 'independent' && (
        <div className="w-full flex flex-col items-center mb-6">
          <CampaignButtons
            selectedCampaign={selectedCampaign}
            onSelectCampaign={(campId) => {
              actions.handleRecalculateIndependentPlan(campId, null);
              actions.setActiveTab("before");
              actions.setIncreaseRate(null);
            }}
          />
          <CampaignRateAdjuster
            selectedCampaign={selectedCampaign}
            activePlan={activePlan}
            increaseRate={increaseRate}
            onUpdateRate={(newRate) => actions.setIncreaseRate(newRate)}
            onRateCommit={(finalRate) => {
              actions.handleRecalculateIndependentPlan(selectedCampaign, finalRate);
            }}
          />
        </div>
      )}

      {renderRecalculationButtons()}

      <div className="w-full max-w-4xl">
        <Tabs value={activeTab} onValueChange={actions.setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger
              value="before"
              className="text-sm sm:text-base select-none touch-manipulation"
            >
              Teslimat Öncesi
            </TabsTrigger>
            <TabsTrigger
              value="after"
              className="text-sm sm:text-base select-none touch-manipulation"
            >
              Teslimat Sonrası
            </TabsTrigger>
          </TabsList>

          <TabsContent value="before">
            <div className="bg-card rounded-lg p-3">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 py-3 bg-card rounded-lg mb-2 border border-border/50 sm:border-none">
                <div className="text-center flex items-center justify-center font-medium text-muted-foreground sm:text-muted-foreground">
                  Organizasyon ücreti
                </div>
                <div className="flex items-center justify-center font-bold text-lg text-muted-foreground sm:text-muted-foreground">
                  {(stats.workingFee || 0).toLocaleString("tr-TR", { maximumFractionDigits: 0 })} ₺
                </div>
                <div className="text-center text-sm flex flex-col items-center justify-center text-muted-foreground leading-tight px-2">
                  <span>
                    <strong className="text-muted-foreground">
                      {((stats.workingFee || 0) * 0.375).toLocaleString("tr-TR", { maximumFractionDigits: 0 })} ₺
                    </strong>{" "}
                    tek çekim,
                  </span>
                  <span>
                    kalanı{" "}
                    <strong className="text-muted-foreground">
                      {(((stats.workingFee || 0) * 0.625) / 5).toLocaleString("tr-TR", { maximumFractionDigits: 0 })} ₺ x 5 ay
                    </strong>{" "}
                    taksit
                  </span>
                </div>
              </div>

              <div className="space-y-3 mt-4">
                {renderScheduleList(schedules.before)}
              </div>

              <div className="mt-6 pt-4 border-t border-border space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                    <div className="text-base text-muted-foreground mb-1">Toplam Ödenen</div>
                    <div className="text-xl font-bold text-accent">
                      {(() => {
                        const listTotal = schedules.before.reduce((sum, item) => {
                          const rawVal = item.amount;
                          const val = typeof rawVal === 'string'
                            ? parseFloat(rawVal.replace(/\./g, "").replace(",", "."))
                            : rawVal;
                          return sum + (val || 0);
                        }, 0);
                        const finalTotal = listTotal + (stats.workingFee || 0) + (stats.downPayment || 0);
                        return finalTotal.toLocaleString("tr-TR", { maximumFractionDigits: 0 });
                      })()} ₺
                    </div>
                  </div>

                  <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="text-base text-muted-foreground mb-1">Kalan</div>
                    <div className="text-xl font-bold text-accent">
                      {(() => {
                        const listTotal = schedules.before.reduce((sum, item) => {
                          const rawVal = item.amount;
                          const val = typeof rawVal === 'string'
                            ? parseFloat(rawVal.replace(/\./g, "").replace(",", "."))
                            : rawVal;
                          return sum + (val || 0);
                        }, 0);

                        const rawInv = state.investmentAmount;
                        const investment = typeof rawInv === 'string'
                          ? parseFloat(rawInv.replace(/\./g, ""))
                          : rawInv;

                        const remaining = (investment || 0) - listTotal - (stats.downPayment || 0);
                        return (remaining > 0 ? remaining : 0).toLocaleString("tr-TR", { maximumFractionDigits: 0 });
                      })()} ₺
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </TabsContent>

          <TabsContent value="after">
            <div className="bg-card rounded-lg p-3">
              <div className="space-y-3 mt-4">
                {renderScheduleList(schedules.after)}
              </div>

              <div className="mt-6 pt-4 border-t border-border space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                    <div className="text-base text-muted-foreground mb-1">Toplam Vade</div>
                    <div className="text-xl font-bold text-accent">
                      {schedules.before.length + schedules.after.length} ay
                    </div>
                  </div>
                  <div className="text-center p-4 bg-accent/10 rounded-lg border border-accent/20">
                    <div className="text-base text-muted-foreground mb-1">Toplam Maliyet</div>
                    <div className="text-xl font-bold text-accent">
                      {(stats.totalCost || 0).toLocaleString("tr-TR", { maximumFractionDigits: 0 })} ₺
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <div className="mt-8 pt-6 border-t border-red-100 flex flex-col items-center gap-4">
        <span className="text-[11px] text-gray-400 uppercase tracking-[0.25em] font-bold opacity-80">
          DESIGNED & DEVELOPED BY
        </span>

        <div className="flex items-center gap-8">
          <a
            href="https://www.linkedin.com/in/ysates/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group transition-transform hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-400 group-hover:text-[#0a66c2] transition-colors"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span className="text-base font-extrabold text-gray-600 group-hover:text-[#0a66c2] transition-colors">
              ysates
            </span>
          </a>

          <div className="h-6 w-[2px] bg-red-100 rounded-full" />
          <a
            href="https://www.linkedin.com/in/rabiaats/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group transition-transform hover:scale-105"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-gray-400 group-hover:text-[#0a66c2] transition-colors"
            >
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
            <span className="text-base font-extrabold text-gray-600 group-hover:text-[#0a66c2] transition-colors">
              rabiaats
            </span>
          </a>
        </div>
      </div>

      <div
        onClick={() => {
          actions.setShareMessage(state.shareMessage);
          actions.setIsWhatsAppModalOpen(true);
        }}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] hover:bg-[#20ba5a] text-white w-40 h-16 px-5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="white"
          className="group-hover:rotate-12 transition-transform shrink-0"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.017-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
        </svg>
        <div className="flex flex-col items-start justify-center">
          <span className="text-[10px] opacity-90 leading-none mb-1">Planını Paylaş</span>
          <span className="font-bold text-base leading-none">Bize Ulaşın</span>
        </div>
      </div>

      {/* PDF İndir Butonu
      <div
        onClick={() => actions.setIsDownloadModalOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-white border-2 border-[#0C3960]/10 text-[#0C3960] w-40 h-16 px-5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer group"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <div className="flex flex-col items-start justify-center">
          <span className="text-[10px] text-muted-foreground leading-none mb-1">Planını Kaydet</span>
          <span className="font-bold text-base leading-none">PDF İndir</span>
        </div>
      </div> */}
      <div className="h-15" />
    </div>
  )
}