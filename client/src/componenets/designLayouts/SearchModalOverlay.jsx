import React, { useEffect } from 'react'

import ModalPortal from '../ModalPortal';

const SearchModalOverlay = ({ onClose, children }) => {

    useEffect(() => {
        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const handleEsc = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
    
        window.addEventListener('keydown', handleEsc);

        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener('keydown', handleEsc);
        };
    }, [onClose]);

  return (
    <ModalPortal>
        <div
            className="fixed inset-0 bg-opacity-1 z-9999 w-full overflow-hidden"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            onClick={onClose}
            role="button"
            aria-label="Close product detail overlay"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                handleCloseModal();
                }
            }}
            >
            
            {/* Content inside the modal */}
            <div 
            className='relative mt-16 !rounded-t-[22px] w-full lg:rounded-none overflow-y-auto max-h-[90vh]'
            onClick={(e) => e.stopPropagation()}
            >
                {/* <div className='bg-blue'>
                    <div>
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                        />
                    </div>
                    <div className='searches bg-amber-300'>

                    </div>
                    
                </div>
                <div className='bg-green-300'>
                    <h3 className='uppercase'>Trending Products</h3>
                    {children}
                </div>
                <div className='pb-3 h-4'></div> */}
                {children}
            </div>
        </div>
    </ModalPortal >
  )
}

export default SearchModalOverlay