"use client";

import { useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // Bu şekilde import etmeliyiz

export default function DownloadModal({ isOpen, onClose, state, data }) {
    useEffect(() => {
        if (!isOpen || !data?.activePlan) return;

        const generatePDF = () => {
            const doc = new jsPDF();
            
            const { activePlan, stats, schedules } = data;
            const totalTerm = activePlan.totalTerm || activePlan.term || 0;
            const monthlyPayment = activePlan.preMonthly || state.installmentAmount;
            const parsedAmount = parseFloat(state.investmentAmount.toString().replace(/\./g, "").replace(",", "."));

            const pesinatOrg = (stats.workingFee || 0) * 0.375;
            const taksitOrg = ((stats.workingFee || 0) * 0.625) / 5;

            const today = new Date();
            const currentYear = today.getFullYear();
            const currentMonthNumber = today.getMonth();
            const targetMonth = state.selectedDate?.month;
            const targetYear = state.selectedDate?.year;
            let deliveryLabel = "";
            let deliveryDiff = 0;
            if (targetMonth && targetYear) {
                deliveryDiff = (targetYear - currentYear) * 12 + (targetMonth - currentMonthNumber);
                const MONTH_NAMES = [
                    "Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran",
                    "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"
                ];
                deliveryLabel = `${MONTH_NAMES[targetMonth - 1]} ${targetYear}`;
            }

            doc.setFontSize(18);
            doc.setTextColor(12, 57, 96);
            doc.text("IYIFINANS ODEME PLANI", 105, 20, { align: "center" });

            // 1. Tablo: Özet Bilgiler
            const summaryData = [
                ["Finans Tutari", `${parsedAmount.toLocaleString('tr-TR')} TL`],
                ["Teslimat Ayi", state.campaignPlan !== 'draw' ? `${deliveryLabel} (${deliveryDiff}. Ay)` : "Kura Ile Belirlenir"],
                ["Organizasyon Ucreti", `${(stats.workingFee || 0).toLocaleString('tr-TR')} TL`],
                ["Org. Pesinat (Tek Cekim)", `${pesinatOrg.toLocaleString('tr-TR')} TL`],
                ["Org. Taksit (5 Ay)", `${taksitOrg.toLocaleString('tr-TR')} TL`],
                ["Pesinat", `${(stats.downPayment || 0).toLocaleString('tr-TR')} TL`],
                ["Aylik Taksit", `${Math.floor(monthlyPayment).toLocaleString('tr-TR')} TL x ${totalTerm - 1} Ay`],
                ["Son Taksit", `${(activePlan.final || 0).toLocaleString('tr-TR')} TL`],
                ["Toplam Vade", `${totalTerm} Ay`],
            ];

            autoTable(doc, {
                startY: 30,
                head: [['Detay', 'Deger']],
                body: summaryData,
                styles: { font: "helvetica" },
                headStyles: { fillColor: [12, 57, 96] },
            });

            if (schedules?.before) {
                const scheduleBody = schedules.before.map(item => [
                    item.period,
                    `${item.amount.toLocaleString('tr-TR')} TL`,
                    item.monthName
                ]);
            }

            doc.save("iyifinans-odeme-plani.pdf");
            onClose();
        };

        generatePDF();
    }, [isOpen, data, state, onClose]);

    return null;
}