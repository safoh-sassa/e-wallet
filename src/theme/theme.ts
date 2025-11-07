// Light theme
export const lightTheme = {
  colors: {
    background: '#e7d6eeff',
    cardBackground: '#ffffffff',
    cardBorder: '#4AC1BB',
    inputBackground: '#FFFFFF',
    inputText: '#000000',
    inputBorder: '#000000',
    inputPlaceholder: '#666666',
    buttonBackground: '#4AC1BB',
    buttonText: '#FFFFFF',
    headerBackground: '#738EBC',
    headerText: '#ffffffff',
    text: '#000000',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
  },
};

export type Theme = typeof lightTheme;
