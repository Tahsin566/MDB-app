import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Navbar from "../../components/Navbar";
import Footer from "@/components/Footer";
import { ClerkProvider, Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import Separator from "@/components/Separator";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "MDB",
    description: "Generated using next.js",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {




    return (
        <>
            <html
                lang="en"
                suppressHydrationWarning={true}
                className={`${geistSans.variable} ${geistMono.variable}`}
            >
                <body className=" text-white bg-slate-950 bg-linear-to-b from-transparent to-cyan-900/20">
                    <ClerkProvider >
                        <Navbar />
                        <Separator height={'h-16'} />

                        {/* overflow property is applied on containers, not on elements */}

                        <div className="grid grid-cols-[auto_1px_1fr] gap-2 h-[91vh] overflow-hidden">

                            <Sidebar />

                            <div className="w-1 h-screen bg-slate-600"></div>

                            
                            <div className="overflow-y-auto">
                                {children}
                            </div>
                            
                        </div>


                    </ClerkProvider>
                </body>
            </html>
        </>
    );
}
