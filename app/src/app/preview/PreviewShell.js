"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function PreviewShell({ children }) {
  const [theme, setTheme] = useState("dark");
  const isDark = theme === "dark";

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
        style={{
          background: isDark
            ? "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.4) 100%)"
            : "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.06) 100%)",
        }}
      />

      {/* Toggle button */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          {isDark ? "Light" : "Dark"}
        </Button>
      </div>

      {children}
    </div>
  );
}
