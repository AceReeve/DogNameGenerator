/**
 * Picks a few related display names from the same filtered pool (same letter first, then fill).
 */

import { firstLetter } from './filterPetNames';
import type { PetName } from '../types';

export function relatedNameTitles(
  pet: PetName,
  pool: PetName[],
  max = 3
): string[] {
  const others = pool.filter((p) => p.id !== pet.id);
  const letter = firstLetter(pet.name);
  const sameFirst = others.filter((p) => firstLetter(p.name) === letter);
  const out: string[] = [];
  for (const p of sameFirst) {
    if (out.length >= max) break;
    out.push(p.name);
  }
  for (const p of others) {
    if (out.length >= max) break;
    if (!out.includes(p.name)) out.push(p.name);
  }
  return out.slice(0, max);
}
