import React, { useState, useCallback } from 'react';
import { CartContext } from './CartContext'


export const CartProvider = ({ children }) => {
    const [isCartOpen, setIsCartOpen] = useState(false);
    
    const openCart = useCallback(() => {
        console.log('Opening Cart modal');
        setIsCartOpen(true);
    }, []);
    
    const closeCart = useCallback(() => {
        console.log('Closing Cart modal');
        setIsCartOpen(false);
    }, []);


    return (
    <CartContext.Provider value={{isCartOpen, openCart, closeCart}}>
      {children}
    </CartContext.Provider>
  );
};