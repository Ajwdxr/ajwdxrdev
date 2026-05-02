"use client";

import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) {
    return (
      <header className="fixed top-0 w-full z-50 border-b border-outline-variant bg-surface/80 backdrop-blur-md">
        <nav className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex justify-between items-center">
          <div className="text-xl font-bold text-on-surface tracking-tighter font-['Space_Grotesk']">
            Ajwad.dev
          </div>
          <div className="w-8 h-8"></div>
        </nav>
      </header>
    );
  }

  return (
    <header className="fixed top-0 w-full z-50 border-b border-outline-variant bg-surface/80 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 md:px-8 h-16 flex justify-between items-center">
        <a className="text-xl font-bold text-on-surface tracking-tighter font-['Space_Grotesk']" href="#">
          Ajwad.dev
        </a>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 items-center">
          <a className="text-primary font-semibold border-b-2 border-primary pb-1 font-['Space_Grotesk'] tracking-tight" href="#hero">
            Hero
          </a>
          <a className="text-on-surface-variant font-medium hover:text-on-surface transition-colors font-['Space_Grotesk'] tracking-tight" href="#about">
            About
          </a>
          <a className="text-on-surface-variant font-medium hover:text-on-surface transition-colors font-['Space_Grotesk'] tracking-tight" href="#projects">
            Projects
          </a>
          <a className="text-on-surface-variant font-medium hover:text-on-surface transition-colors font-['Space_Grotesk'] tracking-tight" href="#skills">
            Skills
          </a>
          <a className="text-on-surface-variant font-medium hover:text-on-surface transition-colors font-['Space_Grotesk'] tracking-tight" href="#contact">
            Contact
          </a>
          <button 
            onClick={toggleTheme}
            className="text-on-surface-variant hover:text-primary transition-all duration-200 opacity-80"
          >
            <span className="material-symbols-outlined">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-4">
          <button onClick={toggleTheme} className="text-on-surface-variant">
            <span className="material-symbols-outlined">
              {theme === "dark" ? "light_mode" : "dark_mode"}
            </span>
          </button>
          <button className="text-on-surface" onClick={toggleMenu}>
            <span className="material-symbols-outlined">{isOpen ? "close" : "menu"}</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-surface border-b border-outline-variant p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <a className="text-on-surface font-semibold font-['Space_Grotesk']" href="#hero" onClick={toggleMenu}>Hero</a>
          <a className="text-on-surface-variant font-medium font-['Space_Grotesk']" href="#about" onClick={toggleMenu}>About</a>
          <a className="text-on-surface-variant font-medium font-['Space_Grotesk']" href="#projects" onClick={toggleMenu}>Projects</a>
          <a className="text-on-surface-variant font-medium font-['Space_Grotesk']" href="#skills" onClick={toggleMenu}>Skills</a>
          <a className="text-on-surface-variant font-medium font-['Space_Grotesk']" href="#contact" onClick={toggleMenu}>Contact</a>
        </div>
      )}
    </header>
  );
}
