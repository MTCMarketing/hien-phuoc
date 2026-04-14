import React from 'react';
import Header from '../components/header/header';
import Footer from '../components/Footer/Footer';

import { useCMS } from '../contexts/CMSContext';
import { STATIC_COLLECTIONS } from '../contexts/db/collections';
import { STATIC_MUSIC_ALBUMS } from '../contexts/db/music-albums';
import { STATIC_EDUCATION } from '../contexts/db/education';
import { STATIC_NEWS } from '../contexts/db/news';
import { ResolvedContentProvider } from '../contexts/ResolvedContentContext';

const extractFirstImage = (html?: string) => {
  if (!html) return null;
  const match = html.match(/<img[^>]+src="([^">]+)"/);
  return match ? match[1] : null;
};

interface PostDetailProps {
  pageContext: {
    item?: {
      id?: string | number;
      link?: string;
      title: string;
      subtitle?: string;
      body: string;
      image?: string;
      date?: string;
      category?: string;
      slug?: string;
      audioFile?: string; // Added audioFile to item interface
    };
  };
  location?: any;
}

const PostDetailInner: React.FC<{ staticItem: any, location?: any }> = ({ staticItem, location }) => {
  const { displayData } = useCMS();
  
  let item = staticItem ? { ...staticItem } : null;

  const currentPath = location?.pathname;

  const searchArrays = [
    displayData?.pages?.newsPage?.items,
    displayData?.pages?.home?.newsContent?.items,
    displayData?.pages?.educationPage?.items,
    // Flatten out tracks if dealing with music albums 
    displayData?.pages?.musicPage?.albums?.flatMap(a => a.tracks),
    displayData?.pages?.galleriesPage?.collections,
    displayData?.pages?.galleriesPage?.imageBlogs,
    STATIC_COLLECTIONS,
    STATIC_MUSIC_ALBUMS.flatMap((a: any) => a.tracks || []),
    STATIC_EDUCATION,
    STATIC_NEWS
  ];

  // If item is null or missing info, try to find it by path
  if (!item || !item.title) {
    const slugOrId = currentPath?.split('/').filter(Boolean).pop();
    
    if (slugOrId) {
      for (const arr of searchArrays) {
        if (Array.isArray(arr)) {
          const found = arr.find((i: any) => 
            (i.link && i.link.includes(slugOrId)) ||
            (i.slug && i.slug === slugOrId) ||
            (i.id && String(i.id) === String(slugOrId))
          );
          if (found) {
            const anyFound: any = found;
            item = { 
              ...anyFound, 
              title: anyFound.title || anyFound.name || '',
              body: anyFound.body || anyFound.content || anyFound.lyrics || anyFound.description || '' 
            };
            break;
          }
        }
      }
    }
  } else {
    // Basic enrichment for static items
    for (const arr of searchArrays) {
      if (Array.isArray(arr)) {
        const found = arr.find((i: any) => 
          (i.id && item.id && String(i.id) === String(item.id)) || 
          (i.link && item.link && i.link === item.link) ||
          (i.slug && item.slug && i.slug === item.slug)
        );
        if (found) {
          const anyFound: any = found;
          item = { ...item, ...anyFound, body: anyFound.body || anyFound.content || anyFound.lyrics || item.body };
          break;
        }
      }
    }
  }

  if (!item) {
    return (
      <div className="post-detail-wrapper">
        <Header showHero={true} />
        <div style={{ padding: '100px 20px', textAlign: 'center' }}>
          <h2>Nội dung đang được cập nhật</h2>
          <p>Không tìm thấy nội dung tại {currentPath}</p>
        </div>
        <Footer />
      </div>
    );
  }

  // Function to process body content with ImageKit CDN
  const processContent = (html: string) => {
    if (!html) return '';
    
    // 1. Replace bpkq domain with ImageKit CDN for better performance and to ensure visibility
    let processed = html.replace(
      /http:\/\/bodephatquoc\.org\/wp-content\/uploads\//g, 
      'https://bodephatquoc.org/wp-content/uploads/'
    );

    // 2. Wrap Foogallery style links (common in migrated data) to ensure they show up as a grid
    // Look for clusters of image links and wrap them in foogallery-container
    processed = processed.replace(
      /<a([^>]+)href=["']([^"']+\.(?:jpg|jpeg|png|gif|webp|bmp))["']([^>]*)>\s*<img[^>]+>\s*<\/a>/gi, 
      '<a$1href="$2"$3><img src="$2" loading="lazy" alt="Gallery Image" /></a>'
    );

    // 3. Ensure any direct <img> tags also use the CDN (if not already handled)
    processed = processed.replace(
      /src=["']http:\/\/bodephatquoc\.org\/wp-content\/uploads\/([^"']+)["']/g,
      'src="https://bodephatquoc.org/wp-content/uploads/$1"'
    );

    // 4. Handle plain text line breaks if no HTML tags are present or as a general fallback
    if (processed && !processed.includes('<p>') && !processed.includes('<br')) {
      processed = processed.replace(/\n/g, '<br />');
    }

    return processed;
  };

  const processedBody = processContent(item.body);

  return (
      <div className="post-detail-wrapper">
        <Header showHero={true} />

        <main className="post-detail-main">
          <article className="post-article">
            <header className="post-header">
              {item.category && (
                <span className="post-category">
                  {item.category}
                </span>
              )}
              <h1 className="post-title">
                {item.title}
              </h1>
              <div className="post-header-underline" />
              {item.date && (
                <p className="post-date">
                  {item.date}
                </p>
              )}
            </header>

            {!processedBody && item.image && (
              <div className="post-image-container">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="post-main-image"
                />
              </div>
            )}

            <div className={`post-content-card ${!processedBody ? 'empty-body' : ''}`}>
              {processedBody ? (
                <div 
                  className="post-body-content"
                  dangerouslySetInnerHTML={{ 
                    __html: processedBody
                  }} 
                />
              ) : (
                <div className="post-body-placeholder">
                  {item.image && processedBody === '' ? (
                    <p style={{ textAlign: 'center', color: '#888' }}>
                      Nội dung này hiện đang được cập nhật. Quý khách vui lòng quay lại sau.
                    </p>
                  ) : (
                    <>
                      {item.audioFile && (
                        <div className="post-audio-player" style={{ margin: '30px 0', padding: '20px', background: '#f9f7f2', borderRadius: '12px', border: '1px solid #E6B422' }}>
                          <p style={{ margin: '0 0 10px 0', fontSize: '14px', color: '#888', textTransform: 'uppercase' }}>🎵 Nghe Audio</p>
                          <audio controls style={{ width: '100%', height: '40px' }}>
                            <source src={item.audioFile.startsWith('http') ? item.audioFile : `https://bodephatquoc.org/wp-content/uploads/${item.audioFile}`} type="audio/mpeg" />
                            Trình duyệt của bạn không hỗ trợ trình phát âm thanh.
                          </audio>
                        </div>
                      )}
                      <div className="post-body-content" dangerouslySetInnerHTML={{ __html: item.body }} />
                    </>
                  )}
                </div>
              )}
            </div>
          </article>
        </main>

        <Footer />
      </div>
  );
};

