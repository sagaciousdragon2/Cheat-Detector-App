import React, { useState } from 'react';
import { Button, Menu, MenuItem, ListItemIcon, ListItemText } from '@mui/material';
import ColorLensIcon from '@mui/icons-material/ColorLens';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useTheme } from '../../contexts/ThemeContext';

const ThemeSwitcher: React.FC = () => {
    const { currentTheme, setTheme } = useTheme();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleThemeChange = (theme: 'default' | 'dark' | 'anime') => {
        setTheme(theme);
        handleClose();
    };

    return (
        <>
            <Button
                startIcon={<ColorLensIcon />}
                onClick={handleClick}
                variant="outlined"
                sx={{
                    borderRadius: "2rem",
                    marginLeft: "1rem",
                    borderColor: currentTheme === 'dark' ? '#90caf9' : "#6B8E23",
                    color: currentTheme === 'dark' ? '#90caf9' : "#6B8E23",
                    '&:hover': {
                        // Adapt hover for dark mode?
                        borderColor: currentTheme === 'dark' ? '#42a5f5' : "#5a7a1e",
                        background: 'rgba(107, 142, 35, 0.1)',
                    }
                }}
            >
                Theme
            </Button>
            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
            >
                <MenuItem onClick={() => handleThemeChange('default')} selected={currentTheme === 'default'}>
                    <ListItemIcon>
                        <Brightness7Icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Default</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => handleThemeChange('dark')} selected={currentTheme === 'dark'}>
                    <ListItemIcon>
                        <Brightness4Icon fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Dark</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => handleThemeChange('anime')} selected={currentTheme === 'anime'}>
                    <ListItemIcon>
                        <AutoAwesomeIcon fontSize="small" sx={{ color: '#ff69b4' }} />
                    </ListItemIcon>
                    <ListItemText>Anime</ListItemText>
                </MenuItem>
            </Menu>
        </>
    );
};

export default ThemeSwitcher;
