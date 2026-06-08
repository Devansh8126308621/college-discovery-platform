import { SearchX, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export default function EmptyState({
  title = "No Colleges Found",
  description = "Try adjusting your search queries or clearing active filters to see available colleges.",
  onReset,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 border border-dashed border-border/80 rounded-xl bg-card transition-all animate-fade-in">
      <div className="flex items-center justify-center h-14 w-14 rounded-full bg-primary/10 text-primary mb-4">
        <SearchX className="h-7 w-7" />
      </div>
      <h3 className="text-xl font-bold tracking-tight text-foreground">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mt-2 leading-relaxed">
        {description}
      </p>
      {onReset && (
        <Button onClick={onReset} variant="outline" className="mt-6 font-semibold">
          <RotateCcw className="h-4 w-4 mr-2" />
          Clear All Filters
        </Button>
      )}
    </div>
  );
}
