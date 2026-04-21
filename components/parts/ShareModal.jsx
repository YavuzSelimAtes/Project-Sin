"use client";

import { useEffect } from "react";

export default function ShareModal({ 
  isOpen, 
  onClose, 
  message 
}) {
  useEffect(() => {
    if (isOpen) {
      const targetNumber = "5444419191";
      let cleanNumber = targetNumber.replace(/\D/g, '');
      
      if (cleanNumber.startsWith('0')) {
        cleanNumber = cleanNumber.substring(1);
      }
      
      const finalNumber = `90${cleanNumber}`;
      const finalUrl = `https://wa.me/${finalNumber}?text=${encodeURIComponent(message)}`;
      
      window.open(finalUrl, '_blank');
      
      onClose();
    }
  }, [isOpen, message, onClose]);

  return null;
}