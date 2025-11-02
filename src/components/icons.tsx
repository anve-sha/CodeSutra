export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 256 256"
    width="1.5em"
    height="1.5em"
    {...props}
  >
    <path fill="none" d="M0 0h256v256H0z" />
    <path
      d="M112 64h48l-48 128h48"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={24}
    />
    <path
      d="M80 64 32 128l48 64"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={24}
    />
    <path
      d="M176.3 88H232a8 8 0 0 0 8-8V72a8 8 0 0 0-8-8h-55.7"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={24}
    />
  </svg>
);
