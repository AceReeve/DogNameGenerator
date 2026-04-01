/**
 * Full filtered list in a scroll area; selection smooth-scrolls to vertical center.
 */

import { useEffect, useRef, useState } from 'react';
import type { PetName } from '../types';
import { NameRailChevrons } from './NameRailChevrons';

type Props = {
  names: PetName[];
  selectedPetId: string | null;
  onSelectPet: (id: string) => void;
  /** Browse + dog: push rail to the right of the column. */
  railAlign?: 'start' | 'end';
  /** Browse: chevrons on the right of names; detail: chevrons on the left of names. */
  controlsPlacement?: 'leading' | 'trailing';
};

export function NameResults({
  names,
  selectedPetId,
  onSelectPet,
  railAlign = 'start',
  controlsPlacement = 'leading',
}: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    setActiveIndex(0);
  }, [names]);

  useEffect(() => {
    if (selectedPetId == null) return;
    const i = names.findIndex((p) => p.id === selectedPetId);
    if (i >= 0) setActiveIndex(i);
  }, [selectedPetId, names]);

  useEffect(() => {
    const el = itemRefs.current[activeIndex];
    if (!el) return;
    el.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [activeIndex, names]);

  const move = (delta: number) => {
    setActiveIndex((idx) => {
      const next = Math.min(names.length - 1, Math.max(0, idx + delta));
      if (selectedPetId != null && names[next]) {
        onSelectPet(names[next].id);
      }
      return next;
    });
  };

  const chevrons = (
    <NameRailChevrons
      onPrev={() => move(-1)}
      onNext={() => move(1)}
      prevDisabled={activeIndex === 0}
      nextDisabled={activeIndex === names.length - 1}
    />
  );

  const list = (
    <ul className="grid max-h-[420px] min-w-0 w-full max-w-[min(100%,20rem)] list-none gap-0 overflow-y-auto p-0 text-left [scrollbar-width:thin] max-[899px]:max-h-[340px]">
      {names.map((pet, index) => {
        const isActive = index === activeIndex;
        return (
          <li key={pet.id}>
            <button
              ref={(el) => {
                itemRefs.current[index] = el;
              }}
              type="button"
              className={`block w-full cursor-pointer border-0 bg-transparent py-[0.1rem] text-left font-serif text-[clamp(1.45rem,3.1vw,2.45rem)] leading-tight transition-[color,transform] duration-[180ms] max-[899px]:text-[clamp(1.2rem,5.5vw,1.85rem)] ${
                isActive
                  ? 'scale-[1.03] text-primary animate-pop-in'
                  : 'font-normal text-[#b6b6b6]'
              }`}
              onClick={() => {
                setActiveIndex(index);
                onSelectPet(pet.id);
              }}
            >
              {pet.name}
            </button>
          </li>
        );
      })}
    </ul>
  );

  if (names.length === 0) {
    return (
      <div className="mt-0 w-full min-h-[420px] max-[899px]:min-h-0 max-[899px]:mt-3">
        <p
          className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-muted"
          role="status"
        >
          No names match your filters. Try another letter, gender, or category.
        </p>
      </div>
    );
  }

  return (
    <section
      className="mt-0 w-full min-h-[420px] max-[899px]:min-h-[340px] max-[899px]:mt-3"
      aria-label="Matching pet names list"
    >
      <div
        className={`flex min-h-[420px] items-stretch max-[899px]:min-h-[340px] ${
          railAlign === 'end' ? 'justify-end' : 'justify-start'
        }`}
      >
        <div className="flex max-w-md items-stretch gap-[clamp(0.75rem,2.5vw,1.5rem)]">
          {controlsPlacement === 'leading' ? (
            <>
              {chevrons}
              {list}
            </>
          ) : (
            <>
              {list}
              {chevrons}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
