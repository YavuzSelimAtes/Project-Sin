"use client"
import { useEffect } from "react"
import Image from "next/image"

export default function HeroSection({ selectedOption, brand, onStatusChange }) {
  // 1. Verileri sözlükten çekiyoruz. Marka yoksa patlamasın diye varsayılan değer veriyoruz.
  const fullSlogan = brand?.slogan || "Kim evi ya da arabası olsun istemez ki?";
  const highlightWords = brand?.highlightWords || ["evi", "arabası", "istemez"];

  // 2. Slogan anında tamamlanmış sayılacağı için sadece ana bileşene durumu bildiriyoruz
  useEffect(() => {
    if (onStatusChange) onStatusChange(true);
  }, [fullSlogan, onStatusChange]);

  // 3. Kelimeleri parçalama ve renklendirme işlemi (Kesme/biçme işlemleri kaldırıldı)
  const words = fullSlogan.split(' ');

  const typedWords = words.map((word, index, arr) => {
    const cleanWord = word.replace(/[.,!?]/g, '').toLowerCase();
    const isHighlighted = highlightWords.includes(cleanWord);

    return (
      <span
        key={index}
        className={`${isHighlighted ? 'text-primary' : 'text-secondary'} inline-block whitespace-nowrap`}
      >
        {word}
        {index < arr.length - 1 && '\u00A0'}
      </span>
    );
  });

  const defaultLogo = "/enIyiKampanya-logo.png";
  const defaultLogo2 = "/enIyiKampanya-logo2.png";
  const logoSrc = selectedOption ? (brand?.logo2 || defaultLogo2) : (brand?.logo || defaultLogo);

  return (
    <div className="text-center mb-8 pt-24">
      <Image
        src={logoSrc}
        alt={brand?.name || "Kampanya"}
        width={400}
        height={200}
        className="mx-auto mb-6"
      />

      {!selectedOption && (
        <div className="h-auto flex items-center justify-center w-full px-4 overflow-hidden">
          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold text-center leading-relaxed md:leading-tight break-words max-w-5xl">
            {typedWords.map((wordElement, index) => (
              <span key={index} className="inline-block">
                {wordElement}
                {index < words.length - 1 && '\u00A0'}
              </span>
            ))}
            {/* Yanıp sönen imleç (|) kaldırıldı çünkü animasyon bitti */}
          </h1>
        </div>
      )}
    </div>
  )
}