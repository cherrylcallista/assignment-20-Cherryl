"use client"
import { createContext, useState, useMemo } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
});

const getThemeClasses = (theme) => ({
    text: theme === 'light' ? 'text-gray-800' : 'text-gray-100',
    bg: theme === 'light' ? 'bg-gray-50' : 'bg-gray-900',
    navBg: theme === 'light' ? 'bg-blue-600' : 'bg-gray-800',
    navText: 'text-white',
    cardBg: theme === 'light' ? 'bg-white shadow-lg' : 'bg-gray-800 border border-gray-700 shadow-xl',
    primaryButton: theme === 'light' ? 'bg-blue-500 hover:bg-blue-600 text-white' : 'bg-indigo-500 hover:bg-indigo-600 text-white',
});

function ThemeProvider({ children }) {
    const [ theme, setTheme ] = useState('light');

    const toggleTheme = () => {
        setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
    };

    const contextValue = useMemo(() => ({ theme, toggleTheme }), [theme]);

    const bodyClasses = theme === 'light' ? 'bg-gray-50' : 'bg-gray-900';

    return (
        <ThemeContext.Provider value={contextValue}>
            <div className={`min-h-screen transition-colors duration-300 ${bodyClasses}`}>
                {children}
            </div>
        </ThemeContext.Provider>
    );
};

export { ThemeProvider, getThemeClasses, ThemeContext }