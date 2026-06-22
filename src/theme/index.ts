// ============================================================
// Daxoris Software — MUI Theme
// Dark enterprise theme with exact brand palette:
//   Canvas:     #0B0F19 (Deep Slate Space)
//   Surface:    #111827 (Rich Industrial Charcoal)
//   Primary FG: #F9FAFB (Polar Off-White)
//   Secondary:  #9CA3AF (Muted Steel Gray)
//   Accent:     #10B981 (Vibrant Emerald Mint)
// ============================================================

import { createTheme, type Theme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    surface: Palette['primary'];
  }
  interface PaletteOptions {
    surface?: PaletteOptions['primary'];
  }
}

export const atherTheme: Theme = createTheme({
  // ----------------------------------------------------------
  // Palette
  // ----------------------------------------------------------
  palette: {
    mode: 'dark',
    background: {
      default: '#0B0F19',  // Canvas base
      paper: '#111827',    // Surface containers
    },
    primary: {
      main: '#10B981',        // Emerald Mint accent
      light: '#34D399',
      dark: '#059669',
      contrastText: '#0B0F19',
    },
    secondary: {
      main: '#9CA3AF',        // Muted Steel Gray
      light: '#D1D5DB',
      dark: '#6B7280',
      contrastText: '#F9FAFB',
    },
    text: {
      primary: '#F9FAFB',     // Polar Off-White
      secondary: '#9CA3AF',   // Muted Steel Gray
      disabled: '#4B5563',
    },
    divider: 'rgba(249,250,251,0.08)',
    error: {
      main: '#EF4444',
      light: '#FCA5A5',
      dark: '#DC2626',
    },
    success: {
      main: '#10B981',
      light: '#34D399',
      dark: '#059669',
    },
  },

  // ----------------------------------------------------------
  // Typography
  // Uses system Inter → falls back to Google Font loaded in layout.tsx
  // ----------------------------------------------------------
  typography: {
    fontFamily:
      '"Inter", "Inter var", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: {
      fontSize: 'clamp(2rem, 5vw, 3.75rem)',
      fontWeight: 800,
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
      color: '#F9FAFB',
    },
    h2: {
      fontSize: 'clamp(1.125rem, 2.5vw, 1.375rem)',
      fontWeight: 400,
      lineHeight: 1.6,
      letterSpacing: '-0.01em',
      color: '#9CA3AF',
    },
    h3: {
      fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
      fontWeight: 700,
      lineHeight: 1.3,
      color: '#F9FAFB',
    },
    h4: {
      fontSize: '1.125rem',
      fontWeight: 600,
      color: '#F9FAFB',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.7,
      color: '#D1D5DB',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: '#9CA3AF',
    },
    caption: {
      fontSize: '0.75rem',
      color: '#6B7280',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },

  // ----------------------------------------------------------
  // Shape
  // ----------------------------------------------------------
  shape: {
    borderRadius: 10,
  },

  // ----------------------------------------------------------
  // Component Overrides
  // ----------------------------------------------------------
  components: {
    // Button
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: '8px',
          padding: '12px 28px',
          fontSize: '0.9375rem',
          fontWeight: 600,
          transition: 'all 0.2s ease',
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
            color: '#0B0F19',
            '&:hover': {
              background: 'linear-gradient(135deg, #34D399 0%, #10B981 100%)',
              transform: 'translateY(-1px)',
              boxShadow: '0 8px 25px rgba(16,185,129,0.35)',
            },
            '&:active': {
              transform: 'translateY(0)',
            },
          },
        },
        {
          props: { variant: 'outlined', color: 'secondary' },
          style: {
            border: '1px solid rgba(156,163,175,0.3)',
            color: '#9CA3AF',
            '&:hover': {
              border: '1px solid rgba(16,185,129,0.5)',
              color: '#10B981',
              background: 'rgba(16,185,129,0.05)',
            },
          },
        },
      ],
    },

    // Accordion
    MuiAccordion: {
      styleOverrides: {
        root: {
          background: '#111827',
          border: '1px solid rgba(249,250,251,0.08)',
          borderRadius: '10px !important',
          marginBottom: '12px',
          '&:before': { display: 'none' },
          '&.Mui-expanded': {
            border: '1px solid rgba(16,185,129,0.3)',
            boxShadow: '0 0 0 1px rgba(16,185,129,0.1)',
          },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: {
          padding: '0 24px',
          minHeight: '64px',
          '& .MuiAccordionSummary-content': {
            margin: '20px 0',
          },
        },
        expandIconWrapper: {
          color: '#10B981',
        },
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: {
          padding: '0 24px 24px',
          borderTop: '1px solid rgba(249,250,251,0.06)',
        },
      },
    },

    // Dialog (Success Modal)
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: '#111827',
          border: '1px solid rgba(16,185,129,0.2)',
          borderRadius: '16px',
          boxShadow: '0 25px 80px rgba(0,0,0,0.6)',
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          color: '#F9FAFB',
          fontWeight: 700,
          fontSize: '1.375rem',
          padding: '32px 32px 16px',
        },
      },
    },
    MuiDialogContent: {
      styleOverrides: {
        root: {
          padding: '0 32px 32px',
        },
      },
    },

    // TextField
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            background: 'rgba(249,250,251,0.03)',
            borderRadius: '8px',
            '& fieldset': {
              borderColor: 'rgba(249,250,251,0.12)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(16,185,129,0.4)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#10B981',
              borderWidth: '1.5px',
            },
            '&.Mui-error fieldset': {
              borderColor: '#EF4444',
            },
          },
          '& .MuiInputLabel-root': {
            color: '#9CA3AF',
            '&.Mui-focused': {
              color: '#10B981',
            },
            '&.Mui-error': {
              color: '#EF4444',
            },
          },
          '& .MuiOutlinedInput-input': {
            color: '#F9FAFB',
          },
          '& .MuiFormHelperText-root': {
            marginLeft: 0,
            '&.Mui-error': {
              color: '#FCA5A5',
            },
          },
        },
      },
    },

    // Stepper
    MuiStepLabel: {
      styleOverrides: {
        label: {
          color: '#9CA3AF',
          '&.Mui-active': { color: '#F9FAFB', fontWeight: 600 },
          '&.Mui-completed': { color: '#10B981' },
        },
        iconContainer: {
          '& .MuiStepIcon-root': {
            color: '#374151',
            '&.Mui-active': { color: '#10B981' },
            '&.Mui-completed': { color: '#10B981' },
          },
        },
      },
    },
    MuiStepConnector: {
      styleOverrides: {
        line: {
          borderColor: 'rgba(249,250,251,0.1)',
        },
      },
    },

    // Chip
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '6px',
          fontWeight: 500,
        },
      },
    },
  },
});
