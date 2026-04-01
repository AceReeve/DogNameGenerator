/**
 * Up/down controls for scrolling the name rail (separate from the list for layout variants).
 */

type Props = {
  onPrev: () => void;
  onNext: () => void;
  prevDisabled: boolean;
  nextDisabled: boolean;
};

const btnClass =
  'min-h-[3rem] shrink-0 cursor-pointer border-0 bg-transparent p-1 font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-none text-primary transition-opacity hover:opacity-80 disabled:cursor-default disabled:opacity-25';

export function NameRailChevrons({
  onPrev,
  onNext,
  prevDisabled,
  nextDisabled,
}: Props) {
  return (
    <div className="flex w-14 shrink-0 flex-col justify-between py-2 min-[900px]:w-16">
      <button
        type="button"
        className={btnClass}
        aria-label="Previous name"
        onClick={onPrev}
        disabled={prevDisabled}
      >
        ˄
      </button>
      <button
        type="button"
        className={btnClass}
        aria-label="Next name"
        onClick={onNext}
        disabled={nextDisabled}
      >
        ˅
      </button>
    </div>
  );
}
