"use client";

import Link from "next/link";
import { Star, MapPin, Landmark, Award, GitCompare, Bookmark, Check, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { College } from "@/mock-data/colleges";
import { useCompareStore } from "@/store/compareStore";
import { useSavedStore } from "@/store/savedStore";
import { cn, formatCurrency } from "@/lib/utils";

interface CollegeCardProps {
  college: College;
}

export default function CollegeCard({ college }: CollegeCardProps) {
  const { addToCompare, removeFromCompare, isInCompare } = useCompareStore();
  const { toggleSave, isSaved } = useSavedStore();

  const isCompared = isInCompare(college.id);
  const bookmarked = isSaved(college.id);

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isCompared) {
      removeFromCompare(college.id);
    } else {
      const res = addToCompare(college);
      if (!res.success) {
        alert(res.message); // Simple alert fallback, or could use a toast
      }
    }
  };

  const handleSaveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSave(college.id);
  };

  // Get first letters of short name for a high-quality placeholder logo
  const initials = college.shortName
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <Card className="group flex flex-col h-full overflow-hidden hover:shadow-md hover:border-primary/30 transition-all duration-300">
      
      {/* Banner / Stream Header */}
      <div className={cn("h-24 w-full bg-gradient-to-r relative shrink-0", college.bannerGradient)}>
        <div className="absolute top-3 right-3 z-10 flex gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleSaveClick}
            className={cn(
              "h-8 w-8 rounded-full bg-background/20 hover:bg-background/40 text-white backdrop-blur-sm transition-colors",
              bookmarked && "text-accent fill-accent hover:text-accent"
            )}
            aria-label="Bookmark college"
          >
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>
        
        {/* Stream Badge */}
        <Badge variant="outline" className="absolute bottom-3 left-3 bg-background/25 hover:bg-background/25 text-white border-white/20 backdrop-blur-sm font-semibold capitalize">
          {college.stream}
        </Badge>
      </div>

      {/* College Logo & Basic Info */}
      <CardHeader className="relative pt-8 pb-3 shrink-0">
        
        {/* Logo Avatar floating over banner */}
        <div className={cn(
          "absolute -top-8 left-6 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr text-white text-lg font-bold shadow-md ring-4 ring-background",
          college.logoGradient
        )}>
          {initials}
        </div>

        <div className="space-y-1">
          <Link href={`/college/${college.id}`} className="hover:text-primary transition-colors focus-visible:outline-none">
            <h3 className="font-bold text-lg leading-snug tracking-tight text-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {college.name}
            </h3>
          </Link>
          <div className="flex items-center text-xs text-muted-foreground gap-1">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            <span>{college.location.city}, {college.location.state}</span>
          </div>
        </div>
      </CardHeader>

      {/* Core Attributes */}
      <CardContent className="flex-1 space-y-4 pb-4">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-lg bg-muted/40 border border-border/40 text-center text-xs">
          <div>
            <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Annual Fee</span>
            <span className="font-semibold text-foreground text-sm">{formatCurrency(college.fees)}</span>
          </div>
          <div>
            <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Rating</span>
            <span className="font-semibold text-foreground text-sm flex items-center justify-center gap-0.5">
              {college.rating} <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            </span>
          </div>
          <div>
            <span className="block text-[10px] text-muted-foreground uppercase tracking-wider">Placements</span>
            <span className="font-semibold text-foreground text-sm">{college.placementPercent}%</span>
          </div>
        </div>

        {/* Highlight Package details */}
        <div className="flex justify-between items-center text-sm border-b border-border/40 pb-2">
          <span className="text-muted-foreground flex items-center gap-1"><Landmark className="h-4 w-4" /> Average Pkg</span>
          <span className="font-bold text-foreground">{college.averagePackage} LPA</span>
        </div>

        {/* Tag chips */}
        <div className="flex flex-wrap gap-1">
          {college.tags.slice(0, 3).map((tag, idx) => (
            <Badge key={idx} variant="outline" className="text-[10px] font-semibold text-muted-foreground border-border bg-muted/20">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      {/* Card Actions */}
      <CardFooter className="flex gap-2">
        <Button
          variant={isCompared ? "secondary" : "outline"}
          size="sm"
          onClick={handleCompareClick}
          className="flex-1 text-xs"
        >
          {isCompared ? (
            <>
              <Check className="h-3.5 w-3.5 mr-1 text-primary" />
              Compared
            </>
          ) : (
            <>
              <GitCompare className="h-3.5 w-3.5 mr-1" />
              Compare
            </>
          )}
        </Button>
        <Link href={`/college/${college.id}`} className="flex-1">
          <Button size="sm" className="w-full text-xs font-semibold group/btn">
            View Details
            <ArrowRight className="h-3.5 w-3.5 ml-1.5 transition-transform group-hover/btn:translate-x-1" />
          </Button>
        </Link>
      </CardFooter>

    </Card>
  );
}
