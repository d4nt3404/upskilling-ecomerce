import type { Metadata } from "next";
import { CssBaseline } from "@mui/material";
import { AppThemeProvider } from "@/shared/ui/AppThemeProvider";

export const metadata: Metadata = {
  title: "Upskilling Ecommerce",
  description: "Enterpise React Upskilling",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
        <AppThemeProvider>
          <CssBaseline />
          {children}
        </AppThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
