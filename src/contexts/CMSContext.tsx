// CMSContext.tsx

import React, { createContext, useContext } from "react";
import { SITE_CONTENT } from "./content"; // your real static data

const CMSContext = createContext<any>(SITE_CONTENT);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CMSContext.Provider value={{ displayData: SITE_CONTENT }}>
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  return useContext(CMSContext);
};