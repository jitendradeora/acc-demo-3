"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';

import { Menu, X, Globe, Search, Mail, TrendingUp, ChevronDown, History } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SocialIcon } from './Footer';
import { NavPanel } from './NavPanel';
import type { NavHighlights } from '@/lib/actions/site/navHighlightsAction';
import fallbackLogoAsset from '@/assets/logo-dark.svg';

// Next.js returns SVG static imports as a plain URL string — access it directly.
const fallbackLogo: string =
  typeof fallbackLogoAsset === "string"
    ? fallbackLogoAsset
    : (fallbackLogoAsset as any)?.src ?? "/logo.png";

const popularSearches = ['الشارقة', 'أمسية شعرية', 'الخط العربي', 'فعاليات 2026', 'سلطان القاسمي'];

interface NavLink {
  title: string;
  path: string;
  children?: NavLink[];
}

interface HeaderProps {
  logoUrl?: string;
  siteName?: string;
  navLinks?: NavLink[];
  navHighlights?: NavHighlights;
  socialLinks?: { iconName: string; url: string }[];
  hasNewsletter?: boolean;
}

export const Header = ({ logoUrl, siteName, navLinks, navHighlights, socialLinks, hasNewsletter }: HeaderProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [today, setToday] = useState('');
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const menuTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const router = useRouter();
  const pathname = usePathname();

  // Set after mount: pages are cached, so a server-rendered date would go stale
  useEffect(() => {
    setToday(new Date().toLocaleDateString('ar-AE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll(); // Check initial scroll position on mount/refresh
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // navLinks and social links come from props (fetched server-side from WordPress)

  // A short delay keeps the drop-downs from flashing as the pointer passes by
  const scheduleMenu = (path: string | null, delay: number) => {
    clearTimeout(menuTimer.current);
    menuTimer.current = setTimeout(() => setOpenMenu(path), delay);
  };

  useEffect(() => () => clearTimeout(menuTimer.current), []);

  const closeMenu = () => {
    clearTimeout(menuTimer.current);
    setOpenMenu(null);
  };

  /** Drop-down content for a menu item: its WordPress sub-items and latest stories. */
  const getPanel = (link: NavLink) => {
    const highlights = navHighlights?.[link.path.replace(/\/$/, '')];
    const children = link.children?.map(({ title, path }) => ({ title, url: path })) ?? [];
    if (!highlights?.stories.length && children.length === 0) return null;
    return {
      stories: highlights?.stories ?? [],
      links: children.length > 0 ? children : highlights?.links,
    };
  };

  const openLink = navLinks?.find((link) => link.path === openMenu);
  const openPanel = openLink ? getPanel(openLink) : null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const isLinkActive = (path: string) => {
    const defaultPath = path || '/';
    // Remove trailing slashes for robust comparison
    const normalizedPath = defaultPath.replace(/\/$/, '') || '/';
    const normalizedPathname = pathname?.replace(/\/$/, '') || '/';

    if (normalizedPath === '/') {
      return normalizedPathname === '/';
    }
    return normalizedPathname === normalizedPath || normalizedPathname.startsWith(`${normalizedPath}/`);
  };

  return (
    <>
      <header className={`on-purple sticky top-0 z-50 text-white transition-shadow duration-300 ${scrolled ? 'shadow-xl' : ''}`}>
        <div
          className="relative bg-club-purple"
          onMouseLeave={() => scheduleMenu(null, 200)}
          onKeyDown={(e) => { if (e.key === 'Escape') closeMenu(); }}
        >
          <div className="container max-w-7xl mx-auto px-4 md:px-6">
            {/* Mobile layout: Menu (right) | Logo (centered) | Search (left) */}
            <div className="grid grid-cols-3 items-center h-18 lg:hidden">
              <div className="flex items-center justify-start">
                <button
                  className="p-2 -ms-2 cursor-pointer"
                  onClick={() => setIsOpen(true)}
                >
                  <Menu size={28} />
                </button>
              </div>
              <div className="flex justify-center">
                <Link href="/" className="flex items-center justify-center">
                  <img src={logoUrl || fallbackLogo} alt={siteName} className="h-14 w-auto brightness-0 invert" />
                </Link>
              </div>
              <div className="flex justify-end">
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 -me-2 cursor-pointer"
                >
                  <Search size={24} />
                </button>
              </div>
            </div>

            {/* Desktop layout */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6 h-20">
              <Link href="/" className="shrink-0">
                <img src={logoUrl || fallbackLogo} alt={siteName} className="h-15 w-auto brightness-0 invert" />
              </Link>
              <nav className="flex grow items-center justify-between xl:justify-start xl:gap-0.5">
                {navLinks && navLinks.map((link) => {
                  const active = isLinkActive(link.path);
                  const hasPanel = getPanel(link) !== null;
                  const expanded = openMenu === link.path;
                  return (
                    <div
                      key={link.path}
                      onMouseEnter={() => scheduleMenu(hasPanel ? link.path : null, expanded ? 0 : 150)}
                      className={`flex items-center rounded-lg transition-colors ${active ? 'bg-primary text-white' : `text-white hover:bg-white/15 ${expanded ? 'bg-white/15' : ''}`}`}
                    >
                      <Link
                        href={link.path}
                        onClick={closeMenu}
                        className={`px-2 xl:px-2.5 py-2 whitespace-nowrap font-bold text-[0.9375rem] xl:text-base ${hasPanel ? 'pe-0.5 xl:pe-0.5' : ''}`}
                      >
                        {link.title}
                      </Link>
                      {hasPanel && (
                        <button
                          type="button"
                          aria-expanded={expanded}
                          aria-controls="nav-panel"
                          aria-label={`قائمة ${link.title}`}
                          onClick={() => {
                            clearTimeout(menuTimer.current);
                            setOpenMenu(expanded ? null : link.path);
                          }}
                          className="cursor-pointer self-stretch rounded-lg ps-0.5 pe-1.5"
                        >
                          <ChevronDown size={15} strokeWidth={2.5} className={`transition-transform ${expanded ? 'rotate-180' : ''}`} />
                        </button>
                      )}
                    </div>
                  );
                })}
              </nav>
              {hasNewsletter && (
                <a
                  href="#newsletter"
                  className="hidden xl:flex shrink-0 items-center gap-2 rounded-lg bg-club-blue px-4 py-2 font-bold text-primary transition-colors hover:bg-white"
                >
                  <Mail size={18} />
                  <span>اشترك الآن</span>
                </a>
              )}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="shrink-0 p-2.5 rounded-lg cursor-pointer transition-colors hover:bg-white/15"
              >
                <Search size={22} />
              </button>
            </div>
          </div>
          {openLink && openPanel && (
            <div className="hidden lg:block" onClick={(e) => { if ((e.target as HTMLElement).closest('a')) closeMenu(); }}>
              <NavPanel id="nav-panel" title={openLink.title} path={openLink.path} content={openPanel} />
            </div>
          )}
        </div>
        <div className="bg-club-blue text-primary">
          <div className="container max-w-7xl mx-auto px-4 md:px-6 flex h-9.5 items-center gap-6 text-sm">
            <span className="hidden lg:block shrink-0 font-medium min-w-36">{today}</span>
            <div className="flex min-w-0 grow items-center overflow-x-auto no-scrollbar">
              <TrendingUp size={16} className="shrink-0 me-3 -scale-x-100" aria-hidden="true" />
              {popularSearches.map((tag, i) => (
                <React.Fragment key={tag}>
                  {i > 0 && <span className="mx-3 opacity-45" aria-hidden="true">/</span>}
                  <button
                    type="button"
                    onClick={() => router.push(`/search?q=${encodeURIComponent(tag)}`)}
                    className="shrink-0 whitespace-nowrap font-medium cursor-pointer hover:underline underline-offset-4"
                  >
                    {tag}
                  </button>
                </React.Fragment>
              ))}
            </div>
            <Link
              href="/reading-history"
              className="flex shrink-0 items-center gap-1.5 font-bold hover:underline underline-offset-4"
            >
              <History size={16} aria-hidden="true" />
              سجل القراءة
            </Link>
            <div className="hidden md:flex shrink-0 items-center gap-4 border-s border-primary/25 ps-6">
              {socialLinks?.map((social) => (
                <a
                  key={social.url}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-club-purple"
                >
                  <SocialIcon name={social.iconName.toLowerCase()} size={17} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer (Right to Left) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-primary/70 z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-background z-[70] shadow-2xl flex flex-col"
            >
              <div className="on-purple h-18 px-6 flex items-center justify-between bg-club-purple text-white">
                <div className="flex items-center gap-2">

                  <span className="font-bold">{siteName}</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="p-2 -me-2 cursor-pointer">
                  <X size={24} />
                </button>
              </div>

              <div className="grow overflow-y-auto px-6 py-2">
                <nav className="flex flex-col divide-y divide-border">
                  {navLinks && navLinks.map((link) => {
                    const active = isLinkActive(link.path);
                    return (
                      <Link
                        key={link.path}
                        href={link.path}
                        onClick={() => setIsOpen(false)}
                        className={`text-lg font-bold py-3.5 flex items-center justify-between transition-colors ${active ? 'text-club-purple' : 'text-primary hover:text-club-purple'
                          }`}
                      >
                        <span>{link.title}</span>
                        {active && (
                          <motion.div
                            animate={{ x: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="text-club-purple"
                          >
                            <Globe size={16} />
                          </motion.div>
                        )}
                      </Link>
                    );
                  })}
                  <Link
                    href="/reading-history"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-2.5 py-3.5 text-lg font-bold text-primary hover:text-club-purple"
                  >
                    <History size={20} className="text-club-purple" aria-hidden="true" />
                    سجل القراءة ومحفوظاتي
                  </Link>
                </nav>
              </div>

              <div className="px-6 py-5 bg-secondary">
                <p className="text-sm text-muted-foreground font-bold text-center">تابعونا على منصات التواصل</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


      {/* Search Popup */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="on-purple fixed inset-0 bg-club-purple z-[100] flex items-center justify-center p-4"
          >
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute top-8 left-8 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              <X size={40} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-4xl"
            >
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  autoFocus
                  type="text"
                  placeholder="ما الذي تبحث عنه؟..."
                  className="w-full bg-transparent border-b-4 border-white/40 pb-4 pe-14 text-2xl md:text-4xl font-bold text-white placeholder:text-white/60 focus:outline-none focus:border-club-blue transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="absolute left-0 top-0 h-full flex items-center text-white/80 hover:text-club-blue transition-colors cursor-pointer">
                  <Search size={40} />
                </button>
              </form>
              <div className="mt-8 flex flex-wrap gap-3">
                <span className="text-white/80 text-sm font-bold ml-4">عمليات بحث شائعة:</span>
                {popularSearches.map(tag => (
                  <button
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      router.push(`/search?q=${tag}`);
                      setIsSearchOpen(false);
                    }}
                    className="text-white text-sm hover:text-club-blue hover:underline cursor-pointer"
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
