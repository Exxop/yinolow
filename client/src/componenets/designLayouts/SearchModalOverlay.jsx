import React, { useEffect, useState } from 'react'

import ModalPortal from '../ModalPortal';
import SearchProducts from '../SearchProducts';

const SearchModalOverlay = ({ onClose, children }) => {
// const SearchModalOverlay = ({ onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');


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

    // const handleSearchInput = (e) => {
    //     setSearchTerm(e.target.value);
    //     setIsLoading(true); 
    // };

  return (
    <ModalPortal>
        <div 
            className="fixed inset-0 bg-opacity-1 z-9999 w-full overflow-hidden bg-white"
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
            <div 
                className='relative mt-16 !rounded-t-[22px] lg:rounded-none max-h-[90vh] flex flex-col md:grid md:grid-cols-1 bg-white  w-full'
                onClick={(e) => e.stopPropagation()}
            >
                {/* Sticky search bar outside scrollable section */}
                <div className="sticky top-0 z-20  px-5 pt-5 pb-0 relative md:w-fit bg-white ">
                <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full font-inter text-[13.5px] py-2 pb-3 md:pb-4 border-b border-gray-300 outline-none text-gray-700
                            placeholder:font-inter placeholder:text-[15px] pr-14" // space for "Clear"
                />

                {searchTerm.trim() !== '' && (
                    <button
                    onClick={() => setSearchTerm('')}
                    className="absolute right-7 bottom-3 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
                    >
                    Clear
                    </button>
                )}
                </div>


                {/* Scrollable content */}
                <div className="overflow-y-auto pb-5" style={{ maxHeight: 'calc(90vh - 64px)' }}>
                    {/* 👇 Inject searchTerm into children */}
                    {/* {React.cloneElement(children, {
                         searchTerm, 
                         setSearchTerm
                    })} */}
                    {/* <div className="grid grid-cols-1 md:grid-cols-2 md:gap-5"> */}
                    {React.cloneElement(children, {
                        ...children.props,    // preserve the original props including onProductClick

                        searchTerm, 
                        setSearchTerm,
                        onProductClick: (product) => {
                            onClose();              // closes search overlay
                            children.props.onProductClick?.(product); // forward to original handler
                        }
                    })}
                    {/* </div> */}

                </div>
            </div>
        </div>
    </ModalPortal >
  )
}

export default SearchModalOverlay