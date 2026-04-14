import path from 'path';
import { STATIC_NEWS } from './src/contexts/db/news';
import { STATIC_EDUCATION } from './src/contexts/db/education';
import { STATIC_COLLECTIONS } from './src/contexts/db/collections';
import { STATIC_CONTENT_PAGES } from './src/contexts/db/static-pages';
import { STATIC_IMAGE_BLOGS } from './src/contexts/db/image-blogs';
import { STATIC_MUSIC_ALBUMS } from './src/contexts/db/music-albums';
import { STATIC_VIDEOS } from './src/contexts/db/videos';


// Helper to slugify if needed
const slugify = (text: string) => {
  return text
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '');
};


export const createPages = ({ actions }: any) => {
  const { createPage } = actions;
  const template = path.resolve('./src/templates/PostDetail.tsx');

  console.log('Generating News Pages...');
  STATIC_NEWS.forEach((item: any) => {
    if (!item.link || item.link === '#') return;
    createPage({
      path: item.link,
      component: template,
      context: { 
        item: {
          ...item,
          body: item.body || item.content || ''
        }
      },
    });
  });

  console.log('Generating Education Pages...');
  STATIC_EDUCATION.forEach((item: any) => {
    if (!item.link || item.link === '#') return;
    createPage({
      path: item.link,
      component: template,
      context: { 
        item: {
          ...item,
          body: item.body || item.content || ''
        }
      },
    });
  });

  console.log('Generating Collection Pages...');
  STATIC_COLLECTIONS.forEach((item: any) => {
    const path = item.link || `/collection/${item.slug}`;
    createPage({
      path: path,
      component: template,
      context: { 
        item: {
          ...item,
          body: item.body || item.content || ''
        }
      },
    });
  });

  console.log('Generating Image Blog Pages...');
  STATIC_IMAGE_BLOGS.forEach((item: any) => {
    if (!item.link || item.link === '#') return;
    createPage({
      path: item.link,
      component: template,
      context: { 
        item: {
          ...item,
          body: item.body || item.content || '',
          category: 'Hình ảnh'
        }
      },
    });
  });

  console.log('Generating Static Content Pages...');

  STATIC_CONTENT_PAGES.forEach((item: any) => {
    const slug = slugify(item.name);
    createPage({
      path: `/content/${slug}`,
      component: template,
      context: { 
        item: {
          ...item,
          title: item.name,
          category: 'Thông tin',
          body: item.body || item.content || ''
        }
      },
    });
  });
  console.log('Generating Music Track Pages...');
  const MUSIC_CDN = 'https://bodephatquoc.org/wp-content/uploads/bdpq/music/';
  STATIC_MUSIC_ALBUMS.forEach((album: any) => {
    (album.tracks || []).forEach((track: any) => {
      if (!track.slug && !track.id) return;
      const trackPath = `/music/${track.slug || track.id}`;
      const resolvedImage = track.image || (track.imageFile ? `${MUSIC_CDN}${track.imageFile}` : '');
      createPage({
        path: trackPath,
        component: template,
        context: {
          item: {
            ...track,
            title: track.title || 'Bài hát',
            body: track.lyrics || '',
            image: resolvedImage,
            category: track.category || album.name,
            subtitle: `${track.singer ? 'Ca sĩ: ' + track.singer : ''}${track.composer ? ' | Sáng tác: ' + track.composer : ''}`.trim(),
          }
        },
      });
    });
  });

  console.log('Generating Video Pages...');
  const videoTemplate = path.resolve('./src/templates/VideoDetail.tsx');
  
  // Create static pages for known videos
  STATIC_VIDEOS.forEach((item: any) => {
    const videoPath = item.slug ? `/video/${item.slug}` : `/video/${item.id}`;
    createPage({
      path: videoPath,
      component: videoTemplate,
      context: { 
        item: {
          ...item,
          title: String(item.title)
        }
      },
    });
  });

  // MTC-BDPQ-028: Add catch-all client-side routes to prevent 404s for new CMS items
  createPage({
    path: "/video",
    matchPath: "/video/*",
    component: path.resolve('./src/templates/VideoDetail.tsx'),
    context: {}, 
  });

  createPage({
    path: "/music",
    matchPath: "/music/*",
    component: path.resolve('./src/templates/PostDetail.tsx'),
    context: {},
  });

  createPage({
    path: "/collection",
    matchPath: "/collection/*",
    component: path.resolve('./src/templates/PostDetail.tsx'),
    context: {},
  });

  createPage({
    path: "/education",
    matchPath: "/education/*",
    component: path.resolve('./src/templates/PostDetail.tsx'),
    context: {},
  });

};
