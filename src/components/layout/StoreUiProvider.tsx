"use client";

import React, { createContext, useContext, useState } from "react";

interface StoreUiContextValue {
  isCityModalOpen: boolean;
  setCityModalOpen: (open: boolean) => void;
  isCartDrawerOpen: boolean;
  setCartDrawerOpen: (open: boolean) => void;
  isMobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  isWhatsAppOpen: boolean;
  setWhatsAppOpen: (open: boolean) => void;
}

const StoreUiContext = createContext<StoreUiContextValue | null>(null);

export function StoreUiProvider({ children }: { children: React.ReactNode }) {
  const [isCityModalOpen, setCityModalOpen] = useState(false);
  const [isCartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isWhatsAppOpen, setWhatsAppOpen] = useState(false);

  return (
    <StoreUiContext.Provider
      value={{
        isCityModalOpen,
        setCityModalOpen,
        isCartDrawerOpen,
        setCartDrawerOpen,
        isMobileMenuOpen,
        setMobileMenuOpen,
        isWhatsAppOpen,
        setWhatsAppOpen,
      }}
    >
      {children}
    </StoreUiContext.Provider>
  );
}

export function useStoreUi(): StoreUiContextValue {
  const ctx = useContext(StoreUiContext);
  if (!ctx) {
    throw new Error("useStoreUi must be used inside StoreUiProvider");
  }
  return ctx;
}
