import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

import { Providers } from "@/components/shared/providers";
import { MainHeader } from "@/components/shared/main-header";

export const metadata: Metadata = {
    title: "City School | Enterprise School Management",
    description: "Advanced multi-tenant school management system for world-class institutions.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}>
                <Providers>
                    <div className="relative flex min-h-screen flex-col bg-background">
                        <MainHeader />
                        <main className="flex-1">{children}</main>
                    </div>
                </Providers>
            </body>
        </html>
    );
}
