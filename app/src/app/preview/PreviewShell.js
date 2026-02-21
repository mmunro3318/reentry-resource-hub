"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";

const THEMES = ["dark", "light", "yass"];
const THEME_LABELS = { dark: "Dark", light: "Light", yass: "Yass" };

const VIGNETTE = {
  dark: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)",
  light: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.06) 100%)",
  yass: "radial-gradient(ellipse at center, transparent 35%, rgba(20,8,14,0.5) 100%)",
};

export default function PreviewShell({ children }) {
  const [theme, setTheme] = useState("dark");

  const nextTheme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    return () => document.documentElement.removeAttribute("data-theme");
  }, [theme]);

  return (
    <div
      data-theme={theme}
      className="min-h-screen relative"
      style={{
        background: "linear-gradient(to bottom, var(--bg-0), var(--bg-1))",
      }}
    >
      {/* Radial vignette overlay */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{ background: VIGNETTE[theme] }}
      />

      {/* Theme cycle button */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme(nextTheme)}
        >
          {THEME_LABELS[nextTheme]}
        </Button>
      </div>

      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <main className="flex-1">{children}</main>
        </SidebarInset>
      </SidebarProvider>
      <Toaster />
    </div>
  );
}
