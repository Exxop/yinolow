// // src/context/SearchContext.jsx
// import React, { createContext, useContext, useState, useCallback } from 'react';

// const SearchContext = createContext();

// export const SearchProvider = ({ children }) => {
//   const [isSearchOpen, setIsSearchOpen] = useState(false);

//   const openSearch = useCallback(() => {
//     console.log('Opening search modal');
//     setIsSearchOpen(true);
//   }, []);

//   const closeSearch = useCallback(() => {
//     console.log('Closing search modal');
//     setIsSearchOpen(false);
//   }, []);

//   return (
//     <SearchContext.Provider value={{ isSearchOpen, openSearch, closeSearch }}>
//       {children}
//     </SearchContext.Provider>
//   );
// };

// export const useSearch = () => {
//   const context = useContext(SearchContext);
//   if (!context) throw new Error('useSearch must be used within a SearchProvider');
//   return context;
// };