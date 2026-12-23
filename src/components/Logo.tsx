/** Logo KAS (Kevin Annop Soraya). `light` : version pour fond sombre. */
export default function Logo({ light = false, className = '' }: { light?: boolean; className?: string }) {
  const ink = light ? '#ffffff' : '#16324f'
  return (
    <svg viewBox="0 0 293 100" role="img" aria-label="Kevin Annop Soraya" className={className}>
      <path d="M0 0H22V100H0ZM67.1 0H96.9L51 50L96.9 100H67.1L21 50Z" fill={ink} />
      <path d="M105 100L143 0H167L205 100H181L155 31.6L129 100Z" fill={light ? '#63b0f3' : '#1e88e5'} />
      <path
        transform="translate(213 0)"
        d="M77 11H30.5A19.5 19.5 0 0 0 30.5 50H49.5A19.5 19.5 0 0 1 49.5 89H3"
        fill="none"
        stroke={ink}
        strokeWidth="22"
      />
    </svg>
  )
}
