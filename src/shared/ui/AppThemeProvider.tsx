'use client';

import { CreateTheme, ThemeProvider } from '@mui/material';
import { ReactNode } from 'react';

const theme = CreateTheme({
  palette: {
    primary: {
      main: '#A100FF',
    },
}});

export const AppThemeProvider = ({ children }: { children: ReactNode }) => {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>;
};