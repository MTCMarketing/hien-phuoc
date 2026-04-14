// ResolvedContentContext.tsx

import React, { createContext, useContext } from "react";
import { useCMS } from "./CMSContext";


const ResolvedContentContext = createContext<any>(null);

export const ResolvedContentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { displayData } = useCMS();

  return (
    <ResolvedContentContext.Provider value={displayData}>
      {children}
    </ResolvedContentContext.Provider>
  );
};

export const useResolved = () => {
  return useContext(ResolvedContentContext);
};