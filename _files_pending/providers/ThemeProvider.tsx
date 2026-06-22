'use client';

// ============================================================
// Aetheris Technical Architecture — MUI Theme Provider
// Client Component: wraps MUI ThemeProvider + CssBaseline
// ============================================================

import React from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { atherTheme } from '@/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

/**
 * ThemeProvider — Client component.
 * Wraps the application with MUI ThemeProvider (dark enterprise theme)
 * and CssBaseline for CSS normalization.
 */
export function ThemeProvider({ children }: ThemeProviderProps): React.JSX.Element {
  return (
    <MuiThemeProvider theme={atherTheme}>
      {/* CssBaseline applies MUI's opinionated CSS normalization */}
      <CssBaseline />
      {children}
    </MuiThemeProvider>
  );
}
