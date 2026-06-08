import { notFound } from "next/navigation";
import { Metadata } from "next";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import CollegeDetailClient from "@/components/college/CollegeDetailClient";
import { collegeService } from "@/services/collegeService";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const college = await collegeService.fetchCollegeById(id);
  if (!college) {
    return {
      title: "College Not Found | Aura Discovery Platform",
    };
  }
  return {
    title: `${college.name} - Rankings, Placements, Fees | Aura`,
    description: `Explore academic details, placements averages, courses fee tables, and reviews for ${college.name} located in ${college.location.city}, ${college.location.state}.`,
  };
}

export default async function CollegeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const college = await collegeService.fetchCollegeById(id);
  
  if (!college) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-1 w-full flex flex-col">
        <CollegeDetailClient college={college} />
      </main>
      <Footer />
    </div>
  );
}
