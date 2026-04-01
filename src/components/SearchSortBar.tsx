/**
 * Text search (substring) and A↔Z sort toggle wired to global filter state.
 */

import type { SortOrder } from '../types';

type Props = {
  value: string;
  onChange: (q: string) => void;
  sortOrder: SortOrder;
  onToggleSort: () => void;
};

export function SearchSortBar({
  value,
  onChange,
  sortOrder,
  onToggleSort,
}: Props) {
  const sortLabel =
    sortOrder === 'asc' ? 'Sort: A → Z' : 'Sort: Z → A';

  return (
    <div className="mt-5 flex flex-col gap-3 min-[640px]:flex-row min-[640px]:items-center min-[640px]:justify-between">
      <div className="min-w-0 flex-1">
        <label htmlFor="name-search" className="sr-only">
          Search names
        </label>
        <input
          id="name-search"
          type="search"
          className="w-full rounded-ui border border-line px-4 py-[0.65rem] font-sans text-[0.95rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-1"
          placeholder="Search names…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
      </div>
      <button
        type="button"
        className="self-start whitespace-nowrap rounded-ui border-2 border-primary bg-white px-4 py-[0.65rem] font-sans text-[0.88rem] font-semibold text-primary hover:bg-primary/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 min-[640px]:self-auto"
        onClick={onToggleSort}
        aria-pressed={sortOrder === 'desc'}
        title={sortLabel}
      >
        {sortLabel}
      </button>
    </div>
  );
}
