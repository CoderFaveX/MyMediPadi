import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#007AFF', // Blue from UI design
    secondary: '#4A9D8E', // Teal accent
    background: '#F5F5F5',
    surface: '#FFFFFF',
    error: '#FF3B30',
    text: '#000000',
    onSurface: '#666666',
    outline: '#E0E0E0',
    disabled: '#C7C7CC',
    success: '#34C759',
  },
  fonts: {
    ...DefaultTheme.fonts,
    default: {
      fontFamily: 'Inter',
    },
  },
  roundness: 12,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
};
