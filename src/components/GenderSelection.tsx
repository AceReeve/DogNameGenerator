/**
 * Gender toggle: Male, Female, Both — drives the pet name gender filter.
 */

import type { GenderFilter } from '../types';

const OPTIONS: { id: GenderFilter; label: string }[] = [
  { id: 'male', label: 'Male' },
  { id: 'female', label: 'Female' },
  { id: 'both', label: 'Both' },
];

type Props = {
  value: GenderFilter;
  onChange: (g: GenderFilter) => void;
};

export function GenderSelection({ value, onChange }: Props) {
  return (
    <section aria-labelledby="gender-heading">
      <h2
        id="gender-heading"
        className="mb-4 mt-0 text-center font-serif text-[clamp(1.25rem,2.5vw,1.5rem)] font-bold text-ink"
      >
        Choose your pet&apos;s gender
      </h2>
      <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Pet gender">
        {OPTIONS.map(({ id, label }) => {
          const active = value === id;
          return (
            <button
              key={id}
              type="button"
              className={`cursor-pointer rounded-ui border-2 border-primary px-7 py-[0.65rem] font-sans text-[0.95rem] font-semibold transition-colors focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 ${
                active
                  ? 'bg-primary text-white hover:bg-primary'
                  : 'bg-white text-primary hover:bg-primary/10'
              }`}
              aria-pressed={active}
              onClick={() => onChange(id)}
            >
              {label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
