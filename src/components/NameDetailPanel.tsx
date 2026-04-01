/**
 * Right column: gender symbol, category chips line, definition HTML, related names, share row.
 */

import type { PetName } from '../types';
import { categoryNameById } from '../data/petData';
import { relatedNameTitles } from '../lib/relatedNames';
import { ShareActionBar } from './ShareActionBar';

type Props = {
  pet: PetName;
  namePool: PetName[];
};

function genderSymbol(codes: PetName['genderCodes']): string {
  const m = codes.includes('M');
  const f = codes.includes('F');
  if (m && f) return '♂ ♀';
  if (m) return '♂';
  return '♀';
}

function categoryHeadline(pet: PetName): string {
  const labels = pet.categoryIds
    .map((id) => categoryNameById[id])
    .filter(Boolean);
  if (labels.length === 0) return '';
  if (labels.length === 1) return labels[0]!;
  return `${labels[0]!} - ${labels[1]!}`;
}

export function NameDetailPanel({ pet, namePool }: Props) {
  const related = relatedNameTitles(pet, namePool);
  const headline = categoryHeadline(pet);

  return (
    <article
      className="flex min-h-[min(420px,70vh)] flex-col max-[899px]:mt-6 max-[899px]:min-h-0 max-[899px]:pt-6"
      aria-label={`Details for ${pet.name}`}
    >
      <header className="flex flex-wrap items-center gap-3 gap-y-1 font-sans">
        <span
          className="text-3xl font-light leading-none text-ink md:text-4xl"
          aria-hidden
        >
          {genderSymbol(pet.genderCodes)}
        </span>
        {headline ? (
          <span className="text-[0.95rem] font-medium text-ink">{headline}</span>
        ) : null}
      </header>

      <hr className="my-5 border-0 border-t border-line" />

      <div
        className="flex-1 font-serif text-[0.95rem] leading-relaxed text-ink [&_a]:text-primary [&_a]:underline [&_p]:mb-3 [&_p:last-child]:mb-0"
        dangerouslySetInnerHTML={{ __html: pet.definitionHtml }}
      />

      <hr className="my-5 border-0 border-t border-line" />

      <div>
        <p className="mb-2 font-sans text-[0.72rem] font-bold uppercase tracking-wider text-muted">
          Related name
        </p>
        <p className="font-sans text-[0.95rem] text-muted">
          {related.length > 0 ? related.join(' - ') : '—'}
        </p>
      </div>

      <ShareActionBar />
    </article>
  );
}
