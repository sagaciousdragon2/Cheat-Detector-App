import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { createTheme, ThemeProvider as MUIThemeProvider, Theme } from '@mui/material';

type ThemeType = 'default' | 'dark' | 'anime';

interface ThemeContextType {
    currentTheme: ThemeType;
    setTheme: (theme: ThemeType) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

// Define theme configurations
const defaultTheme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#6B8E23' },
        background: { default: '#f8f9fa', paper: '#ffffff' },
        text: { primary: '#2c3e50', secondary: '#666666' },
    },
    typography: {
        fontFamily: `"Poppins", "Montserrat", sans-serif`,
    },
});

const darkTheme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#90caf9' }, // Light blue for contrast or keep green? Let's try a cooler tone
        background: { default: '#121212', paper: '#1e1e1e' },
        text: { primary: '#ffffff', secondary: '#b0b0b0' },
    },
    typography: {
        fontFamily: `"Poppins", "Montserrat", sans-serif`,
    },
});

const animeTheme = createTheme({
    palette: {
        mode: 'light',
        primary: { main: '#F85B1A' }, // Goku Orange
        secondary: { main: '#072083' }, // Vegeta/Goku Blue
        background: { default: '#fff5e6', paper: '#ffffff' },
        text: { primary: '#072083', secondary: '#F85B1A' },
    },
    typography: {
        fontFamily: `"Poppins", "Bangers", "Roboto Condensed", sans-serif`, // Action-packed fonts
        h1: { textTransform: 'uppercase', fontStyle: 'italic' },
        h2: { textTransform: 'uppercase', fontStyle: 'italic' },
        button: {
            textTransform: 'uppercase',
            fontWeight: 'bold',
            letterSpacing: '1px',
        }
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: '4px', // Sharper edges
                    boxShadow: '0 4px 0 #000000', // Comic/Manga style depth
                    border: '2px solid #000000',
                    '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 6px 0 #000000',
                    },
                    '&:active': {
                        transform: 'translateY(2px)',
                        boxShadow: '0 2px 0 #000000',
                    }
                }
            }
        },
        MuiPaper: {
            styleOverrides: {
                root: {
                    border: '2px solid #072083',
                    boxShadow: '8px 8px 0 rgba(7, 32, 131, 0.2)',
                }
            }
        }
    }
});

export const CustomThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentTheme, setCurrentTheme] = useState<ThemeType>('default');

    // Load saved theme on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('app-theme') as ThemeType;
        if (savedTheme) {
            setCurrentTheme(savedTheme);
        }
    }, []);

    // Update theme and persist
    const handleSetTheme = (theme: ThemeType) => {
        setCurrentTheme(theme);
        localStorage.setItem('app-theme', theme);
    };

    const activeTheme = React.useMemo(() => {
        switch (currentTheme) {
            case 'dark': return darkTheme;
            case 'anime': return animeTheme;
            default: return defaultTheme;
        }
    }, [currentTheme]);

    // Handle global styles (body background) that depend on the theme
    useEffect(() => {
        const body = document.body;
        switch (currentTheme) {
            case 'dark':
                body.style.background = '#121212';
                body.style.color = '#ffffff';
                // Reset other styles
                body.style.backgroundImage = 'none';
                break;
            case 'anime':
                // Dragon Ball Style Background
                body.style.background = 'url("/images/dragon_ball_bg.jpg") no-repeat center center fixed';
                body.style.backgroundSize = 'cover';
                body.style.color = '#072083';
                break;
            default:
                body.style.background = 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)';
                body.style.color = '#000000';
                // Reset
                body.style.backgroundImage = 'none';
                break;
        }
    }, [currentTheme]);

    return (
        <ThemeContext.Provider value={{ currentTheme, setTheme: handleSetTheme }}>
            <MUIThemeProvider theme={activeTheme}>
                {children}
            </MUIThemeProvider>
        </ThemeContext.Provider>
    );
};
