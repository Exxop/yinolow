// src/components/RouteListener.jsx
import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useModal } from '../lib/hooks/useModal';
// import { useModal } from '../context/ModalContextttt';


const RouteListener = () => {
  const { sheetOpen, closeSheet } = useModal();
  const location = useLocation();
  const previousPathname = useRef(location.pathname);

  useEffect(() => {
    // Only close sheet if navigating to a new product page
    if (
      sheetOpen &&
      location.pathname !== previousPathname.current &&
      location.pathname.match(/^\/products\/\d+\/.+$/)
    ) {
      console.log('RouteListener: Closing sheet due to navigation to product page:', location.pathname);
      closeSheet();
    }
    previousPathname.current = location.pathname;
  }, [location.pathname, sheetOpen, closeSheet]);

  return null;
};

export default RouteListener;