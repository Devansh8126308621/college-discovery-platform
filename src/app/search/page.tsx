"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal, ArrowUpDown, X, FileText } from "lucide-react";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import CompareDrawer from "@/components/shared/CompareDrawer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import FilterPanel from "@/features/search/FilterPanel";
import CollegeCard from "@/components/college/CollegeCard";
import SkeletonLoader from "@/components/college/SkeletonLoader";
import EmptyState from "@/components/college/EmptyState";
import { useFilterStore } from "@/store/filterStore";
import { useSavedStore } from "@/store/savedStore";
import { collegeService } from "@/services/collegeService";
import { formatCurrency } from "@/lib/utils";

function SearchContent() {
  const s = useFilterStore();
  const searchParams = useSearchParams();
  const savedColleges = useSavedStore((state) => state.savedColleges);
  
  const [searchTerm, setSearchTerm] = useState(s.searchQuery);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync initial query params from URL (e.g. homepage clicks)
  useEffect(() => {
    const streamParam = searchParams.get("stream");
    if (streamParam) {
      s.setStream(streamParam);
    }
    const searchParam = searchParams.get("q");
    if (searchParam) {
      s.setSearchQuery(searchParam);
      setSearchTerm(searchParam);
    }
    const savedParam = searchParams.get("saved");
    if (savedParam === "true") {
      // Toggle a local toggle state or simulate custom filters
    }
  }, [searchParams]);

  // Debounced search query handler
  useEffect(() => {
    const handler = setTimeout(() => {
      s.setSearchQuery(searchTerm);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchTerm]);

  const showSavedOnly = searchParams.get("saved") === "true";

  // React Query fetch
  const { data, isLoading, isPlaceholderData } = useQuery({
    queryKey: ["colleges", s.searchQuery, s.stream, s.city, s.state, s.minRating, s.minPlacement, s.feeRange, s.sortBy, s.page],
    queryFn: async () => {
      const result = await collegeService.fetchColleges({
        searchQuery: s.searchQuery,
        stream: s.stream,
        city: s.city,
        state: s.state,
        minRating: s.minRating,
        minPlacement: s.minPlacement,
        feeRange: s.feeRange,
        sortBy: s.sortBy,
        page: s.page,
        itemsPerPage: s.itemsPerPage,
      });

      // Filter locally if saved=true parameter is present
      if (showSavedOnly) {
        const filtered = result.colleges.filter((c) => savedColleges.includes(c.id));
        return {
          ...result,
          colleges: filtered,
          total: filtered.length,
          totalPages: Math.ceil(filtered.length / s.itemsPerPage),
        };
      }

      return result;
    },
  });

  return (
    <>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 page-fade-in">
        
        {/* Banner Section */}
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground">
            {showSavedOnly ? "Bookmarked Colleges" : "Explore Colleges"}
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">
            {showSavedOnly
              ? "Manage your bookmarked institutions. Compare them side-by-side or analyze details to finalize your options."
              : "Discover and filter through 50+ tier-1 and tier-2 colleges. Search by streams, ratings, fees, or location."}
          </p>
        </div>

        {/* Search & Mobile Filter Toggle Header */}
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between mb-6">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search by name, location, state, or tags..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 h-10 w-full"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            {/* Mobile Filter Trigger Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setMobileFilterOpen(true)}
              className="flex md:hidden items-center text-xs h-10 gap-1.5"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>

            {/* Sorting controls */}
            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="h-4 w-4 text-muted-foreground shrink-0" />
              <select
                value={s.sortBy}
                onChange={(e) => s.setSortBy(e.target.value)}
                className="text-xs rounded-lg border border-input bg-card p-2.5 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                <option value="rating-desc">Rating: High to Low</option>
                <option value="fees-asc">Fees: Low to High</option>
                <option value="fees-desc">Fees: High to Low</option>
                <option value="placement-desc">Placement %: High to Low</option>
                <option value="packages-desc">Avg Package: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {s.isFilterActive() && (
          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Active Filters:</span>
            
            {s.stream !== "All" && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Stream: {s.stream}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => s.setStream("All")} />
              </Badge>
            )}

            {s.city !== "All" && (
              <Badge variant="secondary" className="flex items-center gap-1">
                City: {s.city}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => s.setCity("All")} />
              </Badge>
            )}

            {s.state !== "All" && (
              <Badge variant="secondary" className="flex items-center gap-1">
                State: {s.state}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => s.setState("All")} />
              </Badge>
            )}

            {s.minRating > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Rating: {s.minRating}+
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => s.setMinRating(0)} />
              </Badge>
            )}

            {s.minPlacement > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Placement: {s.minPlacement}%+
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => s.setMinPlacement(0)} />
              </Badge>
            )}

            {(s.feeRange[0] > 0 || s.feeRange[1] < 1500000) && (
              <Badge variant="secondary" className="flex items-center gap-1">
                Fees: {formatCurrency(s.feeRange[0])} - {formatCurrency(s.feeRange[1])}
                <X className="h-3 w-3 cursor-pointer hover:text-destructive" onClick={() => s.setFeeRange([0, 1500000])} />
              </Badge>
            )}

            <Button
              variant="ghost"
              size="sm"
              onClick={s.resetFilters}
              className="text-xs h-7 text-destructive hover:bg-destructive/5 font-semibold px-2"
            >
              Clear All
            </Button>
          </div>
        )}

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-start">
          
          {/* Filter Sidebar (Desktop) */}
          <aside className="hidden md:block md:col-span-1 border border-border/60 bg-card p-5 rounded-xl shadow-sm">
            <FilterPanel />
          </aside>

          {/* Results Grid */}
          <div className="md:col-span-3 space-y-8">
            {isLoading ? (
              <SkeletonLoader />
            ) : !data || data.colleges.length === 0 ? (
              <EmptyState onReset={s.resetFilters} />
            ) : (
              <>
                {/* College Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.colleges.map((college) => (
                    <CollegeCard key={college.id} college={college} />
                  ))}
                </div>

                {/* Pagination Controls */}
                {data.totalPages > 1 && (
                  <div className="flex justify-center items-center gap-2 pt-6 border-t border-border/40">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={s.page === 1}
                      onClick={() => s.setPage(s.page - 1)}
                      className="font-semibold text-xs h-9"
                    >
                      Previous
                    </Button>
                    
                    {Array.from({ length: data.totalPages }).map((_, idx) => {
                      const pageNum = idx + 1;
                      return (
                        <Button
                          key={pageNum}
                          variant={s.page === pageNum ? "primary" : "outline"}
                          size="sm"
                          onClick={() => s.setPage(pageNum)}
                          className={`h-9 w-9 text-xs font-semibold ${
                            s.page === pageNum ? "bg-primary text-white" : ""
                          }`}
                        >
                          {pageNum}
                        </Button>
                      );
                    })}

                    <Button
                      variant="outline"
                      size="sm"
                      disabled={s.page === data.totalPages}
                      onClick={() => s.setPage(s.page + 1)}
                      className="font-semibold text-xs h-9"
                    >
                      Next
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer Overlay */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm border-l border-border bg-background p-6 overflow-y-auto shadow-2xl animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-foreground">Filters</h3>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileFilterOpen(false)}
                className="h-8 w-8 rounded-lg"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
            
            <FilterPanel />

            <div className="mt-8 border-t border-border/40 pt-4">
              <Button onClick={() => setMobileFilterOpen(false)} className="w-full font-semibold">
                Apply Filters
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Compare drawer bar */}
      <CompareDrawer />
    </>
  );
}

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <Suspense fallback={
        <div className="flex-1 flex items-center justify-center">
          <div className="flex flex-col items-center gap-2">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            <span className="text-xs text-muted-foreground font-semibold">Loading explorer...</span>
          </div>
        </div>
      }>
        <SearchContent />
      </Suspense>
      <Footer />
    </div>
  );
}
