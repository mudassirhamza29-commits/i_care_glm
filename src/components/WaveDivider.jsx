/** Curved SVG wave divider. Set colour via the `text-*` utility (uses currentColor). */
export default function WaveDivider({ className = '', flip = false, preserve = true }) {
  return (
    <div
      className={`w-full leading-none ${flip ? 'rotate-180' : ''} ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio={preserve ? 'none' : 'xMidYMid meet'}
        className="w-full h-[40px] md:h-[70px]"
        fill="currentColor"
      >
        <path d="M0,40 C240,82 480,2 720,34 C960,66 1200,14 1440,46 L1440,80 L0,80 Z" />
      </svg>
    </div>
  )
}
