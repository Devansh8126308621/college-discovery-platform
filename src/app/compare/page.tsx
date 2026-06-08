"use client";

import React, { useState } from "react";
import Link from "next/link";
import { GitCompare, Plus, X, Star, MapPin, Landmark, Award, Trash2, ArrowRight, ShieldCheck, Search } from "lucide-react";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCompareStore } from "@/store/compareStore";
import { COLLEGES, College } from "@/mock-data/colleges";
import { cn, formatCurrency } from "@/lib/utils";

export default function ComparePage() {
  const { compareList, removeFromCompare, addToCompare, clearCompare } = useCompareStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  // Filter colleges for the add-college dropdown, excluding already compared ones
  const filteredSearch = COLLEGES.filter(
    (c) =>
      !compareList.some((item) => item.id === c.id) &&
      (c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.shortName.toLowerCase().includes(searchQuery.toLowerCase()))
  ).slice(0, 5);

  const handleAddCollege = (college: College) => {
    const res = addToCompare(college);
    if (!res.success) {
      alert(res.message);
    } else {
      setSearchQuery("");
      setShowDropdown(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 page-fade-in">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground flex items-center gap-2">
              <GitCompare className="h-7 w-7 text-primary" />
              Compare Colleges
            </h1>
            <p className="text-muted-foreground text-sm max-w-xl mt-1.5 leading-relaxed">
              Analyze fees, location, average packages, highest packages, and courses side-by-side to make the right choice.
            </p>
          </div>
          
          {compareList.length > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearCompare}
              className="text-destructive hover:bg-destructive/5 font-semibold text-xs h-9 border-destructive/20"
            >
              <Trash2 className="h-4 w-4 mr-1.5" />
              Clear Comparison
            </Button>
          )}
        </div>

        {/* Dynamic Add College Dropdown Search */}
        {compareList.length < 3 && (
          <div className="relative max-w-md mb-8">
            <span className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Search & Add to Compare</span>
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Type college name to compare..."
                value={searchQuery}
                onFocus={() => setShowDropdown(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowDropdown(true);
                }}
                className="pl-9 h-9.5 text-sm"
              />
            </div>
            
            {showDropdown && searchQuery && (
              <div className="absolute top-full left-0 right-0 z-30 mt-1.5 rounded-lg border border-border bg-card shadow-xl overflow-hidden divide-y divide-border">
                {filteredSearch.length === 0 ? (
                  <div className="p-3 text-xs text-muted-foreground text-center">No matching colleges available</div>
                ) : (
                  filteredSearch.map((college) => (
                    <button
                      key={college.id}
                      onClick={() => handleAddCollege(college)}
                      className="w-full text-left p-3 hover:bg-muted/80 transition-colors flex items-center justify-between text-xs sm:text-sm"
                    >
                      <div className="font-semibold text-foreground">{college.name}</div>
                      <Badge variant="outline" className="text-[9px] capitalize">{college.stream}</Badge>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        )}

        {/* Compare Content */}
        {compareList.length === 0 ? (
          
          // EMPTY STATE
          <Card className="p-8 md:p-12 text-center border-dashed">
            <CardHeader className="flex items-center justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-2">
                <GitCompare className="h-6 w-6" />
              </div>
              <CardTitle className="text-xl">Your Comparison Grid is Empty</CardTitle>
            </CardHeader>
            <CardContent className="max-w-md mx-auto space-y-6">
              <p className="text-sm text-muted-foreground leading-relaxed">
                Add up to 3 colleges from our database to compare rankings, fees, salary metrics, and recruiter list side by side.
              </p>
              <Link href="/search">
                <Button className="font-semibold">
                  Browse Colleges
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
          
        ) : (
          
          // SIDE-BY-SIDE MATRIX TABLE
          <div className="rounded-xl border border-border bg-card overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse table-fixed min-w-[700px]">
                
                {/* 1. Sticky Header Row */}
                <thead className="sticky top-16 z-30 bg-background/95 backdrop-blur-md border-b border-border">
                  <tr>
                    <th className="p-5 text-left text-xs uppercase font-bold text-muted-foreground bg-card/60 w-1/4">
                      Comparison Fields
                    </th>
                    {compareList.map((college) => (
                      <th key={college.id} className="p-5 text-left border-l border-border relative w-1/4">
                        <button
                          onClick={() => removeFromCompare(college.id)}
                          className="absolute top-2 right-2 p-1 rounded-full text-muted-foreground hover:text-destructive hover:bg-muted transition-colors"
                          aria-label={`Remove ${college.shortName} from comparison`}
                        >
                          <X className="h-4 w-4" />
                        </button>
                        
                        <div className="space-y-2">
                          <span className={cn("inline-block h-2.5 w-2.5 rounded-full bg-gradient-to-r", college.logoGradient)} />
                          <Link href={`/college/${college.id}`} className="hover:text-primary transition-colors block">
                            <h3 className="font-bold text-sm sm:text-base text-foreground tracking-tight leading-snug line-clamp-2">
                              {college.name}
                            </h3>
                          </Link>
                          <span className="text-[10px] text-muted-foreground uppercase font-bold">{college.stream} Stream</span>
                        </div>
                      </th>
                    ))}
                    {/* Empty placeholder column if < 3 colleges compared */}
                    {compareList.length < 3 && (
                      <th className="p-5 text-center text-muted-foreground border-l border-border text-xs bg-muted/20 w-1/4">
                        <div className="flex flex-col items-center gap-1">
                          <Plus className="h-5 w-5 text-muted-foreground/60" />
                          <span className="font-medium">Slot Available</span>
                        </div>
                      </th>
                    )}
                  </tr>
                </thead>

                {/* 2. Comparison Metrics Body */}
                <tbody className="text-xs sm:text-sm divide-y divide-border/60">
                  
                  {/* General Row header */}
                  <tr className="bg-muted/30 font-semibold text-muted-foreground text-[10px] uppercase tracking-wider">
                    <td colSpan={4} className="p-3">General Details</td>
                  </tr>
                  
                  {/* Location */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Location</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground font-medium">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4 text-muted-foreground shrink-0" />
                          {college.location.city}, {college.location.state}
                        </span>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Rating */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Rating</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground font-medium">
                        <span className="flex items-center gap-1 font-bold text-foreground">
                          {college.rating} 
                          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                        </span>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Accreditations */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Accreditation</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground font-medium">
                        <span className="flex items-center gap-1">
                          <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
                          {college.accreditation}
                        </span>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Academic Rankings */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">NIRF Ranking</td>
                    {compareList.map((college) => {
                      const nirf = college.rankings.find((r) => r.agency === "NIRF");
                      return (
                        <td key={college.id} className="p-4 border-l border-border text-foreground font-bold">
                          {nirf ? `Rank #${nirf.rank}` : "N/A"}
                        </td>
                      );
                    })}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Cost Row header */}
                  <tr className="bg-muted/30 font-semibold text-muted-foreground text-[10px] uppercase tracking-wider">
                    <td colSpan={4} className="p-3">Financials</td>
                  </tr>

                  {/* Annual Fees */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Annual Fees</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border font-bold text-primary">
                        {formatCurrency(college.fees)}
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Career Row header */}
                  <tr className="bg-muted/30 font-semibold text-muted-foreground text-[10px] uppercase tracking-wider">
                    <td colSpan={4} className="p-3">Placement Analytics</td>
                  </tr>

                  {/* Placement Rate */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Placement Ratio</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground font-semibold">
                        {college.placementPercent}% Placement Rate
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Average Package */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Average Salary</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground font-extrabold text-sm sm:text-base text-primary">
                        {college.averagePackage} LPA
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Highest Package */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Highest Salary</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground font-bold text-accent">
                        {college.highestPackage} LPA
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Top Recruiters */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Recruiting Partners</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground">
                        <div className="flex flex-wrap gap-1">
                          {college.recruiters.map((rec, i) => (
                            <Badge key={i} variant="outline" className="text-[10px] border-border bg-muted/30">
                              {rec}
                            </Badge>
                          ))}
                        </div>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                  {/* Academic courses header */}
                  <tr className="bg-muted/30 font-semibold text-muted-foreground text-[10px] uppercase tracking-wider">
                    <td colSpan={4} className="p-3">Academic Courses</td>
                  </tr>

                  {/* Key Courses list */}
                  <tr>
                    <td className="p-4 font-semibold text-muted-foreground bg-muted/10">Courses Offered</td>
                    {compareList.map((college) => (
                      <td key={college.id} className="p-4 border-l border-border text-foreground">
                        <ul className="list-disc pl-4 space-y-1 text-xs text-muted-foreground font-medium">
                          {college.courses.map((c, i) => (
                            <li key={i} className="truncate">{c.name}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                    {compareList.length < 3 && <td className="p-4 border-l border-border bg-muted/5" />}
                  </tr>

                </tbody>
              </table>
            </div>
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
