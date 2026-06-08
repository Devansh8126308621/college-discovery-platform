"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Sparkles, ArrowRight, GitCompare, Compass, Star, MapPin, Award, ShieldCheck, Heart, Users } from "lucide-react";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { COLLEGES } from "@/mock-data/colleges";
import { formatCurrency, cn } from "@/lib/utils";

export default function LandingPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    } else {
      router.push("/search");
    }
  };

  // Get top 3 featured colleges (IIT Bombay, IIM Ahmedabad, AIIMS Delhi)
  const featuredColleges = COLLEGES.filter((c) =>
    ["iit-bombay", "iim-ahmedabad", "aiims-delhi"].includes(c.id)
  );

  return (
    <div className="min-h-screen flex flex-col bg-background transition-colors duration-200">
      <Header />

      {/* 1. Cinematic Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 flex flex-col items-center justify-center text-center">
        {/* Glow backdrop styling */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full bg-primary/10 blur-[100px] pointer-events-none z-0" />
        <div className="absolute top-1/3 left-1/3 w-[250px] h-[250px] rounded-full bg-secondary/5 blur-[80px] pointer-events-none z-0" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6 max-w-4xl">
          
          {/* Subtle Tagline badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-semibold select-none animate-in fade-in duration-500">
            <Sparkles className="h-4 w-4" />
            Discover the Future of College Searches
          </div>

          {/* Core Display Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-foreground leading-[1.15] animate-in slide-in-from-top duration-500">
            Your Gateway to India's{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-500 to-secondary bg-clip-text text-transparent">
              Premier Institutes
            </span>
          </h1>

          {/* Subtext description */}
          <p className="text-muted-foreground text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-medium">
            Explore 50+ tier-1 colleges with verified stats. Predict admission probability based on entrance exams, and compare course structures side-by-side.
          </p>

          {/* 2. Hero Search Input CTA */}
          <form
            onSubmit={handleSearchSubmit}
            className="flex flex-col sm:flex-row w-full max-w-lg mx-auto gap-2 p-1.5 rounded-xl border border-border/80 bg-card shadow-lg shadow-foreground/5"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-3 h-4.5 w-4.5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search IITs, IIMs, Streams, Cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-10 border-0 bg-transparent shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button type="submit" className="font-bold h-10 w-full sm:w-auto px-6">
              Search
            </Button>
          </form>

          {/* Stream Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs font-medium text-muted-foreground">
            <span>Or browse streams:</span>
            {["Engineering", "Management", "Medicine", "Law"].map((stream) => (
              <Link
                key={stream}
                href={`/search?stream=${stream}`}
                className="hover:text-primary transition-colors border border-border px-2.5 py-1 rounded-md bg-card"
              >
                {stream}
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* 3. Featured Colleges Section */}
      <section className="py-16 border-t border-border/40 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Featured Academic Institutes</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Verify detail metrics, packages and fees for India's highly ranked institutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredColleges.map((college) => {
              const initials = college.shortName.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
              return (
                <Card key={college.id} className="group hover:border-primary/30 hover:shadow-md transition-all duration-300 flex flex-col justify-between overflow-hidden">
                  <div className={cn("h-16 w-full bg-gradient-to-r relative shrink-0", college.bannerGradient)} />
                  <div className="p-6 pt-8 relative flex-1 flex flex-col justify-between">
                    
                    {/* Logo */}
                    <div className={cn(
                      "absolute -top-8 left-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr text-white text-base font-black shadow-md ring-4 ring-background",
                      college.logoGradient
                    )}>
                      {initials}
                    </div>

                    <div className="space-y-3">
                      <div className="space-y-1">
                        <Link href={`/college/${college.id}`}>
                          <h3 className="font-bold text-base text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                            {college.name}
                          </h3>
                        </Link>
                        <span className="text-[10px] text-muted-foreground flex items-center"><MapPin className="h-3.5 w-3.5 mr-0.5" />{college.location.city}, {college.location.state}</span>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-3 gap-2 py-2 px-2.5 rounded-lg bg-muted text-center text-[10px] font-medium text-muted-foreground">
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider">Fees</span>
                          <span className="font-bold text-foreground">{formatCurrency(college.fees)}</span>
                        </div>
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider">Rating</span>
                          <span className="font-bold text-foreground flex items-center justify-center gap-0.5">{college.rating} <Star className="h-3 w-3 fill-amber-400 text-amber-400" /></span>
                        </div>
                        <div>
                          <span className="block text-[8px] uppercase tracking-wider">Placements</span>
                          <span className="font-bold text-foreground">{college.placementPercent}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-border/40 flex justify-between items-center text-xs">
                      <span className="text-muted-foreground">Avg Pkg: <strong className="text-foreground">{college.averagePackage} LPA</strong></span>
                      <Link href={`/college/${college.id}`} className="font-semibold text-primary flex items-center gap-1 group/link">
                        Details <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
                      </Link>
                    </div>

                  </div>
                </Card>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <Link href="/search">
              <Button variant="outline" className="font-semibold text-xs h-9">
                View All 50+ Colleges
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us Section */}
      <section className="py-16 border-t border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl space-y-12">
          
          <div className="text-center space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">Complete Student Resources</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Everything you need to discover your target academic options, unified in a single dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            {/* Value Prop 1 */}
            <Card className="p-5 border border-border/60 shadow-sm text-left">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary mb-4">
                <Compass className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-bold text-sm text-foreground mb-1.5">Intelligent Predictor</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Estimate admission probability across exams like JEE, CAT, and NEET using cutoff analysis.
              </p>
            </Card>

            {/* Value Prop 2 */}
            <Card className="p-5 border border-border/60 shadow-sm text-left">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-secondary/10 text-secondary mb-4">
                <GitCompare className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-bold text-sm text-foreground mb-1.5">Side-by-Side Comparison</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Compare fees, salaries, and course seats side-by-side in a sticky comparison grid.
              </p>
            </Card>

            {/* Value Prop 3 */}
            <Card className="p-5 border border-border/60 shadow-sm text-left">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent/10 text-accent mb-4">
                <ShieldCheck className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-bold text-sm text-foreground mb-1.5">50+ Verified Profiles</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Clean and complete datasets of top national institutes including rankings, costs, and recruiting companies.
              </p>
            </Card>

            {/* Value Prop 4 */}
            <Card className="p-5 border border-border/60 shadow-sm text-left">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-rose-500/10 text-rose-500 mb-4">
                <Users className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-bold text-sm text-foreground mb-1.5">Student Reviews</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Read experiences, rating breakdowns, and ratings posted directly by students.
              </p>
            </Card>

          </div>
        </div>
      </section>

      {/* 5. Tool Preview Highlights */}
      <section className="py-16 border-t border-border/40 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Predictor Preview Card */}
          <Card className="p-6 md:p-8 flex flex-col justify-between bg-gradient-to-br from-card via-card to-primary/5 hover:border-primary/20 transition-colors duration-300 shadow-sm border border-border/80">
            <div className="space-y-4">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Compass className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-extrabold text-xl text-foreground">Entrance Cutoff Predictor</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Find out which colleges align with your scores. Select an entrance exam and enter your rank to calculate your chances.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Matches JEE, CAT, NEET, CLAT</span>
              <Link href="/predictor">
                <Button className="font-semibold text-xs h-9 px-4">
                  Run Predictor
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </Card>

          {/* Compare Preview Card */}
          <Card className="p-6 md:p-8 flex flex-col justify-between bg-gradient-to-br from-card via-card to-secondary/5 hover:border-secondary/20 transition-colors duration-300 shadow-sm border border-border/80">
            <div className="space-y-4">
              <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                <GitCompare className="h-5.5 w-5.5" />
              </div>
              <h3 className="font-extrabold text-xl text-foreground">Interactive Comparison Grid</h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                Select up to 3 colleges from our listing and analyze differences in fees, placement statistics, course seats, and recruiters side-by-side.
              </p>
            </div>
            <div className="pt-6 mt-6 border-t border-border/40 flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Supports sticky header row</span>
              <Link href="/compare">
                <Button variant="secondary" className="font-semibold text-xs h-9 px-4">
                  Open Compare Grid
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </Link>
            </div>
          </Card>

        </div>
      </section>

      {/* 6. Student Testimonials */}
      <section className="py-16 border-t border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-10 text-center">
          
          <div className="space-y-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-foreground">What Students Say</h2>
            <p className="text-sm text-muted-foreground max-w-sm mx-auto">
              Real testimonials from students who used college matrices to finalize their options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
            <Card className="p-6 bg-card border border-border/60 hover:border-border/90 transition-colors duration-200">
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
                "The Admissions Predictor was incredibly accurate. It showed IIT Bombay and BITS Pilani as target choices for my JEE rank. Now studying at BITS CSE!"
              </p>
              <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">Siddharth Sen</span>
                <span className="text-[10px] text-muted-foreground font-semibold">BITS Pilani B.E. CS</span>
              </div>
            </Card>

            <Card className="p-6 bg-card border border-border/60 hover:border-border/90 transition-colors duration-200">
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed italic">
                "Comparing B-schools on placement numbers and recruiter companies was extremely easy. The sticky header grid was really helpful."
              </p>
              <div className="mt-4 pt-4 border-t border-border/40 flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">Megha Nair</span>
                <span className="text-[10px] text-muted-foreground font-semibold">IIM Ahmedabad PGP MBA</span>
              </div>
            </Card>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
