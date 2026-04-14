import React, { createContext, useContext } from "react";

const CMSContext = createContext<any>({
  displayData: {
    pages: {
      home: {
        supportContent: {
          columns: []
        }
      }
    }
  }
});

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <CMSContext.Provider
      value={{
        displayData: {
          pages: {
            home: {
              supportContent: {
                columns: []
              }
            }
          }
        }
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};

export const useCMS = () => {
  return useContext(CMSContext);
};