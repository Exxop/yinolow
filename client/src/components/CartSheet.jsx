import React, { useEffect, useState } from 'react';
import { useCart } from '../lib/hooks/useCart';


const CartSheet = ({ children }) => {
    // Destructure `isCartOpen` (the boolean state) and `closeCart` (the function to close it).
    // `openCart` function is used elsewhere to open the cart, but not directly in this component's logic.
    const { isCartOpen, closeCart } = useCart();

    // Initialize `isVisible` and `isAnimatingIn` based on the initial `isCartOpen` state.
    // This prevents a flicker if the cart is supposed to be open from the start (e.g., on refresh if state is persisted).
    const [isVisible, setIsVisible] = useState(isCartOpen);
    const [isAnimatingIn, setIsAnimatingIn] = useState(isCartOpen);


    // Handle open/close animations based on `isCartOpen`
    useEffect(() => {
        if (isCartOpen) { // <-- NOW using the boolean state `isCartOpen`
            console.log('CartSheet: Mounting sheet');
            setIsVisible(true); // Make the component visible immediately for animation
            const timer = setTimeout(() => {
                console.log('CartSheet: Starting open animation');
                setIsAnimatingIn(true); // Trigger the "slide in" animation
            }, 10); // Small delay to ensure `isVisible` has rendered before animation starts
            return () => clearTimeout(timer);
        } else {
            console.log('CartSheet: Starting close animation');
            setIsAnimatingIn(false); // Trigger the "slide out" animation
            const timer = setTimeout(() => {
                console.log('CartSheet: Sheet fully closed');
                setIsVisible(false); // Hide the component completely after animation
            }, 500); // This duration should match your CSS transition duration (e.g., `duration-500`)
            return () => clearTimeout(timer);
        }
    }, [isCartOpen]); // <-- Dependency array now correctly uses `isCartOpen`

    // Only render the sheet's JSX if `isVisible` is true.
    // This ensures the component is completely unmounted from the DOM when not needed.
    if (!isVisible) return null;

    return (
        <div className="fixed inset-0 z-[1000]">
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/60 transition-opacity duration-500 ease-in-out ${
                    isAnimatingIn ? 'opacity-100' : 'opacity-0'
                }`}
                onClick={() => {
                    console.log('CartSheet: Backdrop clicked, closing sheet');
                    closeCart(); // Call the close function from the hook
                }}
                aria-hidden="true"
            />

            {/* Sheet */}
            <div
                className={`
                    fixed inset-x-0 bottom-0
                    h-[90vh] max-h-[90vh] overflow-y-auto
                    bg-white rounded-t-2xl lg:rounded-none
                    transform transition-transform duration-500 ease-in-out scrollbar-hide
                    ${isAnimatingIn ? 'translate-y-0' : 'translate-y-[calc(100%+30px)]'}
                `}
            >
                <div className="h-full" onClick={(e) => e.stopPropagation()}>
                    {children}
                    <div className="h-4" /> {/* Spacer div */}
                </div>
            </div>
        </div>
    );
}

export default CartSheet;