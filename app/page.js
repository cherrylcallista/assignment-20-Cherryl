import { App as AppContent } from "@/components/exportComponents"
import { ThemeProvider } from "./ThemeContext"

function App() {
    return (
        <ThemeProvider>
            <AppContent />
        </ThemeProvider>
    )
}

export default App;
