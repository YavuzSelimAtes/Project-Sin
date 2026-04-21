import { Button } from "../ui/button"
import Image from "next/image"

export default function PlanSelector({
  selectedOption,
  campaignPlan,
  onSelectOption,
  onSelectDownPayment,
  onSelectCampaignPlan,
  onSelectStandardAndIndependentCampaign,
  onSelectDrawCampaign,
  onResetOption,
  onCalculate,
  brand
}) {

  if (!selectedOption) {
    return (
      <div className="text-center space-y-6">
        <h2 className="text-2xl font-semibold text-foreground mb-6">Finansman Türü?</h2>
        <div className="flex gap-6 justify-center">
          <Button
            onClick={() => onSelectOption("ev")}
            variant="outline"
            size="lg"
            className="px-8 py-4 text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg shadow-primary/50"
          >
            🏠 Konut
          </Button>
          <Button
            onClick={() => onSelectOption("araba")}
            variant="outline"
            size="lg"
            className="px-8 py-4 text-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-lg shadow-primary/50"
          >
            🚗 Araba
          </Button>
        </div>
      </div>
    )
  }

  if (selectedOption && !campaignPlan) {
    return (
      <div className="text-center space-y-6 pt-10 pb-20 animate-in slide-in-from-bottom duration-500">
        <Image
          src={brand?.logo2 || "/enIyiKampanya-logo3.png"}
          alt={brand?.name || "En İyi Kampanya"}
          width={400}
          height={200}
          className="mx-auto mb-6"
        />
        <h2 className="text-2xl font-semibold text-foreground mb-6">Ödeme Planını Seç?</h2>
        <div className="w-full max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div
              onClick={() => {
                onSelectCampaignPlan("individual");
                onSelectDownPayment("withoutDP");
                onSelectStandardAndIndependentCampaign('fixedInstallment');
              }}
              className="group flex flex-col items-center justify-center p-5 bg-white rounded-xl border  shadow-lg shadow-primary/50 cursor-pointer"            >
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                Bireysel Plan
              </h3>
              <p className="text-xs text-center text-gray-500 font-medium leading-relaxed">
                Teslimat ayına göre en düşük peşinat ve en uygun taksiti bul!
              </p>
            </div>
            <div
              onClick={() => {
                onSelectCampaignPlan("draw")
                onSelectDrawCampaign('fixedInstallment')
              }}
              className="group flex flex-col items-center justify-center p-5 bg-white rounded-xl border  shadow-lg shadow-primary/50 cursor-pointer"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                Çekilişli Plan
              </h3>
              <p className="text-xs text-center text-gray-500 font-medium leading-relaxed">
                Sıra tespitli sistemle teslimatını erkene çekme şansını yakala!
              </p>
            </div>
          </div>
          {/* <div
              onClick={() => { 
                onSelectCampaignPlan("independent");
                onSelectStandardAndIndependentCampaign('fixedInstallment');
                onCalculate("independent");
              }}
              className="group flex flex-col items-center justify-center p-5 bg-white rounded-xl border  shadow-lg shadow-primary/50 cursor-pointer"            >
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                Serbest Plan
              </h3>
              <p className="text-xs text-center text-gray-500 font-medium leading-relaxed">
                Belirlediğin ödeme planına göre en erken teslimat tarihini keşfet!
              </p>
            </div>

          </div> */}
        </div>
        <div className="pt-4">
          <Button
            onClick={onResetOption}
            variant="outline"
            className="px-6 py-2 text-base hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            🔄 Geri Dön
          </Button>
        </div>
      </div>
    )
  }

  return null;
}