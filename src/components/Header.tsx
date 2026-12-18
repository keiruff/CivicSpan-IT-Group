'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useRef, useState } from 'react'

const primaryLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/capabilities', label: 'Capabilities' },
  { href: '/partners', label: 'Partners' },
  { href: '/products', label: 'Shop' },
  { href: '/topics', label: 'Resources' },
  { href: '/workforce-development', label: 'Workforce' },
  { href: '/contact', label: 'Contact' },
]

const templateShopUrl = 'https://shop.civicspanitgroup.com/collections/digital-it-templates'

const menuLinks = [
  { href: '/internships', label: 'College Internships' },
  { href: '/infrastructure-technology-operations', label: 'Operations' },
  { href: '/locations', label: 'Regional Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/faq', label: 'FAQ' },
  { href: '/why-civicspan', label: 'Why CivicSpan' },
  { href: '/why-civicspan#founder-review-title', label: 'Founder Year in Review' },
  { href: '/who-we-support', label: 'Who We Support' },
  { href: '/tools-and-utilities', label: 'Tools & Utilities' },
]

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)

  const isActive = (href: string) => pathname === href || (href !== '/' && pathname.startsWith(href + '/'))

  const primaryClass = (href: string) =>
    `block whitespace-nowrap rounded-md px-2 py-2 text-sm font-semibold transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary xl:px-2.5 xl:text-base ${isActive(href) ? 'text-primary' : 'text-white'}`

  const menuClass = (href?: string) =>
    `block rounded-lg px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${href && isActive(href) ? 'text-primary bg-primary/10' : 'text-neutral-light'}`

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="bg-primary text-slate-950 px-4 py-2 text-center text-xs sm:text-sm font-semibold leading-relaxed">
        Virginia SWaM Certified (#845315) <span aria-hidden="true">|</span> SAM.gov Registered <span aria-hidden="true">|</span> UEI: PMVWGHNEZYK4 <span aria-hidden="true">|</span> CAGE: 20NK8
      </div>
      <nav
        className="relative w-full flex items-center justify-between gap-4 px-4 py-3 lg:gap-2 lg:px-5 xl:px-8 bg-dark border-b border-green-500/15"
        aria-label="Primary navigation"
        onKeyDown={(event) => {
          if (event.key === 'Escape' && menuOpen) {
            setMenuOpen(false)
            menuButton.current?.focus()
          }
        }}
      >
        <Link href="/" aria-label="CivicSpan IT Group home" className="inline-flex shrink-0 items-center gap-2.5 rounded-md text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary" onClick={() => setMenuOpen(false)}>
          <Image
            src="/civicspan-logo-mark.svg"
            alt="CivicSpan IT Group logo mark"
            width={48}
            height={48}
            className="h-10 w-10 xl:h-11 xl:w-11 rounded-full bg-white object-contain"
            priority
          />
          <span className="flex flex-col leading-tight">
            <span className="text-[1.05rem] xl:text-[1.18rem] font-extrabold tracking-[0.04em] text-white">CivicSpan</span>
            <span className="text-[0.68rem] xl:text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate-300">IT Group</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-2">
          <div className="hidden lg:flex flex-nowrap items-center gap-0.5 xl:gap-1">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={primaryClass(link.href)}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div>
            <button
              ref={menuButton}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="secondary-navigation-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-green-500/25 bg-dark-secondary px-3 py-2 text-sm font-semibold text-white hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
              <span>Menu</span>
            </button>

            <div
              id="secondary-navigation-menu"
              hidden={!menuOpen}
              className="absolute right-4 top-full mt-2 w-72 max-w-[calc(100vw-2rem)] max-h-[60vh] overflow-y-auto rounded-2xl border border-green-500/20 bg-dark-secondary p-3 shadow-xl shadow-black/40 z-[1100] text-left"
            >
              {menuOpen && <>
              <div className="grid gap-1 lg:hidden border-b border-green-500/15 pb-2 mb-2">
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    className={menuClass(link.href)}
                    onClick={() => setMenuOpen(false)}
                  >{link.label}</Link>
                ))}
              </div>
              <div className="grid gap-1">
                <a href={templateShopUrl} className={menuClass()} onClick={() => setMenuOpen(false)}>Shop IT SOP Templates</a>
                {menuLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive(link.href) ? 'page' : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={menuClass(link.href)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              </>}
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}
