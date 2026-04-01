/**
 * Dark circular share actions (link, Twitter bird, Messenger-style).
 */

const circleBtn =
  'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2d2d2d] text-white shadow-sm transition-transform duration-150 hover:scale-105 hover:bg-[#252525] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export function ShareActionBar() {
  return (
    <div className="mt-auto flex justify-end gap-3 pt-8">
      <button type="button" className={circleBtn} aria-label="Copy link">
        <svg
          className="h-[1.15rem] w-[1.15rem]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M10 13a5 5 0 0 1 0-7l1-1a5 5 0 0 1 7 7l-1 1M14 11a5 5 0 0 1 0 7l-1 1a5 5 0 0 1-7-7l1-1" />
        </svg>
      </button>
      <button type="button" className={circleBtn} aria-label="Share on Twitter">
        <svg
          className="h-[1.05rem] w-[1.05rem]"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
        </svg>
      </button>
      <button type="button" className={circleBtn} aria-label="Share on Messenger">
        <svg
          className="h-[1.2rem] w-[1.2rem]"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          <path d="m12.5 7.5-3.2 5.6h2.4l-1.6 3.9 4.4-5.6h-2.4l1.4-4.4z" />
        </svg>
      </button>
    </div>
  );
}
