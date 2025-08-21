import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Theme {
  id: string;
  name: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
  gradients: {
    primary: string;
    secondary: string;
    background: string;
    card: string;
    button: string;
  };
  effects: {
    glass: string;
    blur: string;
    shadow: string;
    glow: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'ocean',
    name: 'Ocean Breeze',
    description: 'Cool blues and teals with ocean-inspired gradients',
    colors: {
      primary: '#0ea5e9',
      secondary: '#06b6d4',
      accent: '#8b5cf6',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #0ea5e9 0%, #06b6d4 100%)',
      secondary: 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
      background: 'linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 100%)',
      card: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
      button: 'linear-gradient(135deg, #0ea5e9 0%, #8b5cf6 100%)',
    },
    effects: {
      glass: 'backdrop-blur-xl bg-white/20 border border-white/30',
      blur: 'backdrop-blur-2xl',
      shadow: 'shadow-2xl shadow-blue-500/20',
      glow: 'shadow-lg shadow-blue-500/50',
    },
  },
  {
    id: 'sunset',
    name: 'Sunset Glow',
    description: 'Warm oranges and pinks with sunset-inspired gradients',
    colors: {
      primary: '#f97316',
      secondary: '#ec4899',
      accent: '#8b5cf6',
      background: '#fef7f0',
      surface: '#ffffff',
      text: '#1c1917',
      textSecondary: '#78716c',
      border: '#fed7aa',
      success: '#22c55e',
      warning: '#eab308',
      error: '#dc2626',
      info: '#3b82f6',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #f97316 0%, #ec4899 100%)',
      secondary: 'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
      background: 'linear-gradient(135deg, #fef7f0 0%, #fed7aa 100%)',
      card: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(254,215,170,0.3) 100%)',
      button: 'linear-gradient(135deg, #f97316 0%, #ec4899 100%)',
    },
    effects: {
      glass: 'backdrop-blur-xl bg-orange-50/30 border border-orange-200/50',
      blur: 'backdrop-blur-2xl',
      shadow: 'shadow-2xl shadow-orange-500/20',
      glow: 'shadow-lg shadow-orange-500/50',
    },
  },
  {
    id: 'forest',
    name: 'Forest Green',
    description: 'Natural greens with earthy tones and organic feel',
    colors: {
      primary: '#059669',
      secondary: '#10b981',
      accent: '#6366f1',
      background: '#f0fdf4',
      surface: '#ffffff',
      text: '#14532d',
      textSecondary: '#6b7280',
      border: '#bbf7d0',
      success: '#22c55e',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      secondary: 'linear-gradient(135deg, #10b981 0%, #6366f1 100%)',
      background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
      card: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(187,247,208,0.3) 100%)',
      button: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
    },
    effects: {
      glass: 'backdrop-blur-xl bg-green-50/30 border border-green-200/50',
      blur: 'backdrop-blur-2xl',
      shadow: 'shadow-2xl shadow-green-500/20',
      glow: 'shadow-lg shadow-green-500/50',
    },
  },
  {
    id: 'midnight',
    name: 'Midnight Purple',
    description: 'Deep purples and blues with cosmic gradients',
    colors: {
      primary: '#8b5cf6',
      secondary: '#a855f7',
      accent: '#06b6d4',
      background: '#0f0f23',
      surface: '#1a1a2e',
      text: '#e2e8f0',
      textSecondary: '#94a3b8',
      border: '#374151',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
      secondary: 'linear-gradient(135deg, #a855f7 0%, #06b6d4 100%)',
      background: 'linear-gradient(135deg, #0f0f23 0%, #1a1a2e 100%)',
      card: 'linear-gradient(135deg, rgba(139,92,246,0.1) 0%, rgba(26,26,46,0.8) 100%)',
      button: 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
    },
    effects: {
      glass: 'backdrop-blur-xl bg-purple-900/20 border border-purple-500/30',
      blur: 'backdrop-blur-2xl',
      shadow: 'shadow-2xl shadow-purple-500/30',
      glow: 'shadow-lg shadow-purple-500/60',
    },
  },
  {
    id: 'rose',
    name: 'Rose Gold',
    description: 'Elegant rose gold with warm pink accents',
    colors: {
      primary: '#e11d48',
      secondary: '#f43f5e',
      accent: '#8b5cf6',
      background: '#fdf2f8',
      surface: '#ffffff',
      text: '#881337',
      textSecondary: '#9f1239',
      border: '#fce7f3',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#dc2626',
      info: '#3b82f6',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
      secondary: 'linear-gradient(135deg, #f43f5e 0%, #8b5cf6 100%)',
      background: 'linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%)',
      card: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(252,231,243,0.4) 100%)',
      button: 'linear-gradient(135deg, #e11d48 0%, #f43f5e 100%)',
    },
    effects: {
      glass: 'backdrop-blur-xl bg-rose-50/30 border border-rose-200/50',
      blur: 'backdrop-blur-2xl',
      shadow: 'shadow-2xl shadow-rose-500/20',
      glow: 'shadow-lg shadow-rose-500/50',
    },
  },
  {
    id: 'cyber',
    name: 'Cyber Neon',
    description: 'Futuristic neon colors with cyberpunk aesthetics',
    colors: {
      primary: '#00f5ff',
      secondary: '#ff0080',
      accent: '#39ff14',
      background: '#0a0a0a',
      surface: '#1a1a1a',
      text: '#ffffff',
      textSecondary: '#a0a0a0',
      border: '#333333',
      success: '#39ff14',
      warning: '#ffff00',
      error: '#ff0040',
      info: '#00f5ff',
    },
    gradients: {
      primary: 'linear-gradient(135deg, #00f5ff 0%, #ff0080 100%)',
      secondary: 'linear-gradient(135deg, #ff0080 0%, #39ff14 100%)',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
      card: 'linear-gradient(135deg, rgba(0,245,255,0.1) 0%, rgba(26,26,26,0.9) 100%)',
      button: 'linear-gradient(135deg, #00f5ff 0%, #ff0080 100%)',
    },
    effects: {
      glass: 'backdrop-blur-xl bg-cyan-500/10 border border-cyan-400/30',
      blur: 'backdrop-blur-2xl',
      shadow: 'shadow-2xl shadow-cyan-500/40',
      glow: 'shadow-lg shadow-cyan-400/70',
    },
  },
];

