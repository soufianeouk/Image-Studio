"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    if (theme === "system") setTheme("light");
  }, [theme, setTheme]);

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      className="icon-button"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <Moon className="theme-dark" size={18} />
      <Sun className="theme-light" size={18} />
    </Button>
  );
}
