"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { useState } from "react";
import { AppContext } from "@/service/helper/AppContext";
import TokenManager from "@/service/TokenManager";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({ children }) {
  const [store, setStore] = useState({});

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <AppContext.Provider value={{ store, setStore }}>
          {/* ✅ TokenManager runs globally inside context */}
          <TokenManager />
          {children}
        </AppContext.Provider>
      </body>
    </html>
  );
}
