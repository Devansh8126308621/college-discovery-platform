import { create } from "zustand";

export interface FilterState {
  searchQuery: string;
  stream: string; // "All" or a specific stream
  city: string; // "All" or specific
  state: string; // "All" or specific
  minRating: number;
  minPlacement: number;
  feeRange: [number, number]; // [min, max]
  sortBy: string; // "rating-desc", "fees-asc", "fees-desc", "placement-desc"
  page: number;
  itemsPerPage: number;

  // Setters
  setSearchQuery: (query: string) => void;
  setStream: (stream: string) => void;
  setCity: (city: string) => void;
  setState: (state: string) => void;
  setMinRating: (rating: number) => void;
  setMinPlacement: (percent: number) => void;
  setFeeRange: (range: [number, number]) => void;
  setSortBy: (sort: string) => void;
  setPage: (page: number) => void;
  resetFilters: () => void;
  
  // Helpers to check if any filters are active
  isFilterActive: () => boolean;
}

const initialFilters = {
  searchQuery: "",
  stream: "All",
  city: "All",
  state: "All",
  minRating: 0,
  minPlacement: 0,
  feeRange: [0, 1500000] as [number, number],
  sortBy: "rating-desc",
  page: 1,
  itemsPerPage: 9,
};

export const useFilterStore = create<FilterState>((set, get) => ({
  ...initialFilters,

  setSearchQuery: (query) => set({ searchQuery: query, page: 1 }),
  setStream: (stream) => set({ stream, page: 1 }),
  setCity: (city) => set({ city, page: 1 }),
  setState: (state) => set({ state, page: 1 }),
  setMinRating: (minRating) => set({ minRating, page: 1 }),
  setMinPlacement: (minPlacement) => set({ minPlacement, page: 1 }),
  setFeeRange: (feeRange) => set({ feeRange, page: 1 }),
  setSortBy: (sortBy) => set({ sortBy, page: 1 }),
  setPage: (page) => set({ page }),
  resetFilters: () => set({ ...initialFilters }),

  isFilterActive: () => {
    const s = get();
    return (
      s.stream !== "All" ||
      s.city !== "All" ||
      s.state !== "All" ||
      s.minRating > 0 ||
      s.minPlacement > 0 ||
      s.feeRange[0] > 0 ||
      s.feeRange[1] < 1500000
    );
  },
}));
