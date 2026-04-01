/**
 * Pure helpers: letter, gender M/F, multi-select category groups (OR within group), sort.
 */

import type { GenderFilter, LetterFilter, PetName, SortOrder } from '../types';

const NFKC = (s: string) => s.normalize('NFKC');

export function firstLetter(name: string): string {
  const t = NFKC(name.trim()).toUpperCase();
  if (t.startsWith('Ñ') || t.startsWith('Ñ')) return 'Ñ';
  return t.charAt(0) || '';
}

export function genderLabel(codes: ('M' | 'F')[]): string {
  const m = codes.includes('M');
  const f = codes.includes('F');
  if (m && f) return 'Both';
  if (m) return 'Male';
  return 'Female';
}

export function matchesGender(name: PetName, filter: GenderFilter): boolean {
  if (filter === 'both') return true;
  if (filter === 'male') return name.genderCodes.includes('M');
  return name.genderCodes.includes('F');
}

export function matchesFilterGroupIds(
  name: PetName,
  selectedCategoryIds: string[]
): boolean {
  if (selectedCategoryIds.length === 0) return true;
  return selectedCategoryIds.some((cid) => name.categoryIds.includes(cid));
}

export function matchesLetter(name: PetName, letter: LetterFilter): boolean {
  if (letter === 'all') return true;
  return firstLetter(name.name) === letter;
}

export function matchesSearch(name: PetName, query: string): boolean {
  const q = NFKC(query.trim()).toLowerCase();
  if (!q) return true;
  return NFKC(name.name).toLowerCase().includes(q);
}

export function sortNames(names: PetName[], order: SortOrder): PetName[] {
  return [...names].sort((a, b) => {
    const cmp = NFKC(a.name).localeCompare(NFKC(b.name), undefined, {
      sensitivity: 'base',
    });
    return order === 'asc' ? cmp : -cmp;
  });
}

export function filterPetNames(
  source: PetName[],
  opts: {
    gender: GenderFilter;
    categorySelections: Record<string, string[]>;
    filterGroupIds: string[];
    letter: LetterFilter;
    search: string;
    sortOrder: SortOrder;
  }
): PetName[] {
  let list = source.filter((n) => {
    if (!matchesGender(n, opts.gender)) return false;
    for (const gid of opts.filterGroupIds) {
      const sel = opts.categorySelections[gid] ?? [];
      if (!matchesFilterGroupIds(n, sel)) return false;
    }
    if (!matchesLetter(n, opts.letter)) return false;
    if (!matchesSearch(n, opts.search)) return false;
    return true;
  });
  return sortNames(list, opts.sortOrder);
}
