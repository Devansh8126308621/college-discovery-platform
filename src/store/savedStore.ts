import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SavedState {
  savedColleges: string[]; // college IDs
  toggleSave: (collegeId: string) => void;
  isSaved: (collegeId: string) => boolean;
}

export const useSavedStore = create<SavedState>()(
  persist(
    (set, get) => ({
      savedColleges: [],
      toggleSave: (collegeId) => {
        const list = get().savedColleges;
        if (list.includes(collegeId)) {
          set({ savedColleges: list.filter((id) => id !== collegeId) });
        } else {
          set({ savedColleges: [...list, collegeId] });
        }
      },
      isSaved: (collegeId) => {
        return get().savedColleges.includes(collegeId);
      },
    }),
    {
      name: "college-saved-store",
    }
  )
);
