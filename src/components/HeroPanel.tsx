/**
 * Hero: optional headline plus dog image from public/Papillon.png.
 */

type Props = {
  imageSrc?: string;
  imageAlt?: string;
  showText?: boolean;
};

export function HeroPanel({
  imageSrc = '/Papillon.png',
  imageAlt = 'Papillon dog',
  showText = true,
}: Props) {
  return (
    <div className="relative mt-6 min-h-[clamp(280px,42vw,420px)] overflow-hidden rounded-2xl bg-transparent md:min-h-[clamp(320px,38vw,480px)]">
      {showText ? (
        <div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          aria-hidden
        >
          <div className="max-w-[98%] p-4 text-center font-sans text-[clamp(4.75rem,26vw,13.5rem)] font-extrabold uppercase leading-[0.92] tracking-tight text-primary opacity-90">
            I need
            <br />a name
          </div>
        </div>
      ) : null}
      <figure className="relative m-0 flex min-h-[inherit] items-end justify-center">
        <img
          className={`relative z-10 w-full translate-y-3 object-contain object-bottom drop-shadow-[0_12px_24px_rgb(0_0_0/0.12)] ${
            showText
              ? 'max-w-[min(58%,220px)] md:max-w-[min(62%,260px)]'
              : 'max-w-[min(92%,440px)] md:max-w-[min(100%,520px)]'
          }`}
          src={imageSrc}
          alt={imageAlt}
        />
      </figure>
    </div>
  );
}
