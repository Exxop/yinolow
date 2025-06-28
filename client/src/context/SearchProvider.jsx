// src/context/SearchProvider.jsx
import React, { useState, useCallback } from 'react';
import { SearchContext } from './SearchContext';

// export const SearchContext = createContext(); // <-- Named export

export const SearchProvider = ({ children }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const openSearch = useCallback(() => {
    console.log('Opening search modal');
    setIsSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    console.log('Closing search modal');
    setIsSearchOpen(false);
  }, []);

  return (
    <SearchContext.Provider value={{ isSearchOpen, openSearch, closeSearch }}>
      {children}
    </SearchContext.Provider>
  );
};
