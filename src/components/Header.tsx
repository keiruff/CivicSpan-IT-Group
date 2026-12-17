'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

export default function Header() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  const primaryLinks = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/capabilities', label: 'Capabilities' },
    { href: '/partners', label: 'Partners' },
    { href: '/products', label: 'Shop' },
    { href: 'https://shop.civicspanitgroup.com/collections/digital-it-templates', label: 'Shop IT SOP Templates', external: true },
    { href: '/topics', label: 'Resources' },
    { href: '/workforce-development', label: 'Workforce' },
    { href: '/contact', label: 'Contact' },
  ]

  const menuLinks = [
    { href: '/internships', label: 'College Internships' },
    { href: '/infrastructure-technology-operations', label: 'Operations' },
    { href: '/locations', label: 'Regional Services' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/why-civicspan', label: 'Why CivicSpan' },
    { href: '/who-we-support', label: 'Who We Support' },
    { href: '/tools-and-utilities', label: 'Tools & Utilities' },
  ]

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/'
    }
    return pathname.startsWith(href)
  }

  const linkClass = (href: string) => {
    const active = href ? isActive(href) : false

    return `text-white hover:text-primary transition-all duration-300 py-1.5 px-2.5 md:py-3 md:px-2 font-medium relative whitespace-nowrap block
      ${active ? 'text-primary' : ''}
      after:content-[""] after:absolute after:left-0 after:bottom-[-2px] md:after:bottom-[-4px] after:h-[2px] after:bg-primary after:transition-all after:duration-300
      ${active ? 'after:w-full' : 'after:w-0 hover:after:w-full'}
    `
  }

  return (
    <header className="site-header sticky top-0 z-40">
      <div className="bg-primary text-slate-950 px-4 py-2 text-center text-xs sm:text-sm font-semibold leading-relaxed">
        Virginia SWaM Certified (#845315) <span aria-hidden="true">|</span> SAM.gov Registered <span aria-hidden="true">|</span> UEI: PMVWGHNEZYK4 <span aria-hidden="true">|</span> CAGE: 20NK8
      </div>
      <nav
        className="w-full flex flex-col xl:flex-row justify-between items-center px-4 py-3 md:px-10 md:py-2.5 bg-dark border-b border-green-500/15 backdrop-blur-md z-[1000] gap-3 md:gap-0"
        aria-label="Primary navigation"
      >
        <div className="logo flex items-center justify-center w-full md:w-auto">
          <Link href="/" aria-label="CivicSpan IT Group home" className="inline-flex items-center justify-center gap-2.5 text-left transition-transform duration-300 hover:scale-[1.02]" onClick={() => setMenuOpen(false)}>
            <Image
              src="/civicspan-logo-mark.svg"
              alt="CivicSpan IT Group logo mark"
              width={48}
              height={48}
              className="h-10 w-10 md:h-11 md:w-11 rounded-full bg-white object-contain"
              priority
            />
            <span className="flex flex-col leading-tight">
              <span className="text-[1.05rem] md:text-[1.18rem] font-extrabold tracking-[0.04em] text-white">CivicSpan</span>
              <span className="text-[0.68rem] md:text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-slate-300">IT Group</span>
            </span>
          </Link>
        </div>

        <div className="nav-links flex justify-center flex-wrap gap-2 sm:gap-4 md:gap-2 xl:gap-3 items-center w-full md:w-auto text-[0.9rem] sm:text-base">
          {primaryLinks.map((link) => (
            link.external ? (
              <a
                key={link.href}
                href={link.href}
                className={linkClass('')}
              >
                {link.label}
              </a>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? 'page' : undefined}
                className={linkClass(link.href)}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            )
          ))}

          <div className="relative">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="secondary-navigation-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="inline-flex items-center gap-2 rounded-full border border-green-500/25 bg-dark-secondary px-4 py-2 text-sm font-semibold text-white hover:border-primary hover:text-primary transition-colors"
            >
              <span aria-hidden="true">☰</span>
              <span>Menu</span>
            </button>

            {menuOpen && (
              <div
                id="secondary-navigation-menu"
                className="absolute right-0 top-full mt-3 w-64 rounded-2xl border border-green-500/20 bg-dark-secondary p-3 shadow-xl shadow-black/40 z-[1100] text-left"
              >
                <div className="grid gap-1">
                  {menuLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      aria-current={isActive(link.href) ? 'page' : undefined}
                      onClick={() => setMenuOpen(false)}
                      className={`rounded-lg px-4 py-2.5 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary ${isActive(link.href) ? 'text-primary bg-primary/10' : 'text-neutral-light'}`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
    </header>
  )
}
