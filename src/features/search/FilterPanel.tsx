"use client";

import { useQuery } from "@tanstack/react-query";
import { Star, Landmark, MapPin, Award, SlidersHorizontal, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useFilterStore } from "@/store/filterStore";
import { collegeService } from "@/services/collegeService";
import { cn, formatCurrency } from "@/lib/utils";

export default function FilterPanel() {
  const s = useFilterStore();

  // Fetch unique locations for filter lists
  const { data: locations } = useQuery({
    queryKey: ["uniqueLocations"],
    queryFn: () => collegeService.fetchUniqueLocations(),
  });

  const streams = ["All", "Engineering", "Management", "Medicine", "Law", "Science"];

  const handleMinFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const minVal = parseInt(e.target.value) || 0;
    s.setFeeRange([minVal, s.feeRange[1]]);
  };

  const handleMaxFeeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maxVal = parseInt(e.target.value) || 1500000;
    s.setFeeRange([s.feeRange[0], maxVal]);
  };

  return (
    <div className="space-y-6">
      
      {/* Panel Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-4">
        <h3 className="font-bold text-sm tracking-wide text-foreground uppercase flex items-center gap-2">
          <SlidersHorizontal className="h-4.5 w-4.5 text-muted-foreground" />
          Filter Settings
        </h3>
        {s.isFilterActive() && (
          <Button
            variant="ghost"
            size="sm"
            onClick={s.resetFilters}
            className="text-xs h-8 text-primary font-semibold hover:text-primary/80 hover:bg-primary/5 px-2"
          >
            <RefreshCw className="h-3.5 w-3.5 mr-1" />
            Reset
          </Button>
        )}
      </div>

      {/* Stream Stream Choice */}
      <div className="space-y-3">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Course Stream</label>
        <div className="flex flex-wrap gap-1.5">
          {streams.map((stream) => (
            <button
              key={stream}
              onClick={() => s.setStream(stream)}
              className={cn(
                "px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all duration-200",
                s.stream === stream
                  ? "bg-primary text-primary-foreground border-primary shadow-sm"
                  : "border-border bg-card text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {stream}
            </button>
          ))}
        </div>
      </div>

      {/* Location Filters */}
      <div className="space-y-4 pt-2 border-t border-border/40">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          Location
        </label>
        <div className="grid grid-cols-2 gap-2">
          
          {/* City select */}
          <div className="space-y-1">
            <span className="text-[10px] font-medium text-muted-foreground">City</span>
            <select
              value={s.city}
              onChange={(e) => s.setCity(e.target.value)}
              className="w-full text-xs rounded-lg border border-input bg-card p-2 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="All">All Cities</option>
              {locations?.cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          {/* State select */}
          <div className="space-y-1">
            <span className="text-[10px] font-medium text-muted-foreground">State</span>
            <select
              value={s.state}
              onChange={(e) => s.setState(e.target.value)}
              className="w-full text-xs rounded-lg border border-input bg-card p-2 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              <option value="All">All States</option>
              {locations?.states.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

        </div>
      </div>

      {/* Fee Range Filter */}
      <div className="space-y-3 pt-2 border-t border-border/40">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Landmark className="h-4 w-4 text-muted-foreground" />
          Annual Fees Limit
        </label>
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-2.5 top-2.5 text-xs text-muted-foreground">₹</span>
            <Input
              type="number"
              value={s.feeRange[0]}
              onChange={handleMinFeeChange}
              placeholder="Min"
              className="pl-6 h-9 text-xs"
            />
          </div>
          <span className="text-xs text-muted-foreground">-</span>
          <div className="relative flex-1">
            <span className="absolute left-2.5 top-2.5 text-xs text-muted-foreground">₹</span>
            <Input
              type="number"
              value={s.feeRange[1]}
              onChange={handleMaxFeeChange}
              placeholder="Max"
              className="pl-6 h-9 text-xs"
            />
          </div>
        </div>
        <div className="text-[10px] text-muted-foreground flex justify-between">
          <span>{formatCurrency(s.feeRange[0])}</span>
          <span>{formatCurrency(s.feeRange[1])}</span>
        </div>
      </div>

      {/* Star Rating Filter */}
      <div className="space-y-3 pt-2 border-t border-border/40">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Star className="h-4 w-4 text-muted-foreground" />
          Minimum Rating
        </label>
        <div className="flex flex-col gap-1.5">
          {[0, 4.5, 4.0, 3.5].map((rating) => (
            <button
              key={rating}
              onClick={() => s.setMinRating(rating)}
              className={cn(
                "flex items-center justify-between px-3 py-1.5 rounded-lg border text-xs text-left transition-colors duration-200",
                s.minRating === rating
                  ? "bg-primary/5 border-primary text-primary font-semibold"
                  : "border-border bg-card text-muted-foreground hover:bg-muted"
              )}
            >
              <span>{rating === 0 ? "All Ratings" : `${rating} & Above`}</span>
              {rating > 0 && (
                <span className="flex items-center gap-0.5 text-amber-500 font-semibold">
                  {rating} <Star className="h-3.5 w-3.5 fill-current" />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Placements percentage filter */}
      <div className="space-y-3 pt-2 border-t border-border/40">
        <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Award className="h-4 w-4 text-muted-foreground" />
          Placement Percentage
        </label>
        <div className="flex flex-col gap-1.5">
          {[0, 95, 90, 85].map((placement) => (
            <button
              key={placement}
              onClick={() => s.setMinPlacement(placement)}
              className={cn(
                "flex items-center justify-between px-3 py-1.5 rounded-lg border text-xs text-left transition-colors duration-200",
                s.minPlacement === placement
                  ? "bg-primary/5 border-primary text-primary font-semibold"
                  : "border-border bg-card text-muted-foreground hover:bg-muted"
              )}
            >
              <span>{placement === 0 ? "All Placements" : `${placement}% & Above`}</span>
              {placement > 0 && (
                <span className="font-semibold text-foreground">
                  {placement}%
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
