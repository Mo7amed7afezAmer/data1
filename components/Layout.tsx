'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronRight, ChevronsRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [showNavbar, setShowNavbar] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // show on scroll up
      if (currentScrollY < lastScrollY) {
        setShowNavbar(true);
      } 
      // hide on scroll down (after small offset)
      else if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setShowNavbar(false);
      }

      setScrolled(currentScrollY > 10);
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <header
        className={`
          fixed top-0 w-full z-50
          transition-all duration-300 ease-in-out
          ${showNavbar ? 'translate-y-0' : '-translate-y-full'}
          ${scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border/50' : 'bg-transparent'}
        `}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center space-x-2zzz">
              <Image
                src="/logo.png"
                alt="Healthcare Portfolio Logo"
                width={40}
                height={40}
                priority
              />
              <span className="text-xl font-bold glow-text">DocNile</span>
            </Link>

            {/* Desktop */}
            {/* <div className="hidden md:flex md:items-center md:space-x-8">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    pathname === item.href
                      ? 'text-primary'
                      : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div> */}
            <div className="hidden md:flex md:items-center md:space-x-8">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                const isContact = item.name === 'Contact';

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`
                      text-sm font-medium transition-all duration-200
                      ${
                        isContact
                          ? `
                            px-4 py-2 rounded-full
                            border
                            hover:text-primary
                            hover:border-primary
                            ${isActive ? 'text-primary border-primary/50' : 'text-muted-foreground'}
                          `
                          : `
                            hover:text-primary
                            ${isActive ? 'text-primary' : 'text-muted-foreground'}
                          `
                      }
                    `}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>


            {/* Mobile */}
            <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-2 border-t border-border/50">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                const isContact = item.name === 'Contact';
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-4 py-2 text-sm font-medium transition-colors
                    ${
                        isContact
                          ? `
                            px-4 py-2 rounded-full
                            border
                            hover:text-primary
                            hover:border-primary
                            ${isActive ? 'text-primary border-primary/50' : 'text-muted-foreground'}
                          `
                          : `
                            hover:text-primary
                            ${isActive ? 'text-primary' : 'text-muted-foreground'}
                          `
                      }`}
                >
                  {item.name}
                </Link>
              )})}
            </div>
          )}
        </nav>

      </header>

      {/* Main Content */}
      <main className="pt-16">{children}</main>

      {/* Footer */}
      <footer className="border-t border-primary/20 bg-card/50 backdrop-blur-lg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2zz mb-4">
                <Image
                  src="/logo.png"
                  alt="Healthcare Portfolio Logo"
                  width={40}
                  height={40}
                  priority
                />
                <span className="text-lg font-bold">DocNile</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Building the foundation for trustworthy medical AI.
              </p>
            </div>
          
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                {navigation.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="group flex items-center gap-2 text-sm text-muted-foreground transition-all hover:text-primary"
                    >
                      {/* Arrow Icon */}
                      <ChevronsRight
                        size={16}
                        className="transition-all text-muted-foreground text-primary
                                  group-hover:text-primary
                                  group-hover:translate-x-1"
                      />

                      {/* Link Text */}
                      <span className="transition-transform group-hover:translate-x-1">
                        {item.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <div className="space-y-2">
                <a
                  href="mailto:contact@jawdamed.com"
                  className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  contact@jawdamed.com
                </a>
                <div className="flex space-x-4 pt-2">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <span className="sr-only">LinkedIn</span>
                    <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border/50">
            <p className="text-sm text-center text-muted-foreground">
              © {new Date().getFullYear()} Jawda Med. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
