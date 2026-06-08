import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

export default function SkeletonLoader() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, idx) => (
        <Card key={idx} className="flex flex-col h-full overflow-hidden animate-pulse">
          {/* Banner shimmer */}
          <div className="h-24 w-full bg-muted/60" />
          
          <CardHeader className="relative pt-8 pb-3">
            {/* Logo shimmer */}
            <div className="absolute -top-8 left-6 h-14 w-14 rounded-xl bg-muted ring-4 ring-background" />
            <div className="h-5 bg-muted rounded w-3/4 mb-2" />
            <div className="h-4 bg-muted rounded w-1/2" />
          </CardHeader>
          
          <CardContent className="flex-1 space-y-4 pb-4">
            <div className="grid grid-cols-3 gap-2 py-3 px-3 rounded-lg bg-muted/40 border border-border/40">
              <div className="h-8 bg-muted rounded" />
              <div className="h-8 bg-muted rounded" />
              <div className="h-8 bg-muted rounded" />
            </div>
            
            <div className="flex justify-between items-center pb-2">
              <div className="h-4 bg-muted rounded w-1/3" />
              <div className="h-4 bg-muted rounded w-1/4" />
            </div>
            
            <div className="flex gap-1.5 pt-2">
              <div className="h-5 bg-muted rounded w-16" />
              <div className="h-5 bg-muted rounded w-20" />
              <div className="h-5 bg-muted rounded w-14" />
            </div>
          </CardContent>
          
          <CardFooter className="flex gap-2">
            <div className="h-9 bg-muted rounded flex-1" />
            <div className="h-9 bg-muted rounded flex-1" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
