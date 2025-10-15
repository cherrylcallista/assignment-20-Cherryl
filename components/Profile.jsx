"use client"
import { useContext } from "react";
import { ThemeContext, getThemeClasses } from "@/app/ThemeContext";

function Profile() {
    const { theme } = useContext(ThemeContext);
    const classes = getThemeClasses(theme);

    return (
        <div className={`p-6 h-full rounded-xl transition-colors duration-300 ${classes.cardBg} ${classes.cardText}`}>
            <h2 className={`text-2xl font-bold mb-4 ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>
                User Profile
            </h2>

            <div className="mb-4">
                <p className={`text-lg font-medium ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>Name: Cewil</p>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gray-400'}`}>
                    Front-end Developer
                </p>
            </div>

            <p className={`text-base leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                "Mastering the React Context API for global state management and theme switching. This application demonstrates how to share the theme state efficiently across deeply nested components without prop drilling."
            </p>
        </div>
    );
};

export default Profile