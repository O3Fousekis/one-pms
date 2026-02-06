import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { UserCircle, Bell } from "lucide-react"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = { title: "ONE.pms", description: "Hotel Management System" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <AppSidebar />
            <main className="flex-1 bg-gray-50 flex flex-col">
              

<header className="h-16 border-b bg-white flex items-center justify-between px-6 sticky top-0 z-20 shadow-sm">
  <div className="flex items-center gap-4">
    <SidebarTrigger className="text-gray-500 hover:text-blue-600 transition-colors" />
    <div className="h-6 w-[1px] bg-gray-200 mx-2 hidden md:block" />
    <h2 className="font-bold text-xl tracking-tight text-gray-800 hidden md:block">
      ONE<span className="text-blue-600">.pms</span>
    </h2>
  </div>


  <div className="flex items-center gap-5">
    <button className="relative p-2 text-gray-400 hover:text-blue-600 transition-colors">
      <Bell className="w-5 h-5" />
      <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
    </button>
    
    <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
      <div className="text-right hidden sm:block">
        <p className="text-sm font-semibold text-gray-900 leading-none">Kostas Sotiriou</p>
        <p className="text-[11px] text-blue-600 font-medium mt-1">Property Manager</p>
      </div>
      <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white font-bold shadow-md border-2 border-white">
        KS
      </div>
    </div>
  </div>
</header>
              

              <div className="p-6 overflow-y-auto">
                {children}
              </div>
            </main>
          </div>
        </SidebarProvider>
      </body>
    </html>
  );
}