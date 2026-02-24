import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";

const inter = Inter({
    variable: "--font-sans",
    subsets: ["latin"],
});

const lora = Lora({
    variable: "--font-serif",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "PSYBOOK AI - Sổ tay Tâm lý Thông minh",
    description: "Trải nghiệm sách điện tử chuyên biệt.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${lora.variable} font-sans antialiased bg-warm-white text-forest-900`}>
                {children}
            </body>
        </html>
    );
}
