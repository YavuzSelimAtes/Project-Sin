import { CAMPAIGN_TYPES, DRAWCAMPAIGN_TYPES } from "@/constants";

export function CampaignButtons({ selectedCampaign, onSelectCampaign }) {
    return (
        <div className="flex flex-wrap justify-center gap-2 w-full pt-4 animate-in slide-in-from-top-2">
            {[
                { id: CAMPAIGN_TYPES.SABIT, label: 'Sabit Taksit' },
                { id: CAMPAIGN_TYPES.DUSUK, label: 'Teslimat Öncesi Düşük Taksit' },
                { id: CAMPAIGN_TYPES.YILLIK, label: 'Yıllık Artışlı' },
                { id: CAMPAIGN_TYPES.ALTI_AYLIK, label: '6 Aylık Artışlı' },
            ].map((camp) => (
                <button
                    key={camp.id}
                    onClick={() => onSelectCampaign(camp.id)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${selectedCampaign === camp.id
                        ? 'bg-secondary text-white'
                        : 'bg-[#FFFFFF] text-gray-800 hover:bg-gray-300'
                        }`}
                >
                    {camp.label}
                </button>
            ))}
        </div>
    );
}

export function CampaignRateAdjuster({
    selectedCampaign,
    activePlan,
    increaseRate,
    onUpdateRate,
    onRateCommit,
    downPaymentOption
}) {
    if (downPaymentOption === 'withoutDP') {
        return null;
    }
    
    if (selectedCampaign === CAMPAIGN_TYPES.DUSUK) {
        return (
            <div className="w-full mt-6 px-4 py-4 bg-secondary/5 rounded-xl border border-secondary/20 animate-in fade-in slide-in-from-top-2">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-sm font-medium text-foreground">Teslimat Sonrası Artış</span>
                    <span className="text-2xl font-bold text-secondary">
                        {((increaseRate !== null ? increaseRate : (activePlan?.annualIncrease || 0)) + 1).toLocaleString('tr-TR', { maximumFractionDigits: 2 })}x
                    </span>
                </div>

                <div className="relative w-full h-6 flex items-center">
                    <input
                        type="range"
                        min="1"
                        max="15"
                        step="0.25"
                        value={(increaseRate !== null ? increaseRate : (activePlan?.annualIncrease || 0)) + 1}
                        onChange={(e) => onUpdateRate(Number(e.target.value) - 1)}
                        onTouchEnd={(e) => onRateCommit(Number(e.target.value) - 1)}
                        onMouseUp={(e) => onRateCommit(Number(e.target.value) - 1)}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                    />
                </div>
                <div className="flex justify-between text-xs text-foreground mt-2 px-1">
                    <span>1x</span>
                    <span>2x</span>
                    <span>3x</span>
                    <span>4x</span>
                    <span>5x</span>
                    <span>6x</span>
                    <span>7x</span>
                    <span>8x</span>
                    <span>9x</span>
                    <span>10x</span>
                    <span>11x</span>
                    <span>12x</span>
                    <span>13x</span>
                    <span>14x</span>
                    <span>15x</span>
                </div>
            </div>
        );
    }

    if (selectedCampaign === CAMPAIGN_TYPES.YILLIK || selectedCampaign === CAMPAIGN_TYPES.ALTI_AYLIK) {
        return (
            <div className="w-full mt-6 px-4 py-4 bg-secondary/5 rounded-xl border border-secondary/20 animate-in fade-in slide-in-from-top-2">
                <div className="flex justify-between items-end mb-4">
                    <span className="text-sm font-medium text-foreground">Artış Oranı Belirle</span>
                    <span className="text-2xl font-bold text-secondary">
                        %{Math.round((increaseRate !== null ? increaseRate : (activePlan?.annualIncrease || 0.10)) * 100)}
                    </span>
                </div>

                <div className="relative w-full h-6 flex items-center">
                    <input
                        type="range"
                        min="10"
                        max="100"
                        step="5"
                        value={Math.round((increaseRate !== null ? increaseRate : (activePlan?.annualIncrease || 0.10)) * 100)}
                        onChange={(e) => onUpdateRate(Number(e.target.value) / 100)}
                        onTouchEnd={(e) => onRateCommit(Number(e.target.value) / 100)}
                        onMouseUp={(e) => onRateCommit(Number(e.target.value) / 100)}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-secondary focus:outline-none focus:ring-2 focus:ring-secondary/50"
                    />
                </div>
                <div className="flex justify-between text-xs text-foreground mt-2 px-1">
                    <span>%10</span>
                    <span>%20</span>
                    <span>%30</span>
                    <span>%40</span>
                    <span>%50</span>
                    <span>%60</span>
                    <span>%70</span>
                    <span>%80</span>
                    <span>%90</span>
                    <span>%100</span>
                </div>
            </div>
        );
    }

    return null;
}

export function DrawCampaignSelector({
    selectedGroup,
    selectedDrawCampaign,
    onSelectGroup,
    onSelectCampaign
}) {

    const renderGroupButtons = () => (
        <div className="flex flex-col items-center w-full mb-6 animate-in slide-in-from-top-2">
            <h3 className="w-full text-center text-lg font-bold mb-3">Grup Seçimi</h3>

            <div className="flex flex-wrap justify-center gap-2">
                {[
                    "30 Kişilik (6-12 ay arası teslim)",
                    "60 Kişilik (6-24 ay arası teslim)",
                    "120 Kişilik (6-48 ay arası teslim)"
                ].map((label, index) => {
                    const value = String(index);
                    return (
                        <button
                            key={value}
                            onClick={() => onSelectGroup(value)}
                            className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${selectedGroup === value
                                ? 'bg-secondary text-white shadow-md'
                                : 'bg-[#FFFFFF] text-gray-800 hover:bg-gray-300'
                                }`}
                        >
                            {label}
                        </button>
                    );
                })}
            </div>
        </div>
    );

    const renderDrawOptions = () => {
        let drawOptions = [];

        if (selectedGroup === "1") {
            drawOptions = [
                { label: 'Sabit Taksit', value: DRAWCAMPAIGN_TYPES.SABIT },
                { label: 'Yıllık %20 Artışlı', value: DRAWCAMPAIGN_TYPES.YILLIK20 },
                { label: '6 Aylık %20 Artışlı', value: DRAWCAMPAIGN_TYPES.ALTIAYLIK20 }
            ];
        } else if (selectedGroup === "2") {
            drawOptions = [
                { label: 'Sabit Taksit', value: DRAWCAMPAIGN_TYPES.SABIT },
                { label: 'Yıllık %20 Artışlı', value: DRAWCAMPAIGN_TYPES.YILLIK20 },
                { label: 'Yıllık %30 Artışlı', value: DRAWCAMPAIGN_TYPES.YILLIK30 },
                { label: '6 Aylık %30 Artışlı', value: DRAWCAMPAIGN_TYPES.ALTIAYLIK30 }
            ];
        }

        if (drawOptions.length === 0) return null;

        return (
            <div className="flex flex-col items-center w-full mt-4 animate-in slide-in-from-top-2">
                <div className="flex flex-wrap justify-center gap-2">
                    {drawOptions.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => onSelectCampaign(opt.value)}
                            className={`px-4 py-2 rounded-lg font-semibold transition-colors text-sm ${selectedDrawCampaign === opt.value
                                ? 'bg-secondary text-white shadow-md'
                                : 'bg-white text-gray-800 hover:bg-gray-100 border border-gray-200'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="w-full">
            {renderGroupButtons()}
            {renderDrawOptions()}
        </div>
    );
}