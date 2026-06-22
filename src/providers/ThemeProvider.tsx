'use client';

// ============================================================
// Daxoris Software — MUI Theme Provider
// Uses AppRouterCacheProvider from @mui/material-nextjs
// to properly handle emotion style injection in Next.js App Router.
// This prevents the hydration mismatch caused by emotion SSR.
// ============================================================

import React from 'react';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v15-appRouter';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { atherTheme } from '@/theme';

interface ThemeProviderProps {
  children: React.ReactNode;
}

/**
 * ThemeProvider — Client Component.
 * Wraps the application with:
 *   1. AppRouterCacheProvider — prevents emotion hydration mismatches in Next.js App Router
 *   2. MuiThemeProvider — applies the dark enterprise theme
 *   3. CssBaseline — MUI CSS normalization
 */
export function ThemeProvider({ children }: ThemeProviderProps): React.JSX.Element {
  return (
    <AppRouterCacheProvider options={{ enableCssLayer: true }}>
      <MuiThemeProvider theme={atherTheme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </AppRouterCacheProvider>
  );
}
