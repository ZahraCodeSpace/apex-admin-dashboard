"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";

import Sidebar from "./Sidebar";
import Header from "./Header";
import PortfolioFooter from "./PortfolioFooter";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setSidebarOpen((open) => !open);
  };

  return (
    <div className="min-h-screen bg-[#f8f7fa]">
      <Sidebar />

      {/* Mobile Sidebar */}
      <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="z-[700] w-[280px] max-w-[280px] border-r border-[#e7e7e9] p-0"
        >
          <SheetTitle className="sr-only">
            APEX Navigation
          </SheetTitle>

          <SheetDescription className="sr-only">
            Main navigation menu
          </SheetDescription>

          <Sidebar
            mobile
            onNavigate={() => setSidebarOpen(false)}
          />
        </SheetContent>
      </Sheet>

      {/* Main Content */}
      <div className="min-h-screen md:ml-[280px]">
        <div className="sticky top-0 z-[40] bg-[#f8f7fa] px-4 pt-4 sm:px-6 lg:px-7">
          <Header
            onMenuClick={toggleSidebar}
            sidebarOpen={sidebarOpen}
          />
        </div>

        <div className="px-4 sm:px-6 lg:px-7">
<main className="pb-36 pt-[18px]">            <div
              key={pathname}
              className="apex-page-transition"
            >
              {children}
            </div>
          </main>
        </div>

        {/* Personal Portfolio Footer */}
        <PortfolioFooter />
      </div>

      {/* Floating Settings */}
      <Button
        type="button"
        variant="default"
        size="icon"
        aria-label="Theme customization"
        className="fixed right-0 top-[31%] z-[40] h-10 w-10 rounded-l-lg rounded-r-none bg-[#7367f0] text-white shadow-lg hover:bg-[#6257df]"
      >
        <Settings size={20} />
      </Button>
    </div>
  );
}