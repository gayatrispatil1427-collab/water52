"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Droplets, Menu, X, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { user, userData, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" }
  ];

  const isLightPage = pathname?.startsWith("/products/") && pathname !== "/products";
  const isDarkTheme = !scrolled && !isLightPage;

  return (
    <nav
      className={`top-0 left-0 w-full z-50 transition-all duration-300 sticky ${scrolled
        ? "md:fixed bg-white/95 backdrop-blur-md shadow-md py-3"
        : "md:absolute bg-white md:bg-transparent border-b border-slate-100 md:border-transparent py-4 md:py-5 shadow-sm md:shadow-none"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          {pathname === "/products" ? (
            <Link 
              href="/" 
              className="flex items-center gap-2 opacity-100 select-auto pointer-events-auto md:opacity-0 md:select-none md:pointer-events-none shrink-0" 
              aria-label="NexaPure Home"
            >
              <Droplets className={`h-8 w-8 transition-colors ${isDarkTheme ? "text-blue-600 md:text-sky-400" : "text-blue-600"}`} />
              <span className={`font-bold text-2xl tracking-tight transition-colors ${isDarkTheme ? "text-slate-900 md:text-white" : "text-slate-900"}`}>
                NEXA<span className={isDarkTheme ? "text-blue-600 md:text-sky-400" : "text-blue-600"}>PURE</span>
              </span>
            </Link>
          ) : (
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <Droplets className={`h-8 w-8 transition-colors ${isDarkTheme ? "text-blue-600 md:text-sky-400" : "text-blue-600"}`} />
              <span className={`font-bold text-2xl tracking-tight transition-colors ${isDarkTheme ? "text-slate-900 md:text-white" : "text-slate-900"}`}>
                NEXA<span className={isDarkTheme ? "text-blue-600 md:text-sky-400" : "text-blue-600"}>PURE</span>
              </span>
            </Link>
          )}

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`font-medium transition-all py-1 ${pathname === link.path
                  ? isDarkTheme ? "text-white border-b-2 border-white" : "text-slate-900 border-b-2 border-slate-900 hover:text-blue-600 hover:border-blue-600"
                  : isDarkTheme ? "text-slate-200 hover:text-white" : "text-slate-600 hover:text-blue-600"
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* User/Auth Actions */}
          <div className="hidden md:flex items-center space-x-4">
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none transition-colors ${isDarkTheme ? "text-slate-900 md:text-white hover:text-blue-600 md:hover:text-blue-200" : "text-slate-600 hover:text-blue-600"}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Backdrop */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 touch-none"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`md:hidden fixed top-0 right-0 w-4/5 max-w-sm h-[100dvh] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col overscroll-contain ${isOpen ? "translate-x-0" : "translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <span className="font-bold text-xl text-slate-900">Menu</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 -mr-2 text-slate-500 hover:text-blue-600 focus:outline-none rounded-full hover:bg-slate-50 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="px-4 pt-6 pb-8 space-y-2 overflow-y-auto flex-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-4 rounded-xl text-lg font-semibold transition-all ${pathname === link.path
                ? "text-blue-600 bg-blue-50/80"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

    </nav>
  );
}
