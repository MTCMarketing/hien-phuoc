export const fontVersions = {
    v1: {
        heading: "'Playfair Display', Georgia, serif",
        body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        accent: "'Playfair Display', Georgia, serif", // Fallback for v1
    },
    v2: {
        heading: "'Be Vietnam Pro', sans-serif",
        body: "'Roboto', sans-serif",
        accent: "'Allison', cursive",
    }
};

export type FontVersion = keyof typeof fontVersions;

export const GOOGLE_FONTS_URL = "https://fonts.googleapis.com/css2?family=Allison&family=Be+Vietnam+Pro:wght@400;500;600;700&family=Roboto:wght@400;500;700&display=swap";
