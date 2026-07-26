export type NavLink = {
  label: string
  href: string
}

export const navLinks: NavLink[] = [
  { label: 'Why GFF AI', href: '/why-gff-ai' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Industries', href: '/industries' },
  { label: 'Platforms', href: '/platforms' },
  { label: 'Build With GFF', href: '/build-with-gff' },
  { label: 'Resources', href: '/resources' },
  { label: 'Company', href: '/company' },
]

export const footerNav = {
  company: [
    { label: 'Why GFF AI', href: '/why-gff-ai' },
    { label: 'Company', href: '/company' },
    { label: 'Build With GFF', href: '/build-with-gff' },
    { label: 'Contact', href: '/contact' },
    { label: 'Client Portal', href: '/portal' },
  ],
  offering: [
    { label: 'Capabilities', href: '/capabilities' },
    { label: 'Industries', href: '/industries' },
    { label: 'Platforms', href: '/platforms' },
    { label: 'Resources', href: '/resources' },
  ],
}
