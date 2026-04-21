// components/topbar.jsx (Ultra Premium & Gradient Versiyon)
import Link from "next/link";
import Image from "next/image";

export function Topbar() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-lg">

            {/* Logoyu devasa yaptığımız için Topbar yüksekliğini h-24'ten h-28'e çıkardık ki taşmasın */}
            <div className="flex h-28 items-center px-6 md:px-12 max-w-7xl mx-auto w-full">

                {/* gap-5'i gap-6 yaptık, logoyla yazı arası biraz daha nefes alsın */}
                <Link href="/" className="flex items-center gap-6 transition-transform hover:scale-[1.01]">

                    <div className="relative flex items-center justify-center">
                        {/* 1. DEĞİŞİKLİK: LOGO ARTIK DEVASA (100x100) */}
                        <Image
                            src="/enIyiKampanya-logoy.png"
                            alt="Ev Araba Sahibi Yapar"
                            width={250}
                            height={250}
                            className="object-contain"
                        />
                    </div>

                    {/* 2. DEĞİŞİKLİK: YAZIYA LOGONUN RENKLERİYLE GRADIENT VERİLDİ */}
                    {/* bg-gradient-to-r: Soldan sağa renk geçişi başlatır */}
                    {/* from-red-700 via-blue-600 to-emerald-600: Logondaki kırmızı, mavi ve yeşil tonları */}
                    {/* bg-clip-text text-transparent: Rengi arka plana değil, DİMDİREKT yazının içine hapseder */}
                    <div className="flex flex-col">
                        {/* Üst Slogan: leading-none ile alt boşluğu sıfırladık */}
                        {/* pb-2 ekleyerek kuyrukların (y harfi) altını kurtardık */}
                        <span className="font-extrabold text-2xl md:text-4xl tracking-tight bg-gradient-to-r from-red-700 via-blue-600 to-emerald-600 bg-clip-text text-transparent leading-none pb-2">
                            Ev Araba Sahibi Yapar
                        </span>

                        {/* Alt Yazı: -mt-2 (Negatif Margin) ile yukarı çektik */}
                        {/* pb-1 ile kendi kuyruklarını (g ve y) kurtardık */}
                        <span className="text-sm md:text-base font-medium bg-gradient-to-r from-red-700 via-blue-600 to-emerald-600 bg-clip-text text-transparent tracking-wide leading-none -mt-1 md:-mt-1.2 pb-1 block">
                            Hayallerinize giden yolu birlikte çiziyoruz
                        </span>
                    </div>
                </Link>

            </div>
        </header>
    );
}