import { Button } from "../ui/button"
import { Input } from "../ui/input"
import Image from 'next/image';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select"
import { NumericFormat } from 'react-number-format'
import { generateMonthOptions, generateDrawOptions } from "@/finance/formatters"
import { se } from "date-fns/locale";

export default function CalculationForm({
  selectedOption,
  campaignPlan,
  investmentAmount,
  installmentAmount,
  selectedMonth,
  selectedGroup,
  onInvestmentChange,
  onInstallmentChange,
  onMonthChange,
  onGroupChange,
  onCalculate,
  onBack,
  brand
}) {
  const monthOptions = generateMonthOptions();
  const groupOptions = generateDrawOptions();
  const currentStringValue = selectedMonth.month ? `${selectedMonth.year}-${selectedMonth.month}` : "";
  const currentGroupValue = selectedGroup || "";
  installmentAmount = installmentAmount || "";

  return (
    <div className="text-center space-y-6 pb-20 animate-in slide-in-from-bottom duration-500 pt-10">

      <div className="text-center mb-8 w-full">
        <Image 
          src={brand?.logo2 || "/enIyiKampanya-logo2.png"} 
          alt={brand?.name || "Kampanya"} 
          width={400} 
          height={200} 
          className="mx-auto mb-6" 
        />
      </div>

      <div className="text-3xl font-bold text-secondary capitalize mb-6 transform scale-110">
        {selectedOption === "ev" ? "🏠 Konut" : "🚗 Araba"}
        {" - "}
        <span className="capitalize">
          {{
            'draw': 'Çekilişli',
            'individual': 'Bireysel',
          }[campaignPlan] || 'Bireysel'}
        </span>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-4 max-w-md mx-auto ">
            <NumericFormat
              value={investmentAmount}
              onValueChange={(values) => onInvestmentChange(values.value)}
              thousandSeparator="."
              decimalSeparator=","
              customInput={Input}
              placeholder="Finansman tutarınızı girin"
              className="py-3 text-foreground placeholder:text-foreground"
              onFocus={(e) => e.target.select()}
            />
            <span className="text-lg font-medium">₺</span>
          </div>
        </div>

        {campaignPlan === 'individual' && (
          <div className="space-y-4">
            <div className="max-w-md mx-auto">
              <Select value={currentStringValue} onValueChange={onMonthChange}>
                <SelectTrigger className="text-lg py-3">
                  <SelectValue placeholder={<span className="text-foreground text-sm">Teslim ayını seçin</span>} />
                </SelectTrigger>
                <SelectContent>
                  {monthOptions.map((month) => (
                    <SelectItem key={month.value} value={month.value}>
                      {month.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        {campaignPlan === 'draw' && (
          <div className="space-y-4">
            <div className="max-w-md mx-auto">
              <Select value={currentGroupValue} onValueChange={onGroupChange}>
                <SelectTrigger className="text-sm py-3 h-auto min-h-[40px] text-left">
                  <SelectValue placeholder={<span className="text-foreground text-sm">Grubunuzu seçin</span>} />
                </SelectTrigger>
                <SelectContent>
                  {groupOptions.map((group) => (
                    <SelectItem key={group.value} value={group.value}>
                      {group.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        )}

        <span className="mr-2">
          <Button
            onClick={onCalculate}
            disabled={!investmentAmount || !(selectedMonth.month || selectedGroup || installmentAmount)}
            className="px-8 py-3 text-lg bg-primary hover:bg-secondary"
            type="button"
          >
            Hesapla
          </Button>
        </span>
        <span className="ml-2">
          <Button
            onClick={onBack}
            variant="outline"
            className="px-6 py-2 text-base hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            🔄 Geri Dön
          </Button>
        </span>
      </div>
    </div>
  )
}