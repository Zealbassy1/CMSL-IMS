import React, { createContext, useContext, useState, useEffect } from 'react';

interface CurrencyContextType {
  exchangeRate: number;
  setExchangeRate: (rate: number) => void;
  formatCurrency: (amount: number, showBoth?: boolean) => string;
  convertToUSD: (nairaAmount: number) => number;
  convertToNaira: (usdAmount: number) => number;
}

const CurrencyContext = createContext<CurrencyContextType | null>(null);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [exchangeRate, setExchangeRateState] = useState(1650); // Default NGN to USD rate

  useEffect(() => {
    const stored = localStorage.getItem('exchangeRate');
    if (stored) {
      setExchangeRateState(parseFloat(stored));
    }
  }, []);

  const setExchangeRate = (rate: number) => {
    setExchangeRateState(rate);
    localStorage.setItem('exchangeRate', rate.toString());
  };

  const formatCurrency = (amount: number, showBoth = true) => {
    const nairaFormatted = new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);

    if (!showBoth) return nairaFormatted;

    const usdAmount = amount / exchangeRate;
    const usdFormatted = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(usdAmount);

    return `${nairaFormatted} (${usdFormatted})`;
  };

  const convertToUSD = (nairaAmount: number) => nairaAmount / exchangeRate;
  const convertToNaira = (usdAmount: number) => usdAmount * exchangeRate;

  return (
    <CurrencyContext.Provider value={{
      exchangeRate,
      setExchangeRate,
      formatCurrency,
      convertToUSD,
      convertToNaira
    }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}