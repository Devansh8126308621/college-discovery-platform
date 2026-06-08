"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sparkles, Menu, X, ArrowRight, GitCompare, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "./ThemeToggle";
import { useCompareStore } from "@/store/compareStore";
import { useSavedStore } from "@/store/savedStore";

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const compareList = useCompareStore((state) => state.compareList);
  const savedColleges = useSavedStore((state) => state.savedColleges);

  const navLinks = [
    { href: "/search", label: "Colleges" },
    { href: "/compare", label: "Compare" },
    { href: "/predictor", label: "Predictor" },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md transition-colors duration-200">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 focus-visible:outline-none">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary shadow-md shadow-primary/20">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Aura
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-foreground/90 ${
                isActive(link.href)
                  ? "text-primary border-b-2 border-primary py-5 translate-y-[2px]"
                  : "text-muted-foreground py-5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center space-x-4">
          {/* Bookmark Quickview */}
          <Link href="/search?saved=true">
            <Button variant="ghost" size="icon" className="relative" aria-label="Saved Colleges">
              <Bookmark className="h-4 w-4" />
              {savedColleges.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[9px] font-bold text-accent-foreground">
                  {savedColleges.length}
                </span>
              )}
            </Button>
          </Link>

          {/* Compare Link */}
          <Link href="/compare">
            <Button variant="outline" className="relative flex items-center space-x-2">
              <GitCompare className="h-4 w-4" />
              <span>Compare</span>
              {compareList.length > 0 && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {compareList.length}
                </span>
              )}
            </Button>
          </Link>

          <ThemeToggle />

          <Link href="/search">
            <Button className="group">
              Explore Colleges
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger Controls */}
        <div className="flex md:hidden items-center space-x-2">
          <ThemeToggle />
          
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-4 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`text-base font-semibold px-2 py-2 rounded-lg transition-colors ${
                  isActive(link.href)
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="border-t border-border/60 pt-4 flex flex-col space-y-3">
            <Link
              href="/search?saved=true"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-2 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <span className="flex items-center"><Bookmark className="h-4 w-4 mr-2" /> Bookmarked</span>
              <span className="bg-muted px-2 py-0.5 rounded-full text-xs font-semibold text-foreground">{savedColleges.length}</span>
            </Link>
            
            <Link
              href="/compare"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between px-2 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <span className="flex items-center"><GitCompare className="h-4 w-4 mr-2" /> Compare List</span>
              <span className="bg-primary/10 px-2 py-0.5 rounded-full text-xs font-semibold text-primary">{compareList.length}</span>
            </Link>
            
            <Link href="/search" onClick={() => setMobileOpen(false)}>
              <Button className="w-full">Explore Colleges</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
