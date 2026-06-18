interface BrandLogoProps {
  size?: number
  className?: string
}

export function BrandLogo({ size = 24, className }: BrandLogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <rect x="3" y="3" width="11" height="11" rx="3" fill="var(--primary)" />
      <rect x="18" y="3" width="11" height="11" rx="3" fill="var(--counter-accent)" />
      <rect x="3" y="18" width="11" height="11" rx="3" fill="oklch(from var(--primary) l c h / 0.58)" />
      <rect x="18" y="18" width="11" height="11" rx="3" fill="oklch(from var(--counter-accent) l c h / 0.58)" />
      <path
        d="M14 8.5h4M8.5 14v4M23.5 14v4M14 23.5h4"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.35"
        opacity="0.38"
      />
      <circle cx="16" cy="16" r="4.6" fill="var(--card)" stroke="oklch(from var(--border) l c h / 0.78)" />
      <path
        d="M14.45 18.4v-5h2.2c1.18 0 2.05.76 2.05 1.86 0 1.12-.87 1.88-2.05 1.88h-.85v1.26h-1.35Zm1.35-2.42h.72c.5 0 .8-.27.8-.72 0-.43-.3-.69-.8-.69h-.72v1.41Z"
        fill="var(--foreground)"
      />
    </svg>
  )
}
