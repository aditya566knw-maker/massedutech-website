import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, Sun, Moon, ChevronDown, Sparkles, Building, GraduationCap, Laptop, BookOpen, Brain, Terminal, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useScrolled } from '@/hooks/useScrolled';
import { useTheme } from '@/context/ThemeContext';
import { NAV_ITEMS, ROUTES, COMPANY } from '@/constants';
import { Logo } from './Logo';
import styles from './Navbar.module.scss';

export function Navbar() {
  const scrolled = useScrolled(8);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const menuDetails: Record<string, Array<{ label: string; desc: string; path: string; icon: any }>> = {
    Solutions: [
      { label: 'Institutions & Universities', desc: 'Unified ERP and Student Info Systems.', path: ROUTES.institutions, icon: GraduationCap },
      { label: 'K-12 School Systems', desc: 'Manage attendance, grading, and parents.', path: ROUTES.students, icon: Building },
      { label: 'Corporate Academies', desc: 'Employee upskilling and assessment pipelines.', path: ROUTES.corporate, icon: Laptop }
    ],
    Products: [
      { label: 'AI Grading Assistant', desc: 'Auto-grade student work with custom feedback.', path: ROUTES.products, icon: Brain },
      { label: 'Learning Management (LMS)', desc: 'Interactive courses and digital classrooms.', path: ROUTES.products, icon: BookOpen },
      { label: 'ERP & Administration', desc: 'Admissions, billing, HR, and registrar.', path: ROUTES.products, icon: Terminal },
      { label: 'Advanced Analytics', desc: 'Predictive student performance dashboards.', path: ROUTES.products, icon: BarChart2 }
    ]
  };

  const mockSearchResults = [
    { title: 'LMS Platform', category: 'Products', path: ROUTES.products },
    { title: 'AI Essay Grader', category: 'AI Tools', path: ROUTES.products },
    { title: 'University ERP System', category: 'Solutions', path: ROUTES.institutions },
    { title: 'Student Progress Dashboard', category: 'Analytics', path: ROUTES.products },
    { title: 'Contact Sales / Request Demo', category: 'General', path: ROUTES.contact }
  ].filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <>
      <header className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link to={ROUTES.home} className={styles.brand} aria-label={`${COMPANY.name} home`}>
            <Logo />
            <span>{COMPANY.name}</span>
          </Link>

          <nav className={styles.menu} aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const hasSubmenu = item.label === 'Solutions' || item.label === 'Products';
              const itemsList = menuDetails[item.label] || [];

              return (
                <div
                  key={item.label}
                  className={styles.menuItem}
                  onMouseEnter={() => hasSubmenu && setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <NavLink 
                    to={item.path} 
                    className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                    onClick={(e) => {
                      if (hasSubmenu) {
                        e.preventDefault();
                      }
                    }}
                  >
                    {item.label}
                    {hasSubmenu && <ChevronDown size={14} className={styles.chevron} />}
                  </NavLink>

                  <AnimatePresence>
                    {hasSubmenu && openMenu === item.label && (
                      <motion.div
                        className={styles.mega}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                      >
                        <div className={styles.megaGrid}>
                          <div className={styles.megaLinks}>
                            {itemsList.map((c) => (
                              <Link key={c.label} to={c.path} className={styles.megaCard} onClick={() => setOpenMenu(null)}>
                                <span className={styles.megaIcon}>
                                  <c.icon size={20} />
                                </span>
                                <div>
                                  <span className={styles.megaLabel}>{c.label}</span>
                                  <span className={styles.megaDesc}>{c.desc}</span>
                                </div>
                              </Link>
                            ))}
                          </div>
                          
                          <div className={styles.megaFeatured}>
                            <div className={styles.featuredBadge}>
                              <Sparkles size={12} /> Featured Release
                            </div>
                            <h3>AI Auto-Grading v2.5</h3>
                            <p>Automate essay feedback with rubric calibration. Now with 14 language options.</p>
                            <Link to={ROUTES.products} className={styles.featuredLink} onClick={() => setOpenMenu(null)}>
                              Explore AI Assistant &rarr;
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className={styles.actions}>
            <button className={styles.iconBtn} aria-label="Search" onClick={() => setSearchOpen(true)}>
              <Search size={18} />
            </button>
            <button className={styles.iconBtn} aria-label="Toggle theme" onClick={toggle}>
              {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Button to={ROUTES.contact} variant="primary" size="sm">Book Demo</Button>
            <button className={styles.mobileToggle} aria-label="Open menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              className={styles.mobileMenu}
              initial={{ opacity: 0, y: -10 }} 
              animate={{ opacity: 1, y: 0 }} 
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {NAV_ITEMS.map((item) => (
                <NavLink key={item.path} to={item.path} onClick={() => setMobileOpen(false)} className={styles.mobileLink}>
                  {item.label}
                </NavLink>
              ))}
              <NavLink to={ROUTES.contact} onClick={() => setMobileOpen(false)} className={styles.mobileLink}>
                Book a Demo
              </NavLink>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Global Interactive Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div 
            className={styles.searchOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className={styles.searchContainer}
              initial={{ opacity: 0, y: -24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              <div className={styles.searchHeader}>
                <Search size={20} className={styles.searchIconActive} />
                <input 
                  type="text" 
                  placeholder="Search products, portals, documentation..." 
                  className={styles.searchInput}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                />
                <button className={styles.searchClose} onClick={() => { setSearchOpen(false); setSearchQuery(''); }}>
                  <X size={20} />
                </button>
              </div>

              <div className={styles.searchResults}>
                {searchQuery ? (
                  <>
                    <h4 className={styles.searchSectionTitle}>Matches</h4>
                    {mockSearchResults.length > 0 ? (
                      mockSearchResults.map((res, idx) => (
                        <Link 
                          key={idx} 
                          to={res.path} 
                          className={styles.searchResultItem}
                          onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                        >
                          <span className={styles.searchItemName}>{res.title}</span>
                          <span className={styles.searchItemCat}>{res.category}</span>
                        </Link>
                      ))
                    ) : (
                      <div className={styles.searchNoResult}>No matches found for "{searchQuery}"</div>
                    )}
                  </>
                ) : (
                  <>
                    <h4 className={styles.searchSectionTitle}>Quick Links</h4>
                    <div className={styles.searchQuickGrid}>
                      <Link to={ROUTES.products} className={styles.searchQuickItem} onClick={() => setSearchOpen(false)}>
                        <Brain size={16} /> AI Grading
                      </Link>
                      <Link to={ROUTES.institutions} className={styles.searchQuickItem} onClick={() => setSearchOpen(false)}>
                        <GraduationCap size={16} /> University ERP
                      </Link>
                      <Link to={ROUTES.contact} className={styles.searchQuickItem} onClick={() => setSearchOpen(false)}>
                        <Laptop size={16} /> Request Live Demo
                      </Link>
                    </div>
                  </>
                )}
              </div>
              <div className={styles.searchFooter}>
                <span>Press <kbd>ESC</kbd> to exit</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
