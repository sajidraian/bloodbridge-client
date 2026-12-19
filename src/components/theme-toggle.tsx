"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const changeTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("system");
    } else {
      setTheme("light");
    }
  };

  return (
    <button
      type="button"
      onClick={changeTheme}
      aria-label="Change website theme"
      title={`Current theme: ${theme}`}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition-all duration-300 hover:border-[var(--primary)] hover:text-[var(--primary)]"
    >
      {theme === "light" ? (
        <Sun size={19} />
      ) : theme === "dark" ? (
        <Moon size={19} />
      ) : (
        <Monitor size={19} />
      )}
    </button>
  );
}