interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-6 h-6' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="28" height="28" rx="6" fill="currentColor" />
      <path
        d="M14 21.5V12.5M14 14.5C14 10.5 17.5 7.5 21.5 7.5C21.5 11.5 18.5 14.5 14 14.5ZM14 16.5C14 13 10.8 10.2 6.8 10.2C6.8 13.7 9.6 16.5 14 16.5Z"
        stroke="white"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
