/**
 * Loads requirement JSON: names, categories (incl. descriptions), and letters.
 */

import type { CategoryRecord, FilterGroup, GenderCode, PetName } from '../types';
import namesRoot from './names.json';
import categoriesRoot from './categories.json';
import lettersRoot from './letters.json';

type NameRow = {
  id: string;
  title: string;
  definition: string;
  gender: string[];
  categories: string[];
};

type CategoriesFile = {
  data: CategoryRecord[];
  filterGroups: FilterGroup[];
};

type LettersFile = { data: string[] };

const namesFile = namesRoot as { data: NameRow[] };
const categoriesFile = categoriesRoot as CategoriesFile;
const lettersFile = lettersRoot as LettersFile;

function asGenderCodes(raw: string[]): GenderCode[] {
  const out: GenderCode[] = [];
  for (const g of raw) {
    if (g === 'M' || g === 'F') out.push(g);
  }
  return out;
}

export const filterGroups: FilterGroup[] = categoriesFile.filterGroups;

export const filterGroupIds: string[] = filterGroups.map((g) => g.id);

export const alphabetLetters: string[] = lettersFile.data;

export const categoryNameById: Record<string, string> = Object.fromEntries(
  categoriesFile.data.map((c) => [c.id, c.name])
);

export const categoryById: Record<string, CategoryRecord> = Object.fromEntries(
  categoriesFile.data.map((c) => [c.id, c])
);

export const petNames: PetName[] = namesFile.data.map((row) => ({
  id: row.id,
  name: row.title,
  definitionHtml: row.definition,
  genderCodes: asGenderCodes(row.gender),
  categoryIds: row.categories,
}));

export function defaultCategorySelections(): Record<string, string[]> {
  return Object.fromEntries(filterGroups.map((g) => [g.id, [] as string[]]));
}
