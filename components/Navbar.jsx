"use client"
import { useContext } from "react";
import { ThemeContext, getThemeClasses } from "@/app/ThemeContext";

function Navbar() {
    const { theme, toggleTheme } = useContext(ThemeContext);
    const classes = getThemeClasses(theme);
    const isLight = theme === 'light';

    return (
        <nav className={`p-4 ${classes.navBg} ${classes.navText} shadow-md`}>
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                <h1 className="text-xl font-bold">Theme Manager App</h1>
                <button
                    onClick={toggleTheme}
                    className={`px-4 py-2 rounded-full font-semibold flex items-center space-x-2 transition-transform transform hover:scale-105 ${isLight ? 'bg-yellow-400 text-gray-800' : 'bg-yellow-300 text-gray-900'}`}
                >
                    {isLight ? (
                        <>
                        <span>Switch to Dark</span>
                        </>
                    ) : (
                        <>
                        <span>Switch to Light</span>
                        </>
                    )}
                </button>
            </div>
        </nav>
    );
};

export default Navbar