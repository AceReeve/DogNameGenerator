/**
 * UI types for JSON-backed pet names (names.json + categories.json + letters.json).
 */

export type GenderCode = 'M' | 'F';

export type GenderFilter = 'male' | 'female' | 'both';

export type SortOrder = 'asc' | 'desc';

export type PetName = {
  id: string;
  name: string;
  definitionHtml: string;
  genderCodes: GenderCode[];
  categoryIds: string[];
};

export type FilterGroup = {
  id: string;
  label: string;
  categoryIds: string[];
};

export type CategoryRecord = {
  id: string;
  name: string;
  description: string | null;
};

export type LetterFilter = 'all' | string;

export type AlphabetSelection = string | null;