interface ThemeContextType {
  currentTheme: Theme;
  isDarkMode: boolean;
  setTheme: (themeId: string) => void;
  toggleDarkMode: () => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentThemeId, setCurrentThemeId] = useState('ocean');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const currentTheme = themes.find(theme => theme.id === currentThemeId) || themes[0];

  useEffect(() => {
    const storedTheme = localStorage.getItem('selectedTheme');
    const storedDarkMode = localStorage.getItem('darkMode');
    
    if (storedTheme) {
      setCurrentThemeId(storedTheme);
    }
    if (storedDarkMode) {
      setIsDarkMode(JSON.parse(storedDarkMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('selectedTheme', currentThemeId);
    
    // Apply CSS custom properties for the current theme
    const root = document.documentElement;
    const theme = currentTheme;
    
    // Apply theme colors as CSS custom properties
    root.style.setProperty('--color-primary', theme.colors.primary);
    root.style.setProperty('--color-secondary', theme.colors.secondary);
    root.style.setProperty('--color-accent', theme.colors.accent);
    root.style.setProperty('--color-background', theme.colors.background);
    root.style.setProperty('--color-surface', theme.colors.surface);
    root.style.setProperty('--color-text', theme.colors.text);
    root.style.setProperty('--color-text-secondary', theme.colors.textSecondary);
    root.style.setProperty('--color-border', theme.colors.border);
    
    // Apply gradients
    root.style.setProperty('--gradient-primary', theme.gradients.primary);
    root.style.setProperty('--gradient-secondary', theme.gradients.secondary);
    root.style.setProperty('--gradient-background', theme.gradients.background);
    root.style.setProperty('--gradient-card', theme.gradients.card);
    root.style.setProperty('--gradient-button', theme.gradients.button);
  }, [currentThemeId, currentTheme]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const setTheme = (themeId: string) => {
    setCurrentThemeId(themeId);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <ThemeContext.Provider value={{
      currentTheme,
      isDarkMode,
      setTheme,
      toggleDarkMode,
      themes
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}