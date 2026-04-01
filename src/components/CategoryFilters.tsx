/**
 * Horizontal filter bar with dividers: expands one group to show checkboxes; category descriptions from JSON when non-empty.
 */

import type { FilterGroup } from '../types';
import { categoryById } from '../data/petData';
import { plainTextFromCategoryDescription } from '../lib/categoryDescription';

type Props = {
  groups: FilterGroup[];
  selections: Record<string, string[]>;
  openGroupId: string | null;
  onToggleOpen: (groupId: string) => void;
  onToggleCategory: (groupId: string, categoryId: string) => void;
};

export function CategoryFilters({
  groups,
  selections,
  openGroupId,
  onToggleOpen,
  onToggleCategory,
}: Props) {
  const openGroup = groups.find((g) => g.id === openGroupId) ?? null;

  return (
    <div className="relative left-1/2 mt-7 w-screen -translate-x-1/2">
      <div className="border-y border-line bg-white">
        <div
          className="mx-auto flex min-h-12 max-w-container flex-nowrap items-stretch gap-0 overflow-x-auto overscroll-x-contain [-webkit-overflow-scrolling:touch]"
          role="toolbar"
          aria-label="Name category filters"
        >
          <span className="flex shrink-0 items-center border-r border-line px-4 py-[0.85rem] font-sans text-[0.9rem] font-bold text-ink">
            Filters:
          </span>
          {groups.map((group) => {
            const isOpen = openGroupId === group.id;
            const count = (selections[group.id] ?? []).length;
            const hasSelections = count > 0;
            return (
              <div
                key={group.id}
                className="flex min-w-0 shrink-0 flex-col border-r border-line last:border-r-0"
              >
                <button
                  type="button"
                  className={`inline-flex min-h-12 flex-1 items-center justify-center gap-[0.35rem] whitespace-nowrap border-0 border-t-[3px] bg-transparent px-4 py-[0.85rem] font-sans text-[0.82rem] transition-colors focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary ${
                    isOpen
                      ? 'border-t-primary font-semibold text-ink'
                      : 'border-t-transparent text-muted hover:text-ink'
                  } ${hasSelections && !isOpen ? 'text-ink' : ''}`}
                  aria-expanded={isOpen}
                  aria-controls={`filter-sub-${group.id}`}
                  id={`filter-tab-${group.id}`}
                  onClick={() => onToggleOpen(group.id)}
                >
                  <span>{group.label}</span>
                  <span
                    className={`ml-0.5 inline-block h-0 w-0 shrink-0 border-x-[4px] border-x-transparent ${
                      isOpen
                        ? 'border-b-[5px] border-b-primary border-t-0'
                        : 'border-t-[5px] border-t-primary border-b-0'
                    }`}
                    aria-hidden
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {openGroup && (
        <div
          id={`filter-sub-${openGroup.id}`}
          role="region"
          aria-labelledby={`filter-tab-${openGroup.id}`}
          className="border-t border-line bg-[#fafafa] px-5 py-4"
        >
          <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="sr-only">{openGroup.label} options</legend>
            <div className="grid grid-cols-1 gap-[0.85rem] min-[640px]:grid-cols-2 min-[900px]:grid-cols-3">
              {openGroup.categoryIds.map((cid) => {
                const rec = categoryById[cid];
                const label = rec?.name ?? cid;
                const descText = plainTextFromCategoryDescription(
                  rec?.description
                );
                const checked = (selections[openGroup.id] ?? []).includes(cid);
                return (
                  <label
                    key={cid}
                    className="flex cursor-pointer items-start gap-2.5 font-sans text-[0.88rem] text-ink"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 h-[1.05rem] w-[1.05rem] shrink-0 cursor-pointer accent-primary"
                      checked={checked}
                      onChange={() => onToggleCategory(openGroup.id, cid)}
                    />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-semibold leading-snug">{label}</span>
                      {descText ? (
                        <span className="text-[0.78rem] leading-snug text-muted">
                          {descText}
                        </span>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </div>
      )}
    </div>
  );
}
