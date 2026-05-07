import { Button } from "../ui/button"

export default function ShareModal({
  isOpen,
  onClose,
  message,
}) {
  if (!isOpen) return null;

  // 1. Seçenek: Numarasız, genel WhatsApp yönlendirmesi (Kişiyi kendi seçer)
  const handleGeneralShare = () => {
    const finalUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(finalUrl, '_blank');
    onClose();
  };

  // 2. Seçenek: Belirli bir numaraya direkt mesaj gönderme
  const handleSendDirect = (targetNumber) => {
    if (!targetNumber) return;
    let cleanNumber = targetNumber.replace(/\D/g, '');
    if (cleanNumber.startsWith('0')) cleanNumber = cleanNumber.substring(1);
    const finalNumber = `90${cleanNumber}`;
    const finalUrl = `https://wa.me/${finalNumber}?text=${encodeURIComponent(message)}`;
    window.open(finalUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative animate-in zoom-in-95 duration-200">
        <div className="bg-secondary p-4 flex justify-between items-center">
          <h3 className="text-white font-bold text-lg flex items-center gap-2">Paylaş</h3>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white hover:bg-white/10 rounded-full p-1 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>

        <div className="p-6 space-y-4">

          {/* 1. Seçenek: WhatsApp'ta İstediği Kişiyle Paylaş */}
          <button
            onClick={handleGeneralShare}
            className="w-full group flex items-center justify-between p-4 rounded-lg border border-primary hover:border-background hover:bg-primary/50 transition-all duration-300"
          >
            <div className="flex flex-col items-start">
              <span className="font-bold text-primary text-lg">Rehberinizle Paylaşın</span>
            </div>
            <div className="bg-secondary text-white p-2 rounded-full group-hover:scale-110 transition-transform shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 2 11 13" /><path d="M22 2 15 22 11 13 2 9 22 2z" /></svg>
            </div>
          </button>

          <button
            onClick={() => handleSendDirect("5444419191")}
            className="w-full group flex items-center justify-between p-4 rounded-lg border border-primary hover:border-background hover:bg-primary/50 transition-all duration-300"
          >
            <div className="flex flex-col items-start">
              <span className="font-bold text-primary text-lg">Uzmanımız ile İletişime Geçin</span>
            </div>
            <div className="bg-secondary text-white p-2 rounded-full group-hover:scale-110 transition-transform shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </div>
          </button>

        </div>
      </div>
    </div>
  )
}