/**
 * Letter pills from letters.json (A–Z only). `active` null = none highlighted (intro hero).
 */

import type { AlphabetSelection } from '../types';

type Props = {
  letters: string[];
  active: AlphabetSelection;
  onChange: (letter: string) => void;
};

export function AlphabetNav({ letters, active, onChange }: Props) {
  return (
    <section aria-labelledby="alpha-heading">
      <h2
        id="alpha-heading"
        className="mb-3 mt-7 font-serif text-[clamp(1.2rem,2.2vw,1.4rem)] font-bold text-ink"
      >
        All pets names
      </h2>
      <div
        className="flex flex-nowrap gap-[0.35rem] overflow-x-auto rounded-full border border-line bg-white px-[0.65rem] py-2 shadow-sm [-webkit-overflow-scrolling:touch] [scrollbar-width:thin] focus-within:border-primary/50"
        role="tablist"
        aria-label="Filter by first letter"
      >
        {letters.map((L) => {
          const isActive = active != null && active === L;
          return (
            <button
              key={L}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border-0 p-0 font-sans text-[0.8rem] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
                isActive
                  ? 'bg-primary text-white hover:bg-primary'
                  : 'bg-transparent text-ink hover:bg-primary/10'
              }`}
              onClick={() => onChange(L)}
            >
              {L}
            </button>
          );
        })}
      </div>
    </section>
  );
}
