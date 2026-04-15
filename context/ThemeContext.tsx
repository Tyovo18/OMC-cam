import React, { createContext, useContext, useState } from 'react';

interface Theme {
  background: string;
  text: string;
  primary: string;
  card: string;
  border: string;
}

interface ThemeContextType {
  theme: 'light' | 'dark';
  colors: Theme;
  toggleTheme: () => void;
}

const lightTheme: Theme = {
  background: '#ffffff',
  text: '#000000',
  primary: '#007AFF',
  card: '#f5f5f5',
  border: '#e0e0e0',
};

const darkTheme: Theme = {
  background: '#000000',
  text: '#ffffff',
  primary: '#0A84FF',
  card: '#1c1c1e',
  border: '#38383a',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const colors = theme === 'light' ? lightTheme : darkTheme;

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

// Ajout de l'export par défaut
export default ThemeProvider;