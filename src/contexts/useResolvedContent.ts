// useResolvedContent.ts

export const useResolvedContent = (
  inMemoryData: any,
  fallback: any,
  ignoreDraft: boolean = false,
  refreshKey: number = 0
) => {
  // -----------------------------
  // 1. IN-MEMORY (HIGHEST PRIORITY)
  // -----------------------------
  if (inMemoryData && typeof inMemoryData === "object") {
    return inMemoryData;
  }

  // -----------------------------
  // 2. FALLBACK (STATIC / PROP)
  // -----------------------------
  return fallback ?? {
    pages: {
      home: {
        supportContent: {
          columns: []
        }
      }
    }
  };
};