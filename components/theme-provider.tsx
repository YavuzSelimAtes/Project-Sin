"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { brands } from "@/utils/brands" // Marka sözlüğümüzü buraya da import ediyoruz

export function ThemeProvider({ 
  children, 
  ...props 
}: React.ComponentProps<typeof NextThemesProvider>) {
  
  // Sözlükteki tüm tema isimlerini ('theme-sinpas', 'theme-iyifinans') bir diziye topluyoruz
  const brandThemes = Object.values(brands).map(brand => brand.theme);

  return (
    <NextThemesProvider 
      attribute="class" 
      defaultTheme="light" 
      // themes prop'u ile paketimizin ufkunu genişletiyoruz
      themes={['light', 'dark', ...brandThemes]} 
      enableSystem={false} 
      disableTransitionOnChange
      {...props}
    >
      {children}
    </NextThemesProvider>
  )
}