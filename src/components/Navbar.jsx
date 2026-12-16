import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X, Globe, Check, Languages } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTreks, CURRENCY_RATES } from '../context/TreksContext';

const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'ja', label: '日本語', short: 'JA' },
  { code: 'zh-CN', label: '中文', short: '中文' },
];

function getInitialLanguage() {
  const match = document.cookie.match(/googtrans=\/en\/([^;]+)/);
  return match && match[1] ? match[1] : 'en';
}

function clearAllGoogTransCookies() {
  const host = window.location.hostname;
  const parts = host.split('.');
  const domains = ['', host, `.${host}`];
  if (parts.length >= 2) {
    const rootDomain = parts.slice(-2).join('.');
    domains.push(rootDomain, `.${rootDomain}`);
  }
  domains.forEach((d) => {
    const domainAttr = d ? `; domain=${d}` : '';
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/${domainAttr}`;
  });
}

function setGoogTransCookie(langCode) {
  clearAllGoogTransCookies();
  if (langCode === 'en') return;

  const host = window.location.hostname;
  const parts = host.split('.');
  document.cookie = `googtrans=/en/${langCode}; path=/`;
  if (parts.length >= 2) {
    const rootDomain = parts.slice(-2).join('.');
    document.cookie = `googtrans=/en/${langCode}; path=/; domain=.${rootDomain}`;
  }
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [treksDropdown, setTreksDropdown] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(getInitialLanguage);

  const currencyRef = useRef(null);
  const langRef = useRef(null);

  const { currency, setCurrency } = useTreks();
  const location = useLocation();
  const navigate = useNavigate();

  const isHeroDarkPage =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    location.pathname.startsWith('/treks/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (currencyRef.current && !currencyRef.current.contains(e.target)) {
        setCurrencyOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setTreksDropdown(false);
    setCurrencyOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  const handleLanguageChange = (langCode) => {
    setLangOpen(false);
    setCurrentLang(langCode);
    setGoogTransCookie(langCode);

    const combo = document.querySelector('.goog-te-combo');
    if (langCode === 'en') {
      window.location.reload();
      return;
    }

    if (combo) {
      combo.value = langCode;
      combo.dispatchEvent(new Event('change'));
    } else {
      window.location.reload();
    }
  };

  const handleExpeditionsClick = (e) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('expeditions');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/#expeditions');
    }
  };

  const navLinkClass = ({ isActive }) =>
    `relative py-1 text-xs xl:text-sm font-medium tracking-wide whitespace-nowrap transition-colors duration-200 ${
      isActive ? 'text-white' : 'text-white/85 hover:text-white'
    }`;

  const activeLangObj = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isHeroDarkPage
            ? 'bg-[#2C4A3B]/95 backdrop-blur-md border-b border-white/15 shadow-lg py-3'
            : 'bg-transparent py-0'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 xl:px-12 flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            className={`notranslate flex items-center gap-2.5 shrink-0 group ${
              scrolled || !isHeroDarkPage ? '' : 'py-5'
            }`}
          >
            <svg
              width="34"
              height="24"
              viewBox="0 0 38 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-white group-hover:text-[#E87A56] transition-colors duration-300"
            >
              <path
                d="M2 25L13.5 5L20.5 16.5L25.5 9L36 25H2Z"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M10.5 16.5L14 14L17 17.5"
                stroke="#E87A56"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="text-white font-semibold text-base xl:text-lg tracking-tight leading-none whitespace-nowrap">
              AscentK2 <span className="text-[#E87A56]">Treks</span>
            </span>
          </Link>

          {/* Center: Top Frosted Dock */}
          <nav
            className={`hidden lg:flex items-center transition-all duration-300 ${
              scrolled || !isHeroDarkPage
                ? 'gap-4 xl:gap-7 py-1'
                : 'bg-[#2C4A3B]/55 backdrop-blur-md border-b border-x border-white/20 px-7 xl:px-10 pt-4 pb-4 rounded-b-[28px] shadow-xl gap-4 xl:gap-6'
            }`}
          >
            <NavLink to="/" end className={navLinkClass}>
              {({ isActive }) => (
                <span className="relative">
                  Home
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#E87A56] rounded-full" />
                  )}
                </span>
              )}
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setTreksDropdown(true)}
              onMouseLeave={() => setTreksDropdown(false)}
            >
              <NavLink
                to="/treks"
                className={({ isActive }) =>
                  `flex items-center gap-1 py-1 text-xs xl:text-sm font-medium tracking-wide whitespace-nowrap transition-colors ${
                    isActive ? 'text-white' : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative">
                      Treks
                      {isActive && (
                        <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#E87A56] rounded-full" />
                      )}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                  </>
                )}
              </NavLink>

              <AnimatePresence>
                {treksDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-0 top-full pt-3 w-60"
                  >
                    <div className="bg-[#2C4A3B]/95 backdrop-blur-lg border border-white/15 rounded-xl p-2 shadow-2xl">
                      <Link
                        to="/treks/k2-base-camp"
                        className="block px-3.5 py-2.5 text-xs font-medium text-white/90 hover:text-[#E87A56] hover:bg-white/10 rounded-lg transition"
                      >
                        K2 Base Camp Trek · 19 Days
                      </Link>
                      <Link
                        to="/treks/shimshal-pass"
                        className="block px-3.5 py-2.5 text-xs font-medium text-white/90 hover:text-[#E87A56] hover:bg-white/10 rounded-lg transition"
                      >
                        Shimshal Pass · 19 Days
                      </Link>
                      <Link
                        to="/treks/karakoram-grand-traverse"
                        className="block px-3.5 py-2.5 text-xs font-medium text-white/90 hover:text-[#E87A56] hover:bg-white/10 rounded-lg transition"
                      >
                        Karakoram Grand Traverse · 24 Days
                      </Link>
                      <div className="my-1 border-t border-white/15" />
                      <Link
                        to="/treks"
                        className="block px-3.5 py-2 text-xs font-semibold text-[#E87A56] hover:bg-white/10 rounded-lg transition"
                      >
                        View All Treks →
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <a
              href="/#expeditions"
              onClick={handleExpeditionsClick}
              className="flex items-center gap-1 py-1 text-xs xl:text-sm font-medium tracking-wide whitespace-nowrap text-white/85 hover:text-white transition-colors"
            >
              <span>Expeditions</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-80" />
            </a>

            <NavLink to="/journal" className={navLinkClass}>
              {({ isActive }) => (
                <span className="relative">
                  Journal
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#E87A56] rounded-full" />
                  )}
                </span>
              )}
            </NavLink>

            <NavLink to="/about" className={navLinkClass}>
              {({ isActive }) => (
                <span className="relative">
                  About Us
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#E87A56] rounded-full" />
                  )}
                </span>
              )}
            </NavLink>

            <NavLink to="/contact" className={navLinkClass}>
              {({ isActive }) => (
                <span className="relative">
                  Contact
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#E87A56] rounded-full" />
                  )}
                </span>
              )}
            </NavLink>
          </nav>

          {/* Right: Language + Currency + Plan Your Trek CTA */}
          <div className={`flex items-center gap-2 shrink-0 ${scrolled || !isHeroDarkPage ? '' : 'py-4'}`}>
            {/* Language Switcher */}
            <div ref={langRef} className="relative hidden sm:block notranslate">
              <button
                type="button"
                onClick={() => setLangOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 bg-[#2C4A3B]/80 hover:bg-[#2C4A3B] backdrop-blur-md border border-white/25 hover:border-[#E87A56] rounded-full px-3 py-2 text-white text-xs font-semibold transition"
              >
                <Languages className="w-3.5 h-3.5 text-[#E87A56]" />
                <span>{activeLangObj.short}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/75 transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-40 bg-[#2C4A3B]/95 backdrop-blur-xl border border-white/20 rounded-xl p-1.5 shadow-2xl z-50"
                  >
                    {LANGUAGES.map((lang) => {
                      const active = currentLang === lang.code;
                      return (
                        <button
                          key={lang.code}
                          type="button"
                          onClick={() => handleLanguageChange(lang.code)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition ${
                            active
                              ? 'bg-[#3B6E54] text-[#E87A56]'
                              : 'text-white/90 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{lang.label}</span>
                          {active && <Check className="w-3.5 h-3.5 text-[#E87A56]" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Currency Switcher */}
            <div ref={currencyRef} className="relative hidden sm:block notranslate">
              <button
                type="button"
                onClick={() => setCurrencyOpen((o) => !o)}
                className="inline-flex items-center gap-1.5 bg-[#2C4A3B]/80 hover:bg-[#2C4A3B] backdrop-blur-md border border-white/25 hover:border-[#E87A56] rounded-full px-3 py-2 text-white text-xs font-semibold transition"
              >
                <Globe className="w-3.5 h-3.5 text-[#E87A56]" />
                <span>{currency}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-white/75 transition-transform ${
                    currencyOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {currencyOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="absolute right-0 mt-2 w-36 bg-[#2C4A3B]/95 backdrop-blur-xl border border-white/20 rounded-xl p-1.5 shadow-2xl z-50"
                  >
                    {Object.entries(CURRENCY_RATES).map(([code, info]) => {
                      const active = currency === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            setCurrency(code);
                            setCurrencyOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition ${
                            active
                              ? 'bg-[#3B6E54] text-[#E87A56]'
                              : 'text-white/90 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>
                            {code} ({info.symbol.trim()})
                          </span>
                          {active && <Check className="w-3.5 h-3.5 text-[#E87A56]" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-2.5 bg-[#E87A56] hover:bg-[#F29172] text-[#2C4A3B] font-semibold text-xs xl:text-sm pl-4 xl:pl-5 pr-1.5 py-1.5 rounded-full transition-all duration-300 shadow-lg group whitespace-nowrap"
            >
              <span>Plan Your Trek</span>
              <span className="w-7 h-7 xl:w-8 xl:h-8 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3.5 h-3.5 xl:w-4 xl:h-4" />
              </span>
            </Link>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2.5 rounded-full bg-[#2C4A3B]/80 border border-white/20 text-white hover:border-[#E87A56] transition"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-[#3B6E54] text-white p-6 flex flex-col justify-between border-l border-white/15 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/15">
                  <span className="notranslate font-serif text-xl font-semibold">
                    AscentK2 <span className="text-[#E87A56]">Treks</span>
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-full bg-white/15 hover:bg-white/25 transition"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="mt-6 flex flex-col gap-3">
                  <Link to="/" className="text-lg font-medium py-2 border-b border-white/15 hover:text-[#E87A56]">
                    Home
                  </Link>
                  <Link to="/treks" className="text-lg font-medium py-2 border-b border-white/15 hover:text-[#E87A56]">
                    All Treks
                  </Link>
                  <a
                    href="/#expeditions"
                    onClick={handleExpeditionsClick}
                    className="text-lg font-medium py-2 border-b border-white/15 hover:text-[#E87A56]"
                  >
                    Expeditions
                  </a>
                  <Link to="/journal" className="text-lg font-medium py-2 border-b border-white/15 hover:text-[#E87A56]">
                    Journal &amp; Guides
                  </Link>
                  <Link to="/about" className="text-lg font-medium py-2 border-b border-white/15 hover:text-[#E87A56]">
                    About Us
                  </Link>
                  <Link to="/contact" className="text-lg font-medium py-2 border-b border-white/15 hover:text-[#E87A56]">
                    Contact
                  </Link>
                </div>

                <div className="mt-5 bg-white/10 px-4 py-3 rounded-lg notranslate space-y-2">
                  <span className="block text-xs uppercase tracking-wider text-white/80">
                    Language
                  </span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {LANGUAGES.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => handleLanguageChange(lang.code)}
                        className={`px-2 py-1.5 rounded text-xs font-semibold ${
                          currentLang === lang.code
                            ? 'bg-[#E87A56] text-[#2C4A3B]'
                            : 'bg-white/10 text-white hover:bg-white/20'
                        }`}
                      >
                        {lang.short}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between bg-white/10 px-4 py-2.5 rounded-lg notranslate">
                  <span className="text-xs uppercase tracking-wider text-white/80">Currency</span>
                  <div className="flex gap-1.5">
                    {Object.keys(CURRENCY_RATES).map((code) => (
                      <button
                        key={code}
                        onClick={() => setCurrency(code)}
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          currency === code
                            ? 'bg-[#E87A56] text-[#2C4A3B]'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/15 mt-6">
                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-between bg-[#E87A56] text-[#2C4A3B] font-semibold px-5 py-3 rounded-full"
                >
                  <span>Plan Your Trek</span>
                  <span className="w-8 h-8 rounded-full bg-[#2C4A3B] text-white flex items-center justify-center">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
                <p className="text-xs text-white/75 mt-4">
                  Sadpara Road, Skardu, Gilgit-Baltistan, Pakistan
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}