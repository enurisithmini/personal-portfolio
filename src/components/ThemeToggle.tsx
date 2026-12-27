
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark"
          ? "Switch to light mode"
          : "Switch to dark mode"
      }
      className="
        flex items-center justify-center
        h-11 w-11 rounded-xl
        border border-border
        bg-surface text-foreground
        hover:text-primary
        transition-colors
        cursor-pointer
        focus-visible:outline-2
        focus-visible:outline-primary
      "
    >
      {theme === "dark" ? (
        <Sun size={20} />
      ) : (
        <Moon size={20} />
      )}
    </button>
  );
}
