"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import AdmissionModal from "@/components/modals/AdmissionModal";
import FeeModal from "@/components/modals/FeeModal";
import "./globals.css";

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [isAdmissionOpen, setIsAdmissionOpen] = useState(false);
  const [isFeeOpen, setIsFeeOpen] = useState(false);

  const isPublicOrPortalRoute =
    pathname?.startsWith("/student") ||
    pathname?.startsWith("/parent") ||
    pathname === "/login";

  return (
    <html lang="en">
      <head>
        <title>EduLeap | Coaching Institute System</title>
        <meta name="description" content="EduLeap Coaching Management Portal" />
      </head>
      <body className="bg-[#F8FAFC] text-[#0F172A] antialiased">
        {isPublicOrPortalRoute ? (
          <main className="min-h-screen">{children}</main>
        ) : (
          <div className="min-h-screen flex">
            {/* Main Navigation Sidebar */}
            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

            {/* Main View Area */}
            <div className={`flex-1 flex flex-col transition-all duration-300 ${collapsed ? "ml-20" : "ml-64"}`}>
              {/* Header Navbar */}
              <Header
                onOpenAdmissionModal={() => setIsAdmissionOpen(true)}
                onOpenFeeModal={() => setIsFeeOpen(true)}
              />

              {/* Page View Container */}
              <main className="flex-1 p-6 max-w-7xl w-full mx-auto space-y-6">
                {children}
              </main>
            </div>
          </div>
        )}

        {/* Global Action Modals */}
        <AdmissionModal
          isOpen={isAdmissionOpen}
          onClose={() => setIsAdmissionOpen(false)}
        />

        <FeeModal
          isOpen={isFeeOpen}
          onClose={() => setIsFeeOpen(false)}
        />
      </body>
    </html>
  );
}
