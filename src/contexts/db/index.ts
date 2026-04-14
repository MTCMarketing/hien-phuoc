// AUTO-GENERATED INDEX — DO NOT EDIT MANUALLY
// Re-exports all static database content.

export { STATIC_NEWS } from './news';
export { STATIC_HOT_NEWS } from './hot-news';
export { STATIC_EDUCATION } from './education';
export { STATIC_VIDEO_CATEGORIES } from './video-categories';
export { STATIC_HOT_VIDEOS } from './hot-videos';
export { STATIC_VIDEO_LIVE } from './video-live';
export { STATIC_MUSIC_VIDEOS } from './music-videos';
export { STATIC_MUSIC_TRACKS } from './music-tracks';
export { STATIC_MUSIC_ALBUMS } from './music-albums';
export { STATIC_COLLECTIONS } from './collections';
export { STATIC_BANNERS } from './banners';
export { STATIC_CONTENT_PAGES } from './static-pages';
export { STATIC_IMAGE_BLOGS } from './image-blogs';
export { STATIC_GALLERIES } from './galleries';

// Video loader (async, loads from static/data/videos.json)
export { fetchAllVideos, fetchVideosByCategory, fetchHotVideos } from './video-loader';
export type { VideoItem, VideoItemFull } from './video-loader';

// Convenience type aliases
export type StaticNewsItem = typeof import('./news').STATIC_NEWS[number];
export type StaticVideoCategory = typeof import('./video-categories').STATIC_VIDEO_CATEGORIES[number];
export type StaticMusicVideoItem = typeof import('./music-videos').STATIC_MUSIC_VIDEOS[number];
export type StaticMusicTrack = typeof import('./music-tracks').STATIC_MUSIC_TRACKS[number];
export type StaticCollectionItem = typeof import('./collections').STATIC_COLLECTIONS[number];
export type StaticImageBlogItem = typeof import('./image-blogs').STATIC_IMAGE_BLOGS[number];

