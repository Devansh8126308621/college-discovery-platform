import { create } from "zustand";
import { persist } from "zustand/middleware";
import { College } from "@/mock-data/colleges";

interface CompareState {
  compareList: College[];
  addToCompare: (college: College) => { success: boolean; message: string };
  removeFromCompare: (collegeId: string) => void;
  clearCompare: () => void;
  isInCompare: (collegeId: string) => boolean;
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      compareList: [],
      addToCompare: (college) => {
        const list = get().compareList;
        if (list.some((item) => item.id === college.id)) {
          return { success: false, message: `${college.shortName} is already in the comparison list.` };
        }
        if (list.length >= 3) {
          return { success: false, message: "You can compare a maximum of 3 colleges." };
        }
        set({ compareList: [...list, college] });
        return { success: true, message: `${college.shortName} added to comparison.` };
      },
      removeFromCompare: (collegeId) => {
        set({ compareList: get().compareList.filter((item) => item.id !== collegeId) });
      },
      clearCompare: () => {
        set({ compareList: [] });
      },
      isInCompare: (collegeId) => {
        return get().compareList.some((item) => item.id === collegeId);
      },
    }),
    {
      name: "college-compare-store",
    }
  )
);
