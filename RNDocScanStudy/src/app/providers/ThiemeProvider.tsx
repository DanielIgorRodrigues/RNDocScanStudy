import { ThemeContext } from "@react-navigation/native";
import { themeDark, themeLight } from "@shared/styles/theme";
import { PropsWithChildren } from "react";
import { Appearance, useColorScheme } from "react-native";

export function ThemeProvider({ children }: PropsWithChildren) {
    const scheme = useColorScheme() ?? Appearance.getColorScheme() ?? 'light';
    const theme = scheme === 'dark' ? themeDark : themeLight
    return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
}