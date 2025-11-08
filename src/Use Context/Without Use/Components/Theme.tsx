import { createContext, useContext, useState, type ReactNode } from "react";
import Card from "./Card";

type Theme = "Light" | "Dark"

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(
    undefined
);

const ThemeProvider: React.FC<{ children: ReactNode}> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>("Light");

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === "Light" ? "Dark" : 'Light') )
    };
  return (
    <ThemeContext.Provider value={{ theme, toggleTheme}}>
        { children }
    </ThemeContext.Provider>
  )
}

const Theme = () => {
    return (
        <ThemeProvider>
            <Card />
        </ThemeProvider>
    )
}

export const useTheme = (): ThemeContextType => {
    const context = useContext(ThemeContext)
    if(!context) {
        throw new Error ("useTheme must be used within a Theme Provider");
    }

    return context;
};

export default Theme