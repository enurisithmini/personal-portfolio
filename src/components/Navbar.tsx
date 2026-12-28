
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import ThemeToggle from "./ThemeToggle";
import { navigation } from "../data/navigation";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="
      sticky top-0 z-50
      border-b border-border
      bg-background/90 backdrop-blur-xl
    ">
      <nav
        aria-label="Main navigation"
        className="
          max-w-7xl mx-auto px-6
          h-20 flex items-center justify-between
        "
      >
        {/* Personal logo */}
        <Link
          to="/"
          onClick={() => setIsMenuOpen(false)}
          aria-label="Enuri Sithmini — Home"
          className="font-heading text-3xl font-bold"
        >
          es<span className="text-primary">.</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) => `
                text-sm font-medium transition-colors
                hover:text-primary
                ${isActive
                  ? "text-primary"
                  : "text-muted"
                }
              `}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Right-side controls */}
        <div className="flex items-center gap-3">
          <ThemeToggle />

          <a
            href="#contact"
            className="
              hidden md:inline-flex
              rounded-xl bg-violet-700
              px-5 py-3 text-sm font-medium
              text-white hover:bg-violet-800
              transition-colors
            "
          >
            Let's talk
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            aria-label={
              isMenuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="
              md:hidden p-2 rounded-lg
              text-foreground hover:bg-surface
              cursor-pointer
            "
          >
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {isMenuOpen && (
        <div
          id="mobile-navigation"
          className="
            md:hidden px-6 pb-6
            border-t border-border
            bg-background
          "
        >
          <div className="flex flex-col gap-4 pt-5">
            {navigation.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) => `
                  py-2 font-medium
                  ${isActive
                    ? "text-primary"
                    : "text-muted"
                  }
                `}
              >
                {item.label}
              </NavLink>
            ))}

            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="
                rounded-xl bg-violet-700
                px-5 py-3 text-center
                text-sm font-medium text-white
              "
            >
              Let's talk
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
