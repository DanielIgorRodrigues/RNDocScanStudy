import React from "react";

export type Theme = { 
    bg: string;
    text: string;
    primary: string;
    muted: string;
}

export const themeLight: Theme ={
    bg: '#fff', 
    text: '#111',
    primary: '#0b7',
    muted: '#888'
};

export const themeDark: Theme = {
    bg: '#111',
    text: '#fff',
    primary: '#0b7',
    muted: '#888'
};

export const ThemeContext = React.createContext<Theme>(themeLight);