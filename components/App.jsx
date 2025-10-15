"use client"
import { useContext } from "react";
import { ThemeContext, getThemeClasses } from "@/app/ThemeContext";
import { Navbar, Profile } from "@/components/exportComponents"

function App() {
  const { theme } = useContext(ThemeContext);
  const classes = getThemeClasses(theme);

  return (
    <>
        <Navbar />
        <main className="p-4 max-w-6xl mx-auto">
            <header className={`my-8 p-4 rounded-lg text-center transition-colors duration-300 ${classes.cardBg}`}>
                <h1 className={`text-3xl font-extrabold ${classes.text}`}>
                    Current Global Theme: <span className="capitalize font-mono italic">{theme}</span>
                </h1>
                <p className={`mt-2 ${theme === 'light' ? 'text-gray-500' : 'text-gray-400'}`}>
                    The theme state is managed by a single Context Provider.
                </p>
            </header>

            <div className="grid md:grid-cols-2 gap-8">
                <div>
                    <Profile />
                </div>

                <div className={`p-6 rounded-xl transition-colors duration-300 ${classes.cardBg} ${classes.cardText}`}>
                    <h2 className={`text-xl font-semibold mb-3 ${theme === 'light' ? 'text-gray-900' : 'text-white'}`}>
                        Context Demonstration
                    </h2>

                    <p className={`mb-4 ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                        Both the Navigation Bar and the User Profile Card are consuming the same `ThemeContext`.
                        When you click the "Switch Theme" button in the Navbar, the state updates in the Provider, and all
                        consuming components (Profile and the Header) immediately re-render with the new styles.
                    </p>

                    <ul className={`list-disc list-inside ${theme === 'light' ? 'text-gray-700' : 'text-gray-300'}`}>
                        <li>Theme state: Managed in `ThemeProvider`.</li>
                        <li>`toggleTheme`: Exposed via `ThemeContext`.</li>
                        <li>`Navbar` & `Profile`: Use `useContext` to read state and update.</li>
                    </ul>
                </div>
            </div>
        </main>
    </>
  );
};

export default App