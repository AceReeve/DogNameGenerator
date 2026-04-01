/**
 * App shell: intro hero → letter browse (dog + list) → name detail (list left + detail right, no dog).
 */

import { useEffect, useMemo } from 'react';
import {
  alphabetLetters,
  filterGroupIds,
  filterGroups,
  petNames,
} from './data/petData';
import { filterPetNames } from './lib/filterPetNames';
import { useAppStore } from './store/useAppStore';
import { GenderSelection } from './components/GenderSelection';
import { CategoryFilters } from './components/CategoryFilters';
import { AlphabetNav } from './components/AlphabetNav';
import { HeroPanel } from './components/HeroPanel';
import { NameResults } from './components/NameResults';
import { NameDetailPanel } from './components/NameDetailPanel';

export default function App() {
  const genderFilter = useAppStore((s) => s.genderFilter);
  const categorySelections = useAppStore((s) => s.categorySelections);
  const openFilterGroupId = useAppStore((s) => s.openFilterGroupId);
  const activeLetter = useAppStore((s) => s.activeLetter);
  const nameBrowseStarted = useAppStore((s) => s.nameBrowseStarted);
  const selectedPetId = useAppStore((s) => s.selectedPetId);
  const sortOrder = useAppStore((s) => s.sortOrder);
  const setGenderFilter = useAppStore((s) => s.setGenderFilter);
  const toggleCategoryInGroup = useAppStore((s) => s.toggleCategoryInGroup);
  const toggleOpenFilterGroup = useAppStore((s) => s.toggleOpenFilterGroup);
  const selectLetterForBrowse = useAppStore((s) => s.selectLetterForBrowse);
  const setSelectedPetId = useAppStore((s) => s.setSelectedPetId);

  const filtered = useMemo(
    () =>
      nameBrowseStarted
        ? filterPetNames(petNames, {
            gender: genderFilter,
            categorySelections,
            filterGroupIds,
            letter: activeLetter,
            search: '',
            sortOrder,
          })
        : [],
    [
      nameBrowseStarted,
      genderFilter,
      categorySelections,
      activeLetter,
      sortOrder,
    ]
  );

  const detailPet = useMemo(
    () => filtered.find((p) => p.id === selectedPetId) ?? null,
    [filtered, selectedPetId]
  );

  useEffect(() => {
    if (
      selectedPetId != null &&
      !filtered.some((p) => p.id === selectedPetId)
    ) {
      setSelectedPetId(null);
    }
  }, [filtered, selectedPetId, setSelectedPetId]);

  const showDetail =
    nameBrowseStarted && selectedPetId != null && detailPet != null;

  return (
    <div className="mx-auto max-w-container px-[clamp(1rem,3vw,1.75rem)] pb-12 pt-[clamp(1rem,3vw,1.75rem)]">
      <header>
        <GenderSelection value={genderFilter} onChange={setGenderFilter} />
        <CategoryFilters
          groups={filterGroups}
          selections={categorySelections}
          openGroupId={openFilterGroupId}
          onToggleOpen={toggleOpenFilterGroup}
          onToggleCategory={toggleCategoryInGroup}
        />
      </header>
      <AlphabetNav
        letters={alphabetLetters}
        active={nameBrowseStarted ? activeLetter : null}
        onChange={selectLetterForBrowse}
      />
      {nameBrowseStarted ? (
        showDetail ? (
          <section
            className="mt-[clamp(2rem,6vh,3.5rem)] grid grid-cols-1 gap-8 min-[900px]:mt-14 min-[900px]:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] min-[900px]:items-start min-[900px]:gap-x-14 min-[900px]:gap-y-6"
            aria-label="Name and details"
          >
            <NameResults
              names={filtered}
              selectedPetId={selectedPetId}
              onSelectPet={setSelectedPetId}
            />
            <NameDetailPanel pet={detailPet} namePool={filtered} />
          </section>
        ) : (
          <section className="mt-[clamp(2rem,6vh,3.5rem)] grid gap-4 min-[900px]:mt-14 min-[900px]:grid-cols-[1.05fr_0.95fr] min-[900px]:items-center min-[900px]:gap-6">
            <HeroPanel showText={false} />
            <NameResults
              names={filtered}
              selectedPetId={selectedPetId}
              onSelectPet={setSelectedPetId}
              railAlign="end"
              controlsPlacement="trailing"
            />
          </section>
        )
      ) : (
        <section className="mt-4" aria-label="Welcome">
          <HeroPanel
            showText
            imageSrc="/Collie_Puppy.png"
            imageAlt="Dog waiting for a name"
          />
        </section>
      )}
    </div>
  );
}
