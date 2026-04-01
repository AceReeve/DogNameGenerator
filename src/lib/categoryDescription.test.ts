/**
 * Category description helper: hide empty HTML, keep plain text when present.
 */

import { describe, expect, it } from 'vitest';
import { plainTextFromCategoryDescription } from './categoryDescription';

describe('plainTextFromCategoryDescription', () => {
  it('returns null for empty or whitespace-only html', () => {
    expect(plainTextFromCategoryDescription(null)).toBeNull();
    expect(plainTextFromCategoryDescription('')).toBeNull();
    expect(plainTextFromCategoryDescription('<p></p>')).toBeNull();
    expect(plainTextFromCategoryDescription('  <p>  </p>  ')).toBeNull();
  });

  it('strips tags and returns text', () => {
    expect(
      plainTextFromCategoryDescription('<p>Hello <b>world</b></p>')
    ).toBe('Hello world');
  });
});
