/**
 * Hand-drawn doodle SVG accents to give the portfolio
 * a warm, human, unmistakable personality.
 */

export function DoodleUnderline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 220 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M3 13.5C42 4.5 96 3.5 142 8.5C174 12 199 10 217 6"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M28 16C75 11 135 10.5 186 13.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.55"
      />
    </svg>
  )
}

export function DoodleArrow({ className = '' }) {
  return (
    <svg
      viewBox="0 0 88 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M6 10C26 6 54 12 72 38"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="4 4"
      />
      <path
        d="M62 39L74 41L74 28"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function DoodleSparkle({ className = '' }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M18 3C18.8 11.5 24.5 17.2 33 18C24.5 18.8 18.8 24.5 18 33C17.2 24.5 11.5 18.8 3 18C11.5 17.2 17.2 11.5 18 3Z"
        fill="currentColor"
      />
    </svg>
  )
}
