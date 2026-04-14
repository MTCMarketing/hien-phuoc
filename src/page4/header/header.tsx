import React, { useState, useEffect } from 'react';
import { useCMS } from '../../contexts/CMSContext';
import { NavItem } from '../../contexts/types';
import './header.css'

interface HeaderProps {
  activeNav?: string;
}

const Header4: React.FC<HeaderProps> = ({ activeNav = 'home' }) => {
  const { displayData } = useCMS();
  const headerContent = displayData.global.headerContent;
  const headerData = displayData.pages.page4.header;

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDropdown = (dropdown: string) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const toggleMobileDropdown = (dropdown: string) => {
    setMobileDropdown(mobileDropdown === dropdown ? null : dropdown);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  };

  return (
    <>
      <header className={`headerpage4-header ${isScrolled ? 'headerpage4-scrolled' : ''}`}>
        <div className="headerpage4-header-container">
          <div className="headerpage4-logo-container" onClick={() => window.location.href = '/'}>
            <div className="headerpage4-logo-icon">
              <img src={headerContent.logoImage} alt="SBU Logo" />
            </div>
            <div className="headerpage4-logo-text">
              <div className="headerpage4-logo-vietnamese">{headerContent.logoVietnamese}</div>
              <div className="headerpage4-logo-english">{headerContent.logoEnglish}</div>
            </div>
          </div>

          <nav className={`headerpage4-desktop-nav ${mobileMenuOpen ? 'headerpage4-mobile-open' : ''}`}>
            <ul className="headerpage4-nav-list">
              {headerContent.navigationItems.map((navItem: NavItem) => (
                navItem.isDropdown ? (
                  <li
                    key={navItem.id}
                    className={`headerpage4-nav-item headerpage4-dropdown ${activeDropdown === navItem.id ? 'headerpage4-active' : ''}`}
                    onMouseEnter={() => setActiveDropdown(navItem.id)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      className="headerpage4-dropdown-toggle"
                      onClick={() => toggleDropdown(navItem.id)}
                      aria-expanded={activeDropdown === navItem.id}
                    >
                      {navItem.label}
                      <svg className="headerpage4-dropdown-arrow" width="10" height="6" viewBox="0 0 10 6" fill="none">
                        <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </button>
                    {navItem.dropdownItems && (
                      <div className="headerpage4-dropdown-menu">
                        {navItem.dropdownItems.map((dropItem: any) => (
                          <a key={dropItem.id} href={dropItem.href} className="headerpage4-dropdown-item">
                            {dropItem.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={navItem.id} className={`headerpage4-nav-item ${activeNav === navItem.id ? 'headerpage4-active' : ''}`}>
                    <a href={navItem.href} className="headerpage4-nav-link">{navItem.label}</a>
                  </li>
                )
              ))}
            </ul>
          </nav>

          <div className="headerpage4-mobile-controls">
            <button className="headerpage4-mobile-search-toggle" aria-label="Search">
              <svg width="37" height="37" viewBox="0 0 24 24" fill="none">
                <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
                <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <button
              className="headerpage4-mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`headerpage4-menu-line ${mobileMenuOpen ? 'headerpage4-open' : ''}`}></span>
              <span className={`headerpage4-menu-line ${mobileMenuOpen ? 'headerpage4-open' : ''}`}></span>
              <span className={`headerpage4-menu-line ${mobileMenuOpen ? 'headerpage4-open' : ''}`}></span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section - Only render if published */}
      {headerData.published && (
        <section
          className="headerpage4-hero"
          style={{
            '--desktop-bg': `url('${headerData.backgroundImage}')`,
            '--mobile-bg': `url('${headerData.mobileBackgroundImage || headerData.backgroundImage}')`
          } as React.CSSProperties}
        >
          <div className="headerpage4-hero-overlay"></div>
          <div className="headerpage4-hero-content">
            <h1 className="headerpage4-hero-title">
              <span className="headerpage4-title-desktop">
                {headerData.title.split('\n').map((line: string, i: number) => (
                  <span key={i} className={`headerpage4-title-line-${i + 1}`}>{line}<br /></span>
                ))}
              </span>
              <span className="headerpage4-title-mobile">{headerData.mobileTitle || headerData.title.split('\n')[0]}</span>
            </h1>
          </div>
        </section>
      )}

      {/* Mobile Menu Overlay */}
      <div className={`headerpage4-mobile-menu-overlay ${mobileMenuOpen ? 'headerpage4-active' : ''}`} onClick={closeMobileMenu}></div>
      <div className={`headerpage4-mobile-menu ${mobileMenuOpen ? 'headerpage4-active' : ''}`}>
        <div className="headerpage4-mobile-menu-header">
          <div className="headerpage4-mobile-logo">
            <div className="headerpage4-logo-icon">
              <img src={headerContent.logoImage} alt="SBU Logo" />
            </div>
            <div className="headerpage4-mobile-logo-text">
              <div>{headerContent.logoVietnamese}</div>
              <div>{headerContent.logoEnglish}</div>
            </div>
          </div>
          <button className="headerpage4-mobile-menu-close" onClick={closeMobileMenu} aria-label="Close menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <ul className="headerpage4-mobile-nav-list">
          {headerContent.navigationItems.map((navItem: NavItem) => (
            navItem.isDropdown ? (
              <li key={navItem.id} className={`headerpage4-mobile-nav-item headerpage4-mobile-dropdown ${mobileDropdown === navItem.id ? 'headerpage4-active' : ''}`}>
                <button
                  className="headerpage4-mobile-dropdown-toggle"
                  onClick={() => toggleMobileDropdown(navItem.id)}
                  aria-expanded={mobileDropdown === navItem.id}
                >
                  {navItem.label}
                  <svg className="headerpage4-dropdown-arrow" width="10" height="6" viewBox="0 0 10 6" fill="none">
                    <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <div className="headerpage4-mobile-dropdown-menu">
                  {navItem.dropdownItems?.map((dropItem: any) => (
                    <a key={dropItem.id} href={dropItem.href} className="headerpage4-mobile-dropdown-item" onClick={closeMobileMenu}>
                      {dropItem.label}
                    </a>
                  ))}
                </div>
              </li>
            ) : (
              <li key={navItem.id} className="headerpage4-mobile-nav-item">
                <a href={navItem.href} className="headerpage4-mobile-nav-link" onClick={closeMobileMenu}>{navItem.label}</a>
              </li>
            )
          ))}
        </ul>
      </div>
    </>
  );
};

export default Header4;