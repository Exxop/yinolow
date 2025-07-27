import React, { useState } from 'react'

// import ModalPortal from '../ModalPortal';
import SearchProducts from '../SearchProducts';
import { useSearch } from '../../lib/hooks/useSearch';


const SearchModalOverlay = () => {
// const SearchModalOverlay = ({ onClose }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const { isSearchOpen, closeSearch} = useSearch();

    // const handleSearchInput = (e) => {
    //     setSearchTerm(e.target.value);
    //     setIsLoading(true); 
    // };

    if (!isSearchOpen) return null;

  return (
        <div 
            onClick={closeSearch} //grok
            className="fixed inset-0 bg-opacity-1 z-9999 w-full overflow-hidden bg-white"
            style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
            // onClick={onClose}
            role="button"
            aria-label="Close product detail overlay"
            tabIndex={0}
            >
            <div 
                className='relative mt-16 !rounded-t-[22px] lg:rounded-none max-h-[90vh] flex flex-col md:grid md:grid-cols-1 bg-white w-full
                transform transition-transform duration-500 ease-in-out
                '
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
                    <SearchProducts  
                        onClose={closeSearch}  
                        searchTerm={searchTerm} 
                        setSearchTerm={setSearchTerm}
                    />
                </div>
            </div>
        </div>
  )
}

export default SearchModalOverlay;