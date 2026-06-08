"use client";

import Link from "next/link";
import { X, GitCompare, Trash2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCompareStore } from "@/store/compareStore";
import { cn } from "@/lib/utils";

export default function CompareDrawer() {
  const { compareList, removeFromCompare, clearCompare } = useCompareStore();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4 animate-in slide-in-from-bottom duration-300">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-xl border border-border/80 bg-background/95 shadow-xl shadow-foreground/5 backdrop-blur-md">
        
        {/* College Thumbnails */}
        <div className="flex items-center gap-3 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
          <div className="flex items-center justify-center h-8 w-8 rounded-lg bg-primary/10 text-primary shrink-0">
            <GitCompare className="h-4 w-4" />
          </div>
          <span className="text-xs font-semibold text-muted-foreground mr-1 uppercase tracking-wider shrink-0">Compare ({compareList.length}/3):</span>
          
          <div className="flex items-center gap-2">
            {compareList.map((college) => (
              <div
                key={college.id}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted border border-border/50 text-xs font-medium"
              >
                {/* Logo Gradient indicator */}
                <span className={cn("h-2 w-2 rounded-full bg-gradient-to-r shrink-0", college.logoGradient)} />
                <span className="truncate max-w-[100px] sm:max-w-[120px]">{college.shortName}</span>
                <button
                  onClick={() => removeFromCompare(college.id)}
                  className="hover:text-destructive text-muted-foreground transition-colors p-0.5"
                  aria-label={`Remove ${college.shortName} from comparison`}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0 justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={clearCompare}
            className="text-xs text-muted-foreground hover:text-destructive h-9 px-3"
          >
            <Trash2 className="h-3.5 w-3.5 mr-1" />
            Clear
          </Button>

          <Link href="/compare" className="w-full sm:w-auto">
            <Button size="sm" className="w-full text-xs h-9 px-4 font-semibold">
              Compare Now
              <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

      </div>
    </div>
  );
}
