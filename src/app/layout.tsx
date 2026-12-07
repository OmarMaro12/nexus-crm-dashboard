import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/context/app-context";
import { ThemeSync } from "@/components/theme-sync";
export const metadata: Metadata = { title:"Nexus CRM", description:"A modern CRM dashboard frontend" };
export default function RootLayout({ children }: Readonly<{children:React.ReactNode}>) {
  return <html lang="en" suppressHydrationWarning><body><AppProvider><ThemeSync />{children}</AppProvider></body></html>;
}