const PostDetail: React.FC<PostDetailProps> = ({ pageContext, location }) => {
  return (
    <ResolvedContentProvider>
      <PostDetailInner staticItem={pageContext?.item} location={location} />
      
      <style dangerouslySetInnerHTML={{ __html: `
        :root {
          --color-ivory: #f9f7f2;
          --color-off-white: #f5f3ee;
          --color-gold: #E6B422;
          --color-charcoal: #2c3e36;
          --color-dark-green: #1a2a24;
          --font-serif: 'Playfair Display', Georgia, serif;
          --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .post-detail-wrapper {
          min-height: 100vh;
          background-color: var(--color-off-white);
          color: var(--color-charcoal);
          font-family: var(--font-sans);
        }
        
        .post-detail-main {
          max-width: 1000px;
          margin: 0 auto;
          padding: 60px 24px 80px;
        }

        .post-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .post-category {
          display: inline-block;
          padding: 4px 16px;
          background-color: transparent;
          color: var(--color-gold);
          border-bottom: 1px solid var(--color-gold);
          font-size: 14px;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 24px;
        }

        .post-title {
          font-family: var(--font-serif);
          font-size: 48px;
          font-weight: 600;
          color: var(--color-dark-green);
          line-height: 1.2;
          margin: 0 auto 24px;
          max-width: 850px;
        }

        .post-header-underline {
          width: 80px;
          height: 4px;
          background-color: var(--color-gold);
          margin: 0 auto 24px;
        }

        .post-date {
          color: #888;
          font-size: 15px;
          font-weight: 300;
          letter-spacing: 0.5px;
        }

        .post-image-container {
          width: 100%;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 60px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .post-main-image {
          width: 100%;
          height: auto;
          display: block;
        }

        .post-content-card {
          background-color: #ffffff;
          padding: 60px;
          border-radius: 24px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .post-body-content {
          font-size: 19px;
          line-height: 1.8;
          color: var(--color-charcoal);
        }

        .post-body-content p { 
          margin-bottom: 28px; 
          text-align: justify;
        }
        
        .post-body-content ul, .post-body-content ol {
          margin-left: 20px;
          padding-left: 20px;
          margin-bottom: 28px;
        }

        .post-body-content li {
          margin-bottom: 12px;
        }

        .post-body-content h2, .post-body-content h3 { 
          font-family: var(--font-serif);
          color: var(--color-dark-green);
          margin-top: 50px; 
          margin-bottom: 24px; 
          font-weight: 600;
        }

        .post-body-content h2 { font-size: 32px; }
        .post-body-content h3 { font-size: 26px; }

        .post-body-content img { 
          max-width: 100%; 
          height: auto; 
          border-radius: 12px; 
          margin: 40px auto; 
          display: block;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
        }

        .post-body-content a {
          color: var(--color-gold);
          text-decoration: none;
          border-bottom: 1px solid rgba(230, 180, 34, 0.3);
          transition: border-bottom 0.2s;
        }

        .post-body-content a:hover {
          border-bottom: 1px solid var(--color-gold);
        }

        .post-body-content blockquote {
          margin: 40px 0;
          padding: 20px 40px;
          border-left: 5px solid var(--color-gold);
          background-color: var(--color-ivory);
          font-style: italic;
          color: #555;
          border-radius: 0 12px 12px 0;
        }

        /* Gallery/FooGallery Styling for Migrated Content */
        .foogallery-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 16px;
          margin: 40px 0;
          padding: 20px;
          background-color: var(--color-ivory);
          border-radius: 16px;
        }

        .foogallery-container a {
          border-bottom: none !important;
          transition: transform 0.3s ease;
          display: block;
          overflow: hidden;
          border-radius: 8px;
        }

        .foogallery-container a:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 20px rgba(0,0,0,0.1);
          z-index: 10;
        }

        .foogallery-container img {
          width: 100% !important;
          height: 180px !important;
          object-fit: cover !important;
          margin: 0 !important;
          border-radius: 8px !important;
        }

        /* Clean up injected DB styles */
        .post-body-content div, .post-body-content span, .post-body-content p {
          max-width: 100%;
        }
        
        .clearfix::after {
          content: "";
          clear: both;
          display: table;
        }

        @media (max-width: 768px) {
          .post-title { font-size: 32px; }
          .post-content-card { padding: 30px 20px; }
          .post-body-content { font-size: 17px; }
          .post-detail-main { padding-top: 40px; }
        }
      `}} />
    </ResolvedContentProvider>
  );
};

export default PostDetail;
