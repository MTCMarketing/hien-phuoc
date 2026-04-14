import React, { useState, useMemo } from 'react';
import Header from '../components/header/header';
import Footer from '../components/Footer/Footer';
import { useResolved, ResolvedContentProvider } from '../contexts/ResolvedContentContext';
import { Link } from 'gatsby';
import { EducationContent, EducationItem } from '../contexts/types';
import '../global.css';

/* ── SVG Icon Components ── */
const BookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const GraduationIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10l-10-5L2 10l10 5 10-5z" />
    <path d="M6 12v5c0 0 3 3 6 3s6-3 6-3v-5" />
    <line x1="22" y1="10" x2="22" y2="16" />
  </svg>
);

const EmptyIcon = () => (
  <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
);

const LotusIcon = () => (
  <svg width="40" height="40" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 38c0 0-8-6-8-16C16 12 24 6 24 6s8 6 8 16c0 10-8 16-8 16z" fill="rgba(230,180,34,0.08)" />
    <path d="M24 38c0 0 6-4 12-8c4-3 6-8 4-14" />
    <path d="M24 38c0 0-6-4-12-8c-4-3-6-8-4-14" />
    <circle cx="24" cy="20" r="3" fill="rgba(230,180,34,0.2)" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

const EducationCardInner: React.FC<{ item: any, excerpt: string }> = ({ item, excerpt }) => (
  <>
    <div className="edu-card-top">
      <div className="edu-card-icon">
        <BookIcon />
      </div>
      <div className="edu-card-meta">
        {item.category && (
          <span className="edu-card-cat">{item.category}</span>
        )}
      </div>
    </div>
    <h3 className="edu-card-title">{item.title}</h3>
    {excerpt && (
      <p className="edu-card-desc">{excerpt}</p>
    )}
    <div className="edu-card-bottom">
      <span className="edu-card-date">
        <CalendarIcon />
        {item.date}
      </span>
      <span className="edu-card-more">Chi tiết ›</span>
    </div>
  </>
);

const EducationPageInner = () => {
  const resolved = useResolved();
  const content = resolved.pages.educationPage as EducationContent;
  const items = content.items || [];

  const [visibleCount, setVisibleCount] = useState(15);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = useMemo(() => {
    const cats = new Map<string, number>();
    items.forEach((item: EducationItem) => {
      if (item.category) {
        cats.set(item.category, (cats.get(item.category) || 0) + 1);
      }
    });
    return Array.from(cats.entries()).sort((a, b) => b[1] - a[1]);
  }, [items]);

  // Handle hash navigation
  React.useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash) {
        // Simple mapping or direct search
        const decoded = decodeURIComponent(hash.substring(1)).replace(/[\-–—]/g, ' ');
        
        // Check if it's a category
        const isCat = categories.some(c => c[0].toLowerCase() === decoded.toLowerCase());
        if (isCat) {
          setSelectedCategory(categories.find(c => c[0].toLowerCase() === decoded.toLowerCase())![0]);
          setSearchQuery('');
        } else {
          setSearchQuery(decoded);
          setSelectedCategory('all');
        }

        // Scroll to grid
        const grid = document.querySelector('.edu-grid');
        if (grid) grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, [categories]);

  const allEducation = useMemo(() => {
    return [...items].sort((a: EducationItem, b: EducationItem) => {
      const dateA = a.date ? a.date.split('/').reverse().join('-') : '';
      const dateB = b.date ? b.date.split('/').reverse().join('-') : '';
      return dateB.localeCompare(dateA);
    });
  }, [items]);

  const stripHtml = (html: string) => {
    if (!html) return '';
    return html.replace(/<[^>]*>/g, '').replace(/&[^;]+;/g, ' ').replace(/\\n/g, ' ').trim();
  };

  const normalizeText = (text: string) => {
    return text.normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'd')
      .toLowerCase()
      .trim();
  };

  const filteredEducation = allEducation.filter((item: any) => {
    if (!searchQuery) {
       const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
       return matchesCategory;
    }

    const q = normalizeText(searchQuery);
    const title = normalizeText(item.title || '');
    const cat = normalizeText(item.category || '');
    const excerpt = normalizeText(item.excerpt || '');
    const bodyText = normalizeText(stripHtml(item.body || ''));

    const matchesSearch = title.includes(q) || cat.includes(q) || excerpt.includes(q) || bodyText.includes(q);
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const displayedEducation = filteredEducation.slice(0, visibleCount);

  const getExcerpt = (item: any) => {
    if (item.excerpt) return item.excerpt;
    const plainText = stripHtml(item.body || '');
    return plainText.length > 120 ? plainText.substring(0, 120) + '…' : plainText;
  };

  return (
    <div className="edu-page-root">
      <Header showHero={false} />
      <div style={{ height: '140px' }} />

      <main className="edu-main">

        {/* ── Hero Section ── */}
        <section className="edu-hero">
          <div className="edu-hero-bg" style={{ 
            backgroundImage: `url(${content.header.backgroundImage})`,
            filter: 'brightness(0.4)' 
          }} />
          <div className="edu-hero-inner">
            <div className="edu-hero-badge">
              <LotusIcon />
            </div>
            <span className="edu-hero-kicker">VIỆN PHẬT HỌC BỒ ĐỀ PHẬT QUỐC</span>
            <h1 className="edu-hero-title">{content.header.title || content.sectionTitle}</h1>
            <p className="edu-hero-desc">
              {content.header.subtitle}
            </p>
            <div className="edu-hero-stats">
              <div className="edu-hero-stat">
                <span className="edu-hero-stat-num">{items.length}</span>
                <span className="edu-hero-stat-label">Môn học</span>
              </div>
              <div className="edu-hero-stat-divider" />
              <div className="edu-hero-stat">
                <span className="edu-hero-stat-num">{categories.length}</span>
                <span className="edu-hero-stat-label">Chuyên ngành</span>
              </div>
            </div>
          </div>
        </section>

          {/* ── Search & Filters ── */}
          <section className="edu-toolbar">
            <div className="edu-search-wrapper">
              <span className="edu-search-icon"><SearchIcon /></span>
              <input
                type="text"
                placeholder="Tìm kiếm môn học, kinh, luận..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(15); }}
                className="edu-search"
              />
            </div>
            <div className="edu-filters">
              <button
                className={`edu-filter-chip ${selectedCategory === 'all' ? 'active' : ''}`}
                onClick={() => { setSelectedCategory('all'); setVisibleCount(15); }}
              >
                Tất cả <span className="edu-chip-count">{allEducation.length}</span>
              </button>
              {categories.map(([cat, count]) => (
                <button
                  key={cat}
                  className={`edu-filter-chip ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => { setSelectedCategory(cat); setVisibleCount(15); }}
                >
                  {cat} <span className="edu-chip-count">{count}</span>
                </button>
              ))}
            </div>
          </section>

          {/* ── Results Count ── */}
          <div className="edu-results-bar">
            <span className="edu-results-count">{filteredEducation.length} kết quả</span>
          </div>

          {/* ── Cards Grid ── */}
          <section className="edu-grid">
            {displayedEducation.map((item: any) => {
              const excerpt = getExcerpt(item);
              const linkTo = item.link || (item.slug ? `/education/${item.slug}` : null);

              if (linkTo) {
                return (
                  <Link
                    key={item.id}
                    to={linkTo}
                    className="edu-card"
                  >
                    <EducationCardInner item={item} excerpt={excerpt} />
                  </Link>
                );
              }

              return (
                <div key={item.id} className="edu-card no-link">
                  <EducationCardInner item={item} excerpt={excerpt} />
                </div>
              );
            })}
          </section>

          {/* ── Empty State ── */}
          {filteredEducation.length === 0 && (
            <div className="edu-empty">
              <EmptyIcon />
              <h3>Không tìm thấy kết quả</h3>
              <p>Vui lòng thử lại với từ khóa khác</p>
            </div>
          )}

          {/* ── Load More ── */}
          {visibleCount < filteredEducation.length && (
            <div className="edu-load-more">
              <button
                className="edu-load-btn"
                onClick={() => setVisibleCount(prev => prev + 15)}
              >
                Xem thêm môn học
                <span className="edu-load-remaining">
                  ({filteredEducation.length - visibleCount} còn lại)
                </span>
              </button>
            </div>
          )}



        <style dangerouslySetInnerHTML={{ __html: `
          /* ═══════════════════════════════════════
             EDUCATION PAGE — PREMIUM DESIGN
             ═══════════════════════════════════════ */

          .edu-page-root {
            background: #f6f4ef;
            min-height: 100vh;
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .edu-main {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 24px 100px;
          }

          /* ── Hero ── */
          .edu-hero {
            position: relative;
            border-radius: 28px;
            overflow: hidden;
            margin-bottom: 40px;
            background: linear-gradient(145deg, #1a2a24 0%, #243b32 40%, #2e5043 100%);
          }

          .edu-hero-bg {
            position: absolute;
            inset: 0;
            opacity: 0.04;
            background-image:
              radial-gradient(circle at 20% 50%, rgba(230,180,34,0.4) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(230,180,34,0.3) 0%, transparent 40%),
              url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.6'%3E%3Ccircle cx='40' cy='40' r='1'/%3E%3C/g%3E%3C/svg%3E");
          }

          .edu-hero-inner {
            position: relative;
            z-index: 1;
            text-align: center;
            padding: 72px 40px 64px;
          }

          .edu-hero-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 72px;
            height: 72px;
            border-radius: 20px;
            background: rgba(230, 180, 34, 0.1);
            border: 1px solid rgba(230, 180, 34, 0.2);
            color: #E6B422;
            margin-bottom: 24px;
          }

          .edu-hero-kicker {
            display: block;
            font-size: 11px;
            letter-spacing: 4px;
            color: rgba(230, 180, 34, 0.85);
            font-weight: 600;
            text-transform: uppercase;
            margin-bottom: 16px;
          }

          .edu-hero-title {
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 50px;
            color: #fff;
            margin: 0 0 16px;
            font-weight: 700;
            line-height: 1.15;
            letter-spacing: -0.5px;
          }

          .edu-hero-desc {
            font-size: 17px;
            color: rgba(255,255,255,0.55);
            margin: 0 auto 36px;
            max-width: 520px;
            line-height: 1.7;
          }

          .edu-hero-stats {
            display: inline-flex;
            align-items: center;
            gap: 32px;
            background: rgba(255,255,255,0.06);
            border: 1px solid rgba(255,255,255,0.08);
            border-radius: 16px;
            padding: 20px 40px;
            backdrop-filter: blur(10px);
          }

          .edu-hero-stat {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 4px;
          }

          .edu-hero-stat-num {
            font-family: 'Playfair Display', serif;
            font-size: 32px;
            font-weight: 700;
            color: #E6B422;
          }

          .edu-hero-stat-label {
            font-size: 12px;
            letter-spacing: 1px;
            color: rgba(255,255,255,0.45);
            text-transform: uppercase;
          }

          .edu-hero-stat-divider {
            width: 1px;
            height: 40px;
            background: rgba(255,255,255,0.12);
          }

          /* ── Toolbar ── */
          .edu-toolbar {
            margin-bottom: 24px;
          }

          .edu-search-wrapper {
            position: relative;
            max-width: 520px;
            margin-bottom: 16px;
          }

          .edu-search-icon {
            position: absolute;
            left: 18px;
            top: 50%;
            transform: translateY(-50%);
            color: #aaa;
            display: flex;
            pointer-events: none;
          }

          .edu-search {
            width: 100%;
            padding: 15px 20px 15px 50px;
            border-radius: 14px;
            border: 2px solid transparent;
            background: #fff;
            font-family: inherit;
            font-size: 15px;
            color: #333;
            box-shadow: 0 2px 12px rgba(0,0,0,0.04);
            transition: all 0.25s ease;
          }

          .edu-search::placeholder { color: #bbb; }

          .edu-search:focus {
            outline: none;
            border-color: #E6B422;
            box-shadow: 0 0 0 4px rgba(230, 180, 34, 0.1), 0 4px 16px rgba(0,0,0,0.06);
          }

          .edu-filters {
            display: flex;
            gap: 8px;
            flex-wrap: wrap;
          }

          .edu-filter-chip {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 8px 18px;
            border-radius: 10px;
            border: 1.5px solid #e0ddd5;
            background: #fff;
            font-family: inherit;
            font-size: 13px;
            font-weight: 500;
            color: #777;
            cursor: pointer;
            transition: all 0.2s ease;
            white-space: nowrap;
          }

          .edu-filter-chip:hover {
            border-color: #E6B422;
            color: #b8941c;
            background: rgba(230,180,34,0.03);
          }

          .edu-filter-chip.active {
            background: #1a2a24;
            color: #fff;
            border-color: #1a2a24;
          }

          .edu-filter-chip.active .edu-chip-count {
            background: rgba(230,180,34,0.25);
            color: #E6B422;
          }

          .edu-chip-count {
            font-size: 11px;
            font-weight: 600;
            background: #f0ede5;
            color: #999;
            padding: 2px 7px;
            border-radius: 6px;
            min-width: 20px;
            text-align: center;
            transition: all 0.2s ease;
          }

          /* ── Results bar ── */
          .edu-results-bar {
            margin-bottom: 24px;
            padding-bottom: 16px;
            border-bottom: 1px solid #e8e5dd;
          }

          .edu-results-count {
            font-size: 14px;
            color: #999;
            font-weight: 500;
          }

          /* ── Card Grid ── */
          .edu-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 20px;
          }

          .edu-card {
            background: #fff;
            border-radius: 18px;
            padding: 28px;
            display: flex;
            flex-direction: column;
            text-decoration: none;
            border: 1.5px solid rgba(0,0,0,0.04);
            transition: all 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            position: relative;
            overflow: hidden;
          }

          .edu-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: linear-gradient(90deg, #E6B422, #d4a31d);
            opacity: 0;
            transition: opacity 0.3s ease;
          }

          .edu-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 20px 48px rgba(0,0,0,0.08), 0 8px 16px rgba(0,0,0,0.04);
            border-color: rgba(230, 180, 34, 0.15);
          }

          .edu-card:hover::before {
            opacity: 1;
          }

          .edu-card-top {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            margin-bottom: 18px;
          }

          .edu-card-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            background: linear-gradient(135deg, #f8f6f0, #f0ede5);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #1a2a24;
            flex-shrink: 0;
            transition: all 0.3s ease;
          }

          .edu-card:hover .edu-card-icon {
            background: linear-gradient(135deg, #1a2a24, #2c4a3e);
            color: #E6B422;
          }

          .edu-card-meta {
            display: flex;
            align-items: center;
          }

          .edu-card-cat {
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.8px;
            text-transform: uppercase;
            color: #E6B422;
            background: rgba(230, 180, 34, 0.08);
            padding: 4px 10px;
            border-radius: 6px;
            white-space: nowrap;
            max-width: 140px;
            overflow: hidden;
            text-overflow: ellipsis;
          }

          .edu-card-title {
            margin: 0 0 10px;
            font-family: 'Playfair Display', Georgia, serif;
            font-size: 18px;
            font-weight: 600;
            color: #1a2a24;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
          }

          .edu-card-desc {
            margin: 0;
            font-size: 13.5px;
            color: #888;
            line-height: 1.65;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            flex-grow: 1;
          }

          .edu-card-bottom {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: 20px;
            padding-top: 16px;
            border-top: 1px solid #f0ede5;
          }

          .edu-card-date {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 12px;
            color: #bbb;
            font-weight: 500;
          }

          .edu-card-link {
            display: flex;
            align-items: center;
            gap: 6px;
            font-size: 13px;
            font-weight: 600;
            color: #1a2a24;
            opacity: 0;
            transform: translateX(-8px);
            transition: all 0.3s ease;
          }

          .edu-card:hover .edu-card-link {
            opacity: 1;
            transform: translateX(0);
            color: #E6B422;
          }

          /* ── Empty State ── */
          .edu-empty {
            text-align: center;
            padding: 80px 20px;
          }

          .edu-empty svg {
            margin-bottom: 20px;
          }

          .edu-empty h3 {
            font-family: 'Playfair Display', serif;
            font-size: 22px;
            color: #1a2a24;
            margin: 0 0 8px;
          }

          .edu-empty p {
            color: #aaa;
            font-size: 15px;
            margin: 0;
          }

          /* ── Load More ── */
          .edu-load-more {
            display: flex;
            justify-content: center;
            margin-top: 48px;
          }

          .edu-load-btn {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            padding: 16px 44px;
            border-radius: 14px;
            border: 2px solid #1a2a24;
            background: transparent;
            color: #1a2a24;
            font-family: inherit;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s ease;
          }

          .edu-load-btn:hover {
            background: #1a2a24;
            color: #fff;
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(26,42,36,0.2);
          }

          .edu-load-remaining {
            font-size: 13px;
            font-weight: 400;
            opacity: 0.6;
          }

          /* ── Responsive ── */
          @media (max-width: 1024px) {
            .edu-grid {
              grid-template-columns: repeat(2, 1fr);
            }
          }

          @media (max-width: 768px) {
            .edu-hero-inner { padding: 48px 24px 40px; }
            .edu-hero-title { font-size: 32px; }
            .edu-hero-desc { font-size: 15px; }
            .edu-hero-stats {
              flex-direction: row;
              gap: 20px;
              padding: 16px 28px;
            }
            .edu-hero-stat-num { font-size: 24px; }
            .edu-hero-stat-divider { height: 30px; }
            .edu-grid { grid-template-columns: 1fr; }
            .edu-search-wrapper { max-width: 100%; }
            .edu-card { padding: 22px; }
            .edu-filter-chip { padding: 7px 14px; font-size: 12px; }
          }

          @media (max-width: 480px) {
            .edu-main { padding: 0 16px 80px; }
            .edu-hero-title { font-size: 26px; }
            .edu-hero-badge { width: 56px; height: 56px; border-radius: 14px; }
            .edu-hero-kicker { font-size: 10px; letter-spacing: 2px; }
          }
        `}} />
      </main>
      <Footer />
    </div>
  );
};

const EducationPage = () => {
  return (
    <ResolvedContentProvider>
      <EducationPageInner />
    </ResolvedContentProvider>
  )
}

export default EducationPage;
