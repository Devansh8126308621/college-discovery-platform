"use client";

import React, { useState } from "react";
import { Star, MapPin, Landmark, Award, Building, BookOpen, MessageSquare, ChevronRight, Check, Bookmark, GitCompare, Landmark as Bank, Heart, Plus } from "lucide-react";
import { College, Course, Review } from "@/mock-data/colleges";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useCompareStore } from "@/store/compareStore";
import { useSavedStore } from "@/store/savedStore";
import { cn, formatCurrency } from "@/lib/utils";

interface CollegeDetailClientProps {
  college: College;
}

type TabType = "overview" | "courses" | "placements" | "reviews";

export default function CollegeDetailClient({ college }: CollegeDetailClientProps) {
  const [activeTab, setActiveTab] = useState<TabType>("overview");
  const [courseSearch, setCourseSearch] = useState("");
  const [reviewsList, setReviewsList] = useState<Review[]>(college.reviews);
  const [showReviewModal, setShowReviewModal] = useState(false);
  
  // Custom Review Form State
  const [newReview, setNewReview] = useState({ name: "", rating: 5, title: "", content: "" });

  const { addToCompare, removeFromCompare, isInCompare } = useCompareStore();
  const { toggleSave, isSaved } = useSavedStore();

  const isCompared = isInCompare(college.id);
  const bookmarked = isSaved(college.id);

  const handleCompareToggle = () => {
    if (isCompared) {
      removeFromCompare(college.id);
    } else {
      const res = addToCompare(college);
      if (!res.success) alert(res.message);
    }
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReview.name || !newReview.title || !newReview.content) {
      alert("Please fill all review fields.");
      return;
    }
    const reviewToAdd: Review = {
      studentName: newReview.name,
      rating: newReview.rating,
      title: newReview.title,
      content: newReview.content,
      date: new Date().toISOString().split("T")[0],
    };
    setReviewsList([reviewToAdd, ...reviewsList]);
    setShowReviewModal(false);
    setNewReview({ name: "", rating: 5, title: "", content: "" });
  };

  // Filter courses based on search
  const filteredCourses = college.courses.filter((course) =>
    course.name.toLowerCase().includes(courseSearch.toLowerCase())
  );

  const initials = college.shortName
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  // Ratings calculation breakdown
  const totalReviews = reviewsList.length;
  const averageRating = (reviewsList.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1);
  
  const ratingCounts = [5, 4, 3, 2, 1].map((stars) => {
    const count = reviewsList.filter((r) => Math.round(r.rating) === stars).length;
    const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
    return { stars, count, percentage };
  });

  return (
    <div className="flex-1 w-full bg-background transition-colors duration-200">
      
      {/* 1. Hero Banner Component */}
      <section className={cn("relative w-full h-[220px] md:h-[300px] bg-gradient-to-r", college.bannerGradient)}>
        <div className="absolute inset-0 bg-black/10" />
      </section>

      {/* 2. College Metadata Bar */}
      <section className="relative container mx-auto px-4 sm:px-6 lg:px-8 pb-6 border-b border-border/40">
        
        {/* Floating Logo Initials */}
        <div className={cn(
          "absolute -top-12 left-4 md:left-8 flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-2xl bg-gradient-to-tr text-white text-2xl md:text-3xl font-extrabold shadow-xl ring-8 ring-background",
          college.logoGradient
        )}>
          {initials}
        </div>

        {/* Info Grid Layout */}
        <div className="pt-12 md:pt-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            
            {/* Accreditation details */}
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="primary">{college.stream}</Badge>
              <Badge variant="outline" className="bg-muted/50 border-border text-foreground/80 text-[10px] font-bold">
                {college.accreditation}
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground leading-tight">
              {college.name}
            </h1>

            <div className="flex flex-wrap items-center text-sm text-muted-foreground gap-y-2 gap-x-4">
              <span className="flex items-center"><MapPin className="h-4 w-4 mr-1 text-muted-foreground" /> {college.location.city}, {college.location.state}</span>
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-foreground">{averageRating}</span> ({totalReviews} Reviews)
              </span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex items-center gap-2 self-start md:self-auto w-full sm:w-auto">
            <Button
              variant="outline"
              size="icon"
              onClick={() => toggleSave(college.id)}
              className={cn("h-10 w-10 shrink-0", bookmarked && "border-accent text-accent bg-accent/5")}
              aria-label="Bookmark college"
            >
              <Bookmark className={cn("h-4 w-4", bookmarked && "fill-current")} />
            </Button>

            <Button
              variant={isCompared ? "secondary" : "outline"}
              onClick={handleCompareToggle}
              className="flex-1 sm:flex-initial text-xs h-10 gap-1.5 font-semibold"
            >
              {isCompared ? <Check className="h-4 w-4 text-primary" /> : <GitCompare className="h-4 w-4" />}
              {isCompared ? "In Compare" : "Add to Compare"}
            </Button>

            <Button className="flex-1 sm:flex-initial h-10 font-bold px-6" onClick={() => alert("Admission form initiated. Aura application gateway is opening.")}>
              Apply Now
            </Button>
          </div>
        </div>
      </section>

      {/* 3. Navigation Tabs */}
      <section className="bg-card/50 sticky top-16 z-20 border-b border-border/40 backdrop-blur-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-6 overflow-x-auto" aria-label="Tabs">
            {[
              { id: "overview", label: "Overview", icon: Building },
              { id: "courses", label: "Courses & Fees", icon: BookOpen },
              { id: "placements", label: "Placements", icon: Award },
              { id: "reviews", label: "Reviews", icon: MessageSquare },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as TabType)}
                  className={cn(
                    "flex items-center gap-1.5 py-4 border-b-2 text-sm font-semibold whitespace-nowrap transition-colors focus:outline-none",
                    activeTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </section>

      {/* 4. Tab Contents */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-200">
            <div className="lg:col-span-2 space-y-6">
              
              {/* Description Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">About the Institute</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {college.description}
                  </p>
                </CardContent>
              </Card>

              {/* Accreditations Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="flex items-center p-4 gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Building className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase font-bold">Accreditation</span>
                    <span className="font-semibold text-sm text-foreground">{college.accreditation}</span>
                  </div>
                </Card>

                <Card className="flex items-center p-4 gap-4">
                  <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Star className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-muted-foreground uppercase font-bold">Institute Rating</span>
                    <span className="font-semibold text-sm text-foreground">{averageRating} / 5.0 Rating</span>
                  </div>
                </Card>
              </div>

            </div>

            {/* Rankings Widget */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">National Rankings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {college.rankings.map((ranking, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2.5 border-b border-border/40 last:border-0 last:pb-0">
                      <div>
                        <span className="font-bold text-foreground text-sm">{ranking.agency}</span>
                        <span className="block text-xs text-muted-foreground">Year {ranking.year}</span>
                      </div>
                      <Badge variant="accent" className="text-sm px-3 py-1 font-bold">
                        Rank #{ranking.rank}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-primary">Admissions cutoff</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground">Cutoff requirements for primary entrance examinations:</p>
                  {college.admissionExams.map((ae, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-card/60 p-2.5 rounded-lg border border-border/40">
                      <span className="text-xs font-semibold text-foreground">{ae.exam}</span>
                      <span className="text-xs font-bold text-primary">Cutoff rank: {ae.cutoffRank.toLocaleString()}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* TAB 2: COURSES */}
        {activeTab === "courses" && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
              <h3 className="font-bold text-xl text-foreground self-start">Offered Courses ({filteredCourses.length})</h3>
              <div className="w-full sm:max-w-xs relative">
                <Input
                  type="text"
                  placeholder="Filter courses..."
                  value={courseSearch}
                  onChange={(e) => setCourseSearch(e.target.value)}
                  className="h-9 text-xs"
                />
              </div>
            </div>

            {/* Courses Table */}
            <div className="rounded-xl border border-border overflow-hidden bg-card">
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-muted/80 text-muted-foreground font-semibold border-b border-border text-xs uppercase tracking-wider">
                      <th className="p-4">Course Name</th>
                      <th className="p-4 text-center">Duration</th>
                      <th className="p-4 text-right">Annual Fees</th>
                      <th className="p-4 text-center">Available Seats</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {filteredCourses.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="text-center p-8 text-muted-foreground text-xs font-semibold">
                          No matching courses found.
                        </td>
                      </tr>
                    ) : (
                      filteredCourses.map((course, idx) => (
                        <tr key={idx} className="hover:bg-muted/30 transition-colors">
                          <td className="p-4 font-semibold text-foreground">{course.name}</td>
                          <td className="p-4 text-center text-muted-foreground">{course.duration}</td>
                          <td className="p-4 text-right font-bold text-foreground">{formatCurrency(course.fees)}</td>
                          <td className="p-4 text-center font-semibold text-muted-foreground">{course.seats} Seats</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PLACEMENTS */}
        {activeTab === "placements" && (
          <div className="space-y-8 animate-in fade-in duration-200">
            
            {/* Packages Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Average Package Metric */}
              <Card className="flex flex-col justify-between">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Average Salary Package</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-extrabold text-primary">{college.averagePackage} LPA</div>
                  
                  {/* Benchmarking Comparison */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-muted-foreground">
                      <span>Vs National Avg (4.5 LPA)</span>
                      <span className="text-primary font-bold">+{(college.averagePackage - 4.5).toFixed(1)} LPA</span>
                    </div>
                    <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                      <div className="bg-primary h-2 rounded-full" style={{ width: `${Math.min((college.averagePackage / 25) * 100, 100)}%` }} />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Highest Package Metric */}
              <Card className="flex flex-col justify-between">
                <CardHeader>
                  <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Highest Salary Package</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-4xl font-extrabold text-accent">{college.highestPackage} LPA</div>
                  
                  {/* Scale comparison */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-medium text-muted-foreground">
                      <span>Placement Ratio</span>
                      <span className="text-accent font-bold">{college.placementPercent}% Placement</span>
                    </div>
                    <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                      <div className="bg-accent h-2 rounded-full" style={{ width: `${college.placementPercent}%` }} />
                    </div>
                  </div>
                </CardContent>
              </Card>

            </div>

            {/* Recruiters Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Top Recruiting Partners</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-4 items-center">
                  {college.recruiters.map((recruiter, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-5 py-3 rounded-xl border border-border/80 bg-muted/40 font-bold text-foreground/80 hover:bg-muted transition-colors text-sm"
                    >
                      <Building className="h-4.5 w-4.5 text-muted-foreground shrink-0" />
                      {recruiter}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        )}

        {/* TAB 4: REVIEWS */}
        {activeTab === "reviews" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-in fade-in duration-200">
            
            {/* Reviews summary */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">Rating Breakdown</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  
                  {/* Giant average score */}
                  <div className="flex items-center gap-3">
                    <span className="text-5xl font-extrabold text-foreground">{averageRating}</span>
                    <div className="space-y-0.5">
                      <div className="flex text-amber-500">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={cn("h-5 w-5 fill-current", i < Math.round(parseFloat(averageRating)) ? "text-amber-500" : "text-muted")} />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">Based on {totalReviews} reviews</span>
                    </div>
                  </div>

                  {/* Horizontal breakdown bars */}
                  <div className="space-y-2 pt-4 border-t border-border/40">
                    {ratingCounts.map((rc) => (
                      <div key={rc.stars} className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="w-3 text-right">{rc.stars}</span>
                        <Star className="h-3.5 w-3.5 text-muted shrink-0" />
                        <div className="flex-1 bg-muted h-2 rounded-full overflow-hidden">
                          <div className="bg-amber-400 h-2 rounded-full" style={{ width: `${rc.percentage}%` }} />
                        </div>
                        <span className="w-8 text-right font-medium">{rc.count}</span>
                      </div>
                    ))}
                  </div>

                  <Button onClick={() => setShowReviewModal(true)} className="w-full mt-4 font-semibold gap-1">
                    <Plus className="h-4 w-4" /> Write a Review
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Student Reviews List */}
            <div className="lg:col-span-2 space-y-6">
              <h3 className="font-bold text-xl text-foreground">Student Testimonials ({reviewsList.length})</h3>
              
              <div className="space-y-4">
                {reviewsList.map((review, idx) => (
                  <Card key={idx} className="hover:border-border/80 transition-colors">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-base text-foreground leading-snug">{review.title}</h4>
                          <span className="text-xs text-muted-foreground">
                            By {review.studentName} on {review.date}
                          </span>
                        </div>
                        <Badge variant="accent" className="flex items-center gap-0.5">
                          {review.rating} <Star className="h-3 w-3 fill-current" />
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                        {review.content}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Review Dialog modal popup */}
      {showReviewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-background border border-border rounded-xl shadow-2xl w-full max-w-md p-6 relative animate-in zoom-in-95 duration-200">
            <h3 className="font-bold text-lg text-foreground mb-4">Write a Student Review</h3>
            
            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs sm:text-sm">
              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Your Name</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Rahul Verma"
                  value={newReview.name}
                  onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Star Rating</label>
                <select
                  value={newReview.rating}
                  onChange={(e) => setNewReview({ ...newReview, rating: parseInt(e.target.value) })}
                  className="w-full rounded-lg border border-input bg-card p-2 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars {r === 5 ? "(Excellent)" : r === 3 ? "(Average)" : ""}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Review Title</label>
                <Input
                  type="text"
                  required
                  placeholder="e.g. Excellent college for placements"
                  value={newReview.title}
                  onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-muted-foreground">Detailed Review</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Write your campus experience, academic reviews, placement, hostelflife details here..."
                  value={newReview.content}
                  onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
                  className="w-full rounded-lg border border-input bg-card p-3 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring text-xs sm:text-sm"
                />
              </div>

              <div className="flex gap-2 justify-end pt-3">
                <Button variant="outline" type="button" onClick={() => setShowReviewModal(false)}>
                  Cancel
                </Button>
                <Button type="submit">Submit Review</Button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
