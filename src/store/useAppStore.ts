/**
 * Zustand: gender, checkbox selections per filter group, open filter panel id, letter, search, sort.
 */

import { create } from 'zustand';
import { defaultCategorySelections } from '../data/petData';
import type { GenderFilter, LetterFilter, SortOrder } from '../types';

type AppState = {
  genderFilter: GenderFilter;
  categorySelections: Record<string, string[]>;
  openFilterGroupId: string | null;
  activeLetter: LetterFilter;
  nameBrowseStarted: boolean;
  selectedPetId: string | null;
  search: string;
  sortOrder: SortOrder;
  expandedId: string | null;
  setGenderFilter: (g: GenderFilter) => void;
  toggleCategoryInGroup: (groupId: string, categoryId: string) => void;
  setOpenFilterGroupId: (id: string | null) => void;
  toggleOpenFilterGroup: (groupId: string) => void;
  selectLetterForBrowse: (letter: string) => void;
  setSelectedPetId: (id: string | null) => void;
  setSearch: (q: string) => void;
  toggleSortOrder: () => void;
  setExpandedId: (id: string | null) => void;
  resetFilters: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  genderFilter: 'male',
  categorySelections: defaultCategorySelections(),
  openFilterGroupId: null,
  activeLetter: 'A',
  nameBrowseStarted: false,
  selectedPetId: null,
  search: '',
  sortOrder: 'asc',
  expandedId: null,
  setGenderFilter: (genderFilter) => set({ genderFilter }),
  toggleCategoryInGroup: (groupId, categoryId) =>
    set((s) => {
      const cur = s.categorySelections[groupId] ?? [];
      const next = cur.includes(categoryId)
        ? cur.filter((id) => id !== categoryId)
        : [...cur, categoryId];
      return {
        categorySelections: { ...s.categorySelections, [groupId]: next },
      };
    }),
  setOpenFilterGroupId: (openFilterGroupId) => set({ openFilterGroupId }),
  toggleOpenFilterGroup: (groupId) =>
    set((s) => ({
      openFilterGroupId:
        s.openFilterGroupId === groupId ? null : groupId,
    })),
  selectLetterForBrowse: (letter) =>
    set({
      activeLetter: letter,
      nameBrowseStarted: true,
      selectedPetId: null,
    }),
  setSelectedPetId: (selectedPetId) => set({ selectedPetId }),
  setSearch: (search) => set({ search }),
  toggleSortOrder: () =>
    set((s) => ({ sortOrder: s.sortOrder === 'asc' ? 'desc' : 'asc' })),
  setExpandedId: (expandedId) => set({ expandedId }),
  resetFilters: () =>
    set({
      categorySelections: defaultCategorySelections(),
      openFilterGroupId: null,
      activeLetter: 'A',
      nameBrowseStarted: false,
      selectedPetId: null,
      search: '',
      sortOrder: 'asc',
      expandedId: null,
    }),
}));
