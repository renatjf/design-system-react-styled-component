export const theme = {
  colors: {
    primary: '#6200EE',
    primaryDark: '#3700B3',
    secondary: '#03DAC6',
    background: '#FFFFFF',
    surface: '#F5F5F5',
    error: '#B00020',
    text: {
      primary: '#1C1B1F',
      secondary: '#49454F',
      disabled: '#C8C5CD',
    },
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '32px',
  },
  borderRadius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
    full: '9999px',
  },
  typography: {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    h1: { fontSize: '2rem', fontWeight: 700, lineHeight: 1.2 },
    h2: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.3 },
    body: { fontSize: '1rem', fontWeight: 400, lineHeight: 1.5 },
    caption: { fontSize: '0.875rem', fontWeight: 400, lineHeight: 1.4 },
  },
} as const;

export type Theme = typeof theme;
