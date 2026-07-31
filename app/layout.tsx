import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Equi-Track",
    description: "Track real-time stock prices,get personalized alerts and explore detailed company insights.",
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <body>{children}</body>
        </html>
    );
}