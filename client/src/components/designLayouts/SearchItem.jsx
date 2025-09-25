import React, { useEffect, useState } from 'react';
import SearchProducts from '../SearchProducts';
import { useSearch } from '../../lib/hooks/useSearch';

const SearchItem = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const { isSearchOpen, closeSearch } = useSearch();
    const [recentSearches, setRecentSearches] = useState([]);

    const handleRecentSearchClick = (term) => {
        setSearchTerm(term);
    };

    // Load recent searches on mount
    useEffect(() => {
        const stored = localStorage.getItem('recentSearches');
        if (stored) {
            setRecentSearches(JSON.parse(stored));
        }
    }, []);

    if (!isSearchOpen) return null;

    return (
        // 1. Full-screen fixed overlay container.
        <div className='fixed inset-0 bg-white z-50 overflow-hidden' onClick={closeSearch}>
            
            {/* 2. Main Container: Use flex or grid for small screens to ensure vertical stacking, 
                then switch to the 5-column grid on large screens. */}
            <div
                // Default: Use flex column for small screens (vertical stack)
                // Large: Switch to 5-column grid (side-by-side layout)
                className='w-full h-full flex flex-col lg:grid lg:grid-cols-5'
                onClick={(e) => e.stopPropagation()}
            >
                
                {/* --- LEFT SECTION (Lists and Fixed Input) --- */}
                {/* On small screens: flows naturally (takes full width). No independent scroll is needed here; the content scrolls with the main window. */}
                {/* On large screens: h-full and overflow-y-auto create the scrollable 1/5 column. */}
                <div className="left-section lg:col-span-1 bg-white lg:h-full lg:overflow-y-auto border-gray-100">
                    
                    {/* 1. STICKY INPUT HEADER */}
                    {/* sticky top-0 works relative to its nearest scrolling parent. 
                       On small screens: the main window (because left-section doesn't control scroll). 
                       On large screens: the 'left-section' div. */}
                    <div className='sticky top-0 bg-white z-10  pt-4 pb-1 border-b mx-5 border-gray-400/50'>
                        <div className='relative'>
                            <input
                                type="text"
                                placeholder="Search products..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full font-inter text-[12px] pb-1 outline-none text-gray-700
                                        placeholder:font-inter placeholder:text-[13px] pr-10"
                            />
                            {searchTerm.trim() !== '' && (
                                <button
                                    onClick={() => setSearchTerm('')}
                                    className="absolute right-0 top-0 bottom-4 md:bottom-1 text-[8px] md:text-[10px] font-bold cursor-pointer hover:text-black font-inter transition underline underline-offset-3 "
                                >
                                    Clear
                                </button>
                            )}
                        </div>
                    </div>
                    
                    {/* 2. LISTS CONTENT ON INPUT SIDE */}
                    <div className='p-5 hidden lg:block'>
                        {/* Ensure lists are stacked on small screens, not side-by-side 
                           (the inner grid was grid-cols-2, which is fine for small screens, but the popular searches will appear before recent). */}
                        <div className='grid grid-cols-2 gap-x-5 lg:grid-cols-1 lg:gap-y-5'>
                            <div className='popular-searches'>
                                <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
                                    Popular searches
                                </h3>
                                <ul className='mt-1 space-y-0.5 text-black font-inter font-normal text-[11px] tracking-normal'>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Revive Legging')}>Revive Legging</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Core Tee')}>Core Tee</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Push Tank')}>Push Tank</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Push Tank')}>Joggler</li>
                                </ul>
                            </div>

                            <div className='recent-searches'>
                                <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
                                    Recent searches
                                </h3>
                                <ul className='mt-1 space-y-0.5 text-black font-inter font-normal tracking-normal text-[11px]'>
                                    {recentSearches.length > 0 && recentSearches.map((term, index) => (
                                        <li
                                            key={index}
                                            className="cursor-pointer"
                                            onClick={() => handleRecentSearchClick(term)}
                                        >
                                            {term}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- RIGHT SECTION (Product Results) --- */}
                {/* On small screens: flows naturally below the left section. 
                   On large screens: becomes the scrollable 4/5 column. */}
                <div className='product-div lg:col-span-4 lg:h-full lg:overflow-y-auto overflow-y-auto'>

                    {/* 2. LISTS CONTENT ON PRODUCT SIDE */}
                    <div className='px-5 mt-5 md:mt-6 block lg:hidden'>
                        {/* Ensure lists are stacked on small screens, not side-by-side 
                           (the inner grid was grid-cols-2, which is fine for small screens, but the popular searches will appear before recent). */}
                        <div className='grid grid-cols-2 gap-x-5 lg:grid-cols-1 lg:gap-y-8  pb-5 border-b border-gray-400/50 '>
                            <div className='popular-searches'>
                                <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
                                    Popular searches
                                </h3>
                                <ul className='mt-1 space-y-1 text-black font-inter font-normal text-[11px]'>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Revive Legging')}>Revive Legging</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Core Tee')}>Core Tee</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Push Tank')}>Push Tank</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Push Tank')}>Joggler</li>
                                </ul>
                            </div>

                            <div className='recent-searches'>
                                <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
                                    Recent searches
                                </h3>
                                <ul className='mt-1 space-y-1 text-black font-inter font-normal text-[11px]'>
                                    {recentSearches.length > 0 && recentSearches.map((term, index) => (
                                        <li
                                            key={index}
                                            className="cursor-pointer"
                                            onClick={() => handleRecentSearchClick(term)}
                                        >
                                            {term}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="right-section lg:col-span-4 lg:h-full lg:overflow-y-auto px-5 lg:px-0 lg:pr-5">
                    <SearchProducts
                        onClose={closeSearch}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />
                    </div>

                </div>
                
            </div>
        </div>
    );
}

export default SearchItem;