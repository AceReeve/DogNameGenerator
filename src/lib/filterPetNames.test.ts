/**
 * Unit tests for JSON-shaped pet rows: letters, gender M/F, multi-select category groups, search, sort.
 */

import { describe, expect, it } from 'vitest';
import {
  filterPetNames,
  firstLetter,
  genderLabel,
  matchesGender,
} from './filterPetNames';
import type { PetName } from '../types';

const sample: PetName[] = [
  {
    id: '1',
    name: 'Zara',
    definitionHtml: '<p>Test</p>',
    genderCodes: ['F'],
    categoryIds: ['c1', 'c2'],
  },
  {
    id: '2',
    name: 'Max',
    definitionHtml: '<p>M</p>',
    genderCodes: ['M'],
    categoryIds: ['c1'],
  },
  {
    id: '3',
    name: 'Ñaco',
    definitionHtml: '<p>N</p>',
    genderCodes: ['M'],
    categoryIds: [],
  },
];

describe('firstLetter', () => {
  it('returns Ñ for names starting with Ñ', () => {
    expect(firstLetter('Ñaco')).toBe('Ñ');
  });

  it('returns basic Latin uppercase', () => {
    expect(firstLetter(' bella ')).toBe('B');
  });
});

describe('genderLabel', () => {
  it('returns Both when M and F', () => {
    expect(genderLabel(['M', 'F'])).toBe('Both');
  });
});

describe('matchesGender', () => {
  it('allows both for any pet gender codes', () => {
    expect(matchesGender(sample[0], 'both')).toBe(true);
  });

  it('matches male when M present', () => {
    expect(matchesGender(sample[1], 'male')).toBe(true);
  });
});

describe('filterPetNames', () => {
  const filterGroupIds = ['g1'];

  it('filters by letter Ñ', () => {
    const list = filterPetNames(sample, {
      gender: 'both',
      categorySelections: { g1: [] },
      filterGroupIds,
      letter: 'Ñ',
      search: '',
      sortOrder: 'asc',
    });
    expect(list.map((n) => n.name)).toEqual(['Ñaco']);
  });

  it('narrows with search substring', () => {
    const list = filterPetNames(sample, {
      gender: 'both',
      categorySelections: { g1: [] },
      filterGroupIds,
      letter: 'all',
      search: 'max',
      sortOrder: 'asc',
    });
    expect(list.map((n) => n.name)).toEqual(['Max']);
  });

  it('filters by any selected category id in group (OR)', () => {
    const list = filterPetNames(sample, {
      gender: 'both',
      categorySelections: { g1: ['c2'] },
      filterGroupIds,
      letter: 'all',
      search: '',
      sortOrder: 'asc',
    });
    expect(list.map((n) => n.name)).toEqual(['Zara']);
  });

  it('matches name with any of several checked categories', () => {
    const list = filterPetNames(sample, {
      gender: 'both',
      categorySelections: { g1: ['c2', 'missing'] },
      filterGroupIds,
      letter: 'all',
      search: '',
      sortOrder: 'asc',
    });
    expect(list.map((n) => n.name)).toEqual(['Zara']);
  });

  it('sorts descending when requested', () => {
    const asc = filterPetNames(sample, {
      gender: 'both',
      categorySelections: { g1: [] },
      filterGroupIds,
      letter: 'all',
      search: '',
      sortOrder: 'asc',
    });
    const desc = filterPetNames(sample, {
      gender: 'both',
      categorySelections: { g1: [] },
      filterGroupIds,
      letter: 'all',
      search: '',
      sortOrder: 'desc',
    });
    expect(desc.length).toBe(asc.length);
    expect(desc[0]?.name).toBe(asc[asc.length - 1]?.name);
    expect(desc[desc.length - 1]?.name).toBe(asc[0]?.name);
  });
});
