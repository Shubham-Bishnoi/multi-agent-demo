'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navLinks } from '@/data/navigation'

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open ? 'glass-panel border-b border-border shadow-brand-soft' : 'bg-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="GFF AI home">
          <Image src="/images/gff-logo.png" alt="GFF AI logo" width={40} height={40} className="h-10 w-10 object-contain" priority />
          <span className="text-lg font-semibold tracking-tight text-navy">
            GFF <span className="text-brand-blue">AI</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'rounded-full px-3 py-2 text-sm font-medium transition-colors',
                pathname === link.href ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:text-navy',
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-2 xl:flex">
          <Link
            href="/portal"
            className="rounded-full px-4 py-2 text-sm font-medium text-navy transition-colors hover:bg-secondary"
          >
            Client Login
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-brand-blue hover:bg-brand-blue-hover px-5 py-2.5 text-sm font-medium text-white shadow-brand-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(21,93,252,0.3)]"
          >
            Book a Consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-navy transition-colors hover:bg-secondary xl:hidden"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="glass-panel border-t border-border xl:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'rounded-xl px-4 py-3 text-base font-medium transition-colors',
                  pathname === link.href ? 'bg-accent text-accent-foreground' : 'text-navy hover:bg-secondary',
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-border pt-4">
              <Link
                href="/portal"
                className="rounded-full border border-border px-5 py-3 text-center text-sm font-medium text-navy transition-colors hover:bg-secondary"
              >
                Client Login
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-brand-blue px-5 py-3 text-center text-sm font-medium text-white shadow-brand-soft transition-colors hover:bg-brand-blue-hover"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
