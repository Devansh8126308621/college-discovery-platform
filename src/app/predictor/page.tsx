"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Award, Compass, Search, Sparkles, AlertCircle, ShieldAlert, BadgeHelp, CheckCircle2, ChevronRight, MapPin } from "lucide-react";

import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { collegeService, PredictionResult } from "@/services/collegeService";
import { cn } from "@/lib/utils";

export default function PredictorPage() {
  const [exam, setExam] = useState("JEE Main");
  const [rank, setRank] = useState<number | "">("");
  const [submittedValues, setSubmittedValues] = useState<{ exam: string; rank: number } | null>(null);

  // TanStack Query for predictions (triggered when submittedValues changes)
  const { data: recommendations, isLoading, isError } = useQuery({
    queryKey: ["predictions", submittedValues?.exam, submittedValues?.rank],
    queryFn: () => {
      if (!submittedValues) return [];
      return collegeService.predictColleges(submittedValues.exam, submittedValues.rank);
    },
    enabled: !!submittedValues,
  });

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rank || rank <= 0) {
      alert("Please enter a valid rank greater than 0.");
      return;
    }
    setSubmittedValues({ exam, rank });
  };

  const getProbabilityBadge = (prob: "High" | "Medium" | "Low") => {
    const variants = {
      High: "bg-accent/10 border-accent/20 text-accent font-bold",
      Medium: "bg-secondary/10 border-secondary/20 text-secondary font-bold",
      Low: "bg-amber-500/10 border-amber-500/20 text-amber-600 font-bold",
    };
    const labels = {
      High: "Safe Option",
      Medium: "Target Option",
      Low: "Reach Option",
    };
    return (
      <Badge variant="outline" className={cn("text-xs font-semibold capitalize", variants[prob])}>
        {labels[prob]}
      </Badge>
    );
  };

  // Group stats for summary
  const safeCount = recommendations?.filter((r) => r.admissionProbability === "High").length || 0;
  const targetCount = recommendations?.filter((r) => r.admissionProbability === "Medium").length || 0;
  const reachCount = recommendations?.filter((r) => r.admissionProbability === "Low").length || 0;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 sm:px-6 lg:px-8 py-8 page-fade-in">
        
        {/* Page Header */}
        <div className="mb-8 space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight md:text-4xl text-foreground flex items-center gap-2">
            <Compass className="h-7 w-7 text-primary" />
            Admissions Predictor Tool
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl leading-relaxed">
            Enter your entrance exam score/rank below. Our algorithm matches your rank against last year's official admission cutoffs of 52 premier colleges to calculate your probability.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* LEFT: Inputs Form Card */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="border border-border/80 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                  <Sparkles className="h-4.5 w-4.5 text-primary" />
                  Predictor Settings
                </CardTitle>
                <CardDescription className="text-xs">
                  Fill in your entrance examination details.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePredict} className="space-y-4 text-xs sm:text-sm">
                  
                  {/* Select Exam */}
                  <div className="space-y-1.5">
                    <label className="font-semibold text-muted-foreground">Entrance Examination</label>
                    <select
                      value={exam}
                      onChange={(e) => setExam(e.target.value)}
                      className="w-full text-sm rounded-lg border border-input bg-card p-2.5 text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                    >
                      <option value="JEE Main">JEE Main (Engineering - B.Tech)</option>
                      <option value="CAT">CAT (Management - MBA)</option>
                      <option value="NEET">NEET (Medicine - MBBS)</option>
                      <option value="CLAT">CLAT (Law - BA LLB)</option>
                      <option value="GATE">GATE (M.Tech Postgraduate)</option>
                    </select>
                  </div>

                  {/* Input Rank */}
                  <div className="space-y-1.5">
                    <label className="font-semibold text-muted-foreground">Your Entrance Rank</label>
                    <div className="relative">
                      <Award className="absolute left-3 top-2.5 h-4.5 w-4.5 text-muted-foreground" />
                      <Input
                        type="number"
                        min="1"
                        required
                        placeholder="e.g. 2500"
                        value={rank}
                        onChange={(e) => setRank(e.target.value === "" ? "" : parseInt(e.target.value))}
                        className="pl-10 h-9.5 text-sm"
                      />
                    </div>
                    <span className="block text-[10px] text-muted-foreground leading-relaxed">
                      Enter your overall rank (All India Rank / General Category rank).
                    </span>
                  </div>

                  <Button type="submit" className="w-full font-bold h-10 mt-2">
                    Predict Admissions
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Helper Tips */}
            <Card className="bg-muted/40 border border-border/40 p-4 space-y-2">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="h-4 w-4 text-primary shrink-0" />
                How it works
              </h4>
              <ul className="list-disc pl-4 space-y-1.5 text-[11px] text-muted-foreground leading-relaxed font-medium">
                <li><strong className="text-foreground">Safe:</strong> Probability &gt; 85%. Your rank is well within safe thresholds.</li>
                <li><strong className="text-foreground">Target:</strong> Probability 50% - 85%. Highly competitive choice.</li>
                <li><strong className="text-foreground">Reach:</strong> Probability 20% - 50%. A stretch choice. Worth applying in spot rounds.</li>
              </ul>
            </Card>
          </div>

          {/* RIGHT: Results Display Panel */}
          <div className="lg:col-span-2 space-y-6">
            
            {isLoading ? (
              
              // LOADING STATE
              <Card className="p-8 text-center flex flex-col items-center justify-center border-dashed min-h-[300px]">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent mb-4" />
                <h3 className="font-bold text-lg text-foreground">Analyzing Cutoff Datasets...</h3>
                <p className="text-xs text-muted-foreground max-w-sm mt-1.5">
                  Scanning admission cutoffs, matching ranks, and generating probability metrics for {exam}...
                </p>
              </Card>
              
            ) : !submittedValues ? (
              
              // EMPTY STATE (Waiting for input)
              <Card className="p-12 text-center border-dashed flex flex-col items-center justify-center min-h-[350px]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-3">
                  <Compass className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg font-bold">Awaiting Prediction Parameters</CardTitle>
                <p className="text-xs text-muted-foreground max-w-xs mt-2 leading-relaxed">
                  Submit your exam parameters on the left to see matching college recommendations and admission chances.
                </p>
              </Card>
              
            ) : recommendations && recommendations.length === 0 ? (
              
              // ZERO MATCHING RESULTS
              <Card className="p-12 text-center border-dashed flex flex-col items-center justify-center min-h-[350px]">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10 text-destructive mb-3">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg font-bold text-foreground">No Matching Colleges Found</CardTitle>
                <p className="text-xs text-muted-foreground max-w-sm mt-2 leading-relaxed font-medium">
                  Your rank {submittedValues.rank.toLocaleString()} is above the cutoff values of colleges in our dataset for {submittedValues.exam}. Try another exam or enter a lower rank.
                </p>
              </Card>
              
            ) : (
              
              // RESULTS PANEL PRESENT
              <div className="space-y-6">
                
                {/* Predictions Summary Summary Card */}
                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 p-4 rounded-xl border border-border bg-card shadow-sm text-center items-center">
                  <div className="sm:border-r border-border/60 py-2 sm:text-left sm:pl-4">
                    <span className="block text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Analysis summary</span>
                    <span className="text-xl font-black text-foreground">{recommendations?.length} Matches</span>
                  </div>
                  <div className="sm:border-r border-border/60 py-1">
                    <span className="block text-[10px] text-muted-foreground uppercase font-bold">Safe Options</span>
                    <span className="text-lg font-bold text-accent">{safeCount}</span>
                  </div>
                  <div className="sm:border-r border-border/60 py-1">
                    <span className="block text-[10px] text-muted-foreground uppercase font-bold">Target Options</span>
                    <span className="text-lg font-bold text-secondary">{targetCount}</span>
                  </div>
                  <div className="py-1">
                    <span className="block text-[10px] text-muted-foreground uppercase font-bold">Reach Options</span>
                    <span className="text-lg font-bold text-amber-500">{reachCount}</span>
                  </div>
                </div>

                {/* Recommendations Grid Cards */}
                <div className="space-y-4">
                  {recommendations?.map((rec: PredictionResult, idx: number) => (
                    <Card key={idx} className="group hover:border-primary/40 hover:shadow-md transition-all duration-300">
                      <CardContent className="p-5 flex flex-col sm:flex-row items-center justify-between gap-6">
                        
                        {/* Left Info: match % gauge, college info */}
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                          
                          {/* Radial Match Gauge */}
                          <div className="relative flex items-center justify-center h-16 w-16 shrink-0 rounded-full bg-muted/60">
                            <span className="text-xs font-black text-foreground">{rec.matchPercentage}%</span>
                            {/* Radial border overlay */}
                            <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 36 36">
                              <path
                                className="text-muted-foreground/15"
                                strokeWidth="2.5"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                              <path
                                className={cn(
                                  rec.admissionProbability === "High" ? "text-accent" :
                                  rec.admissionProbability === "Medium" ? "text-secondary" : "text-amber-500"
                                )}
                                strokeDasharray={`${rec.matchPercentage}, 100`}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                stroke="currentColor"
                                fill="none"
                                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                              />
                            </svg>
                          </div>

                          {/* College Name & Details */}
                          <div className="space-y-1.5 flex-1">
                            <div className="flex items-center flex-wrap gap-2">
                              {getProbabilityBadge(rec.admissionProbability)}
                              <span className="text-[10px] text-muted-foreground font-semibold flex items-center"><MapPin className="h-3 w-3 mr-0.5" />{rec.college.location.city}</span>
                            </div>
                            <h3 className="font-bold text-sm sm:text-base text-foreground leading-snug">
                              {rec.college.name}
                            </h3>
                            <p className="text-[11px] text-muted-foreground leading-relaxed italic pr-2 font-medium">
                              "{rec.insight}"
                            </p>
                          </div>

                        </div>

                        {/* Right: CTA details */}
                        <div className="shrink-0 w-full sm:w-auto text-right">
                          <Link href={`/college/${rec.college.id}`}>
                            <Button size="sm" variant="outline" className="w-full sm:w-auto text-xs font-semibold group/btn">
                              View Details
                              <ChevronRight className="h-4 w-4 ml-1 transition-transform group-hover/btn:translate-x-0.5" />
                            </Button>
                          </Link>
                        </div>

                      </CardContent>
                    </Card>
                  ))}
                </div>

              </div>
            )}

          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
