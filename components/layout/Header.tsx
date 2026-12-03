'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getImage } from '@/content/images';
import { NAV_ITEMS } from '@/content/nav';
import styles from './Header.module.css';

const LOGO_IDS = ['logo/anchor', 'logo/bubbles', 'logo/lighthouse'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Esc closes the menu and puts focus back on the button that opened it.
  const closeAndRestoreFocus = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;

    // Stop the page behind the menu from scrolling, and move focus into the menu.
    document.body.style.overflow = 'hidden';
    headerRef.current?.querySelector<HTMLAnchorElement>('#site-menu a')?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        closeAndRestoreFocus();
        return;
      }
      if (event.key !== 'Tab' || !headerRef.current) return;

      // Focus trap: Tab and Shift+Tab loop through logo, button and menu links only.
      const focusable = Array.from(headerRef.current.querySelectorAll<HTMLElement>('a, button'));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, closeAndRestoreFocus]);

  return (
    <header className={styles.header} ref={headerRef}>
      <div className={styles.bar}>
        <Link href="/" className={styles.logo} aria-label="Cultre Boat, home">
          {LOGO_IDS.map((id) => {
            const icon = getImage(id);
            return (
              <Image
                key={id}
                src={icon.src}
                width={icon.width}
                height={icon.height}
                alt=""
                className={styles.logoIcon}
                priority
              />
            );
          })}
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            {open ? (
              <path d="M6 6l16 16M22 6L6 22" />
            ) : (
              <path d="M4 8h20M4 14h20M4 20h20" />
            )}
          </svg>
        </button>
      </div>

      {/* inert = hidden from keyboard and screen readers while the menu is closed */}
      <nav id="site-menu" aria-label="Main" className={`${styles.overlay} ${open ? styles.open : ''}`} inert={!open}>
        <ul className={styles.list}>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={styles.link}
                aria-current={pathname === item.href ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
