import { College, COLLEGES } from "@/mock-data/colleges";

export interface FetchCollegesParams {
  searchQuery?: string;
  stream?: string;
  city?: string;
  state?: string;
  minRating?: number;
  minPlacement?: number;
  feeRange?: [number, number];
  sortBy?: string;
  page?: number;
  itemsPerPage?: number;
}

export interface FetchCollegesResult {
  colleges: College[];
  total: number;
  totalPages: number;
  currentPage: number;
}

export interface PredictionResult {
  college: College;
  matchPercentage: number; // 0 to 100
  admissionProbability: "High" | "Medium" | "Low";
  insight: string;
}

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const collegeService = {
  async fetchColleges(params: FetchCollegesParams): Promise<FetchCollegesResult> {
    await delay(400); // Simulate network latency

    let list = [...COLLEGES];

    // Search query
    if (params.searchQuery) {
      const q = params.searchQuery.toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortName.toLowerCase().includes(q) ||
          c.location.city.toLowerCase().includes(q) ||
          c.location.state.toLowerCase().includes(q) ||
          c.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // Stream filter
    if (params.stream && params.stream !== "All") {
      list = list.filter((c) => c.stream === params.stream);
    }

    // City filter
    if (params.city && params.city !== "All") {
      list = list.filter((c) => c.location.city === params.city);
    }

    // State filter
    if (params.state && params.state !== "All") {
      list = list.filter((c) => c.location.state === params.state);
    }

    // Rating filter
    if (params.minRating && params.minRating > 0) {
      list = list.filter((c) => c.rating >= (params.minRating || 0));
    }

    // Placement filter
    if (params.minPlacement && params.minPlacement > 0) {
      list = list.filter((c) => c.placementPercent >= (params.minPlacement || 0));
    }

    // Fee range filter
    if (params.feeRange) {
      const [min, max] = params.feeRange;
      list = list.filter((c) => c.fees >= min && c.fees <= max);
    }

    // Sorting
    if (params.sortBy) {
      if (params.sortBy === "rating-desc") {
        list.sort((a, b) => b.rating - a.rating);
      } else if (params.sortBy === "fees-asc") {
        list.sort((a, b) => a.fees - b.fees);
      } else if (params.sortBy === "fees-desc") {
        list.sort((a, b) => b.fees - a.fees);
      } else if (params.sortBy === "placement-desc") {
        list.sort((a, b) => b.placementPercent - a.placementPercent);
      } else if (params.sortBy === "packages-desc") {
        list.sort((a, b) => b.averagePackage - a.averagePackage);
      }
    }

    // Pagination
    const page = params.page || 1;
    const itemsPerPage = params.itemsPerPage || 9;
    const total = list.length;
    const totalPages = Math.ceil(total / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const paginatedList = list.slice(startIndex, startIndex + itemsPerPage);

    return {
      colleges: paginatedList,
      total,
      totalPages,
      currentPage: page,
    };
  },

  async fetchCollegeById(id: string): Promise<College | null> {
    await delay(300);
    const college = COLLEGES.find((c) => c.id === id);
    return college || null;
  },

  async fetchUniqueLocations(): Promise<{ cities: string[]; states: string[] }> {
    await delay(100);
    const cities = Array.from(new Set(COLLEGES.map((c) => c.location.city))).sort();
    const states = Array.from(new Set(COLLEGES.map((c) => c.location.state))).sort();
    return { cities, states };
  },

  async predictColleges(exam: string, rank: number): Promise<PredictionResult[]> {
    await delay(600); // Intentionally longer to make the search feel "intelligent"

    const results: PredictionResult[] = [];

    for (const college of COLLEGES) {
      // Find matching exam for the college
      const matchExam = college.admissionExams.find((ae) => ae.exam === exam);
      if (!matchExam) continue;

      const cutoff = matchExam.cutoffRank;
      
      // Calculate match percentage and probability
      // If student rank is less than or equal to cutoff rank, they have a good chance.
      let probability: "High" | "Medium" | "Low";
      let matchPercentage = 0;
      let insight = "";

      if (rank <= cutoff * 0.6) {
        probability = "High";
        // Calculate dynamic match % up to 99%
        matchPercentage = Math.round(90 + (10 * (cutoff * 0.6 - rank)) / (cutoff * 0.6));
        if (matchPercentage > 99) matchPercentage = 99;
        insight = `Your rank ${rank.toLocaleString()} is significantly stronger than last year's cutoff of ${cutoff.toLocaleString()}. Admission is highly probable.`;
      } else if (rank <= cutoff) {
        probability = "Medium";
        matchPercentage = Math.round(65 + (25 * (cutoff - rank)) / (cutoff * 0.4));
        insight = `Your rank ${rank.toLocaleString()} is within last year's cutoff threshold (${cutoff.toLocaleString()}). A competitive option.`;
      } else if (rank <= cutoff * 1.3) {
        probability = "Low";
        matchPercentage = Math.round(30 + (35 * (cutoff * 1.3 - rank)) / (cutoff * 0.3));
        insight = `Your rank is slightly above last year's cutoff of ${cutoff.toLocaleString()}. Possible via spot rounds or sliding branch choices.`;
      } else {
        // Cutoff too high
        continue;
      }

      results.push({
        college,
        matchPercentage,
        admissionProbability: probability,
        insight,
      });
    }

    // Sort results by match percentage descending
    return results.sort((a, b) => b.matchPercentage - a.matchPercentage);
  },
};
