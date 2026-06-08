import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-card py-12 md:py-16 text-card-foreground transition-colors duration-200 mt-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo and Brand tagline */}
          <div className="flex flex-col space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-secondary">
                <Sparkles className="h-4.5 w-4.5 text-white" />
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Aura
              </span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
              Empowering students to discover, compare, and match with their dream academic institutions across India.
            </p>
          </div>

          {/* Explore Links */}
          <div className="flex flex-col space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/search?stream=Engineering" className="hover:text-primary transition-colors">
                  Engineering Colleges
                </Link>
              </li>
              <li>
                <Link href="/search?stream=Management" className="hover:text-primary transition-colors">
                  Business Schools
                </Link>
              </li>
              <li>
                <Link href="/search?stream=Medicine" className="hover:text-primary transition-colors">
                  Medical Institutes
                </Link>
              </li>
              <li>
                <Link href="/search?stream=Law" className="hover:text-primary transition-colors">
                  Law Universities
                </Link>
              </li>
            </ul>
          </div>

          {/* Tools Links */}
          <div className="flex flex-col space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/predictor" className="hover:text-primary transition-colors">
                  Cutoff Predictor
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-primary transition-colors">
                  College Comparison Grid
                </Link>
              </li>
              <li>
                <Link href="/search" className="hover:text-primary transition-colors">
                  Advanced Filtering
                </Link>
              </li>
              <li>
                <Link href="/search?saved=true" className="hover:text-primary transition-colors">
                  Saved Bookmarks
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Stats */}
          <div className="flex flex-col space-y-3">
            <h4 className="text-sm font-semibold tracking-wider text-foreground uppercase">Data Analytics</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex justify-between">
                <span>Total Colleges:</span>
                <span className="font-semibold text-foreground">50+ Verified</span>
              </li>
              <li className="flex justify-between">
                <span>Active Courses:</span>
                <span className="font-semibold text-foreground">200+ Streams</span>
              </li>
              <li className="flex justify-between">
                <span>Cutoff Exams:</span>
                <span className="font-semibold text-foreground">JEE, CAT, NEET, CLAT</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/40 flex flex-col sm:flex-row items-center justify-between text-xs text-muted-foreground gap-4">
          <p>© {new Date().getFullYear()} Aura Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart className="h-3 w-3 text-red-500 fill-current animate-pulse" /> for future leaders.
          </p>
        </div>
      </div>
    </footer>
  );
}
