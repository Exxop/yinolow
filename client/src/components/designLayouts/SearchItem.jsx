



























































































// import React, { useEffect, useState } from 'react';
// import SearchProducts from '../SearchProducts';
// import { useSearch } from '../../lib/hooks/useSearch';

// const SearchItem = () => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const { isSearchOpen, closeSearch } = useSearch();
//     const [recentSearches, setRecentSearches] = useState([]);

//     const handleRecentSearchClick = (term) => {
//         setSearchTerm(term);
//     };

//     // Load recent searches on mount
//     useEffect(() => {
//         const stored = localStorage.getItem('recentSearches');
//         if (stored) {
//             setRecentSearches(JSON.parse(stored));
//         }
//     }, []);

//     if (!isSearchOpen) return null;

//     return (
//         // 1. Full-screen fixed overlay container.
//         // FIX: Changed 'overflow-hidden' to 'overflow-y-auto' to enable scrolling 
//         // on small screens when content height is exceeded.
//         <div className='fixed inset-0 bg-white z-50 overflow-y-auto' onClick={closeSearch}>
            
//             {/* 2. Main Container: Uses flex column for small screens (vertical stack) 
//                and switches to 5-column grid for large screens (side-by-side). */}
//             <div
//                 className='w-full h-full flex flex-col lg:grid lg:grid-cols-5 gap-3'
//                 onClick={(e) => e.stopPropagation()}
//             >
                
//                 {/* --- LEFT SECTION (Lists and Fixed Input) --- */}
//                 {/* On large screens: h-full and overflow-y-auto create the scrollable 1/5 column. */}
//                 <div className="left-section lg:col-span-1 bg-white lg:h-full lg:overflow-y-auto border-r border-gray-100">
                    
//                     {/* 1. STICKY INPUT HEADER */}
//                     {/* sticky top-0: Adheres to the viewport on small screens and to its parent scroll container on large screens. */}
//                     <div className='sticky top-0 bg-white z-10 p-5 border-b border-gray-200'>
//                         <div className='relative'>
//                             <input
//                                 type="text"
//                                 placeholder="Search products..."
//                                 value={searchTerm}
//                                 onChange={(e) => setSearchTerm(e.target.value)}
//                                 className="w-full font-inter text-[12px] pb-1 outline-none text-gray-700
//                                         placeholder:font-inter placeholder:text-[13px] pr-14 bg-transparent"
//                             />
//                             {searchTerm.trim() !== '' && (
//                                 <button
//                                     onClick={() => setSearchTerm('')}
//                                     className="absolute right-0 top-0 bottom-1 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
//                                 >
//                                     Clear
//                                 </button>
//                             )}
//                         </div>
//                     </div>
                    
//                     {/* 2. LISTS CONTENT */}
//                     <div className='p-5'>
//                         <div className='grid grid-cols-2 gap-x-5 lg:grid-cols-1 lg:gap-y-8'>
//                             <div className='popular-searches'>
//                                 <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
//                                     Popular searches
//                                 </h3>
//                                 <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
//                                     <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Revive Legging')}>Revive Legging</li>
//                                     <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Core Tee')}>Core Tee</li>
//                                     <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Push Tank')}>Push Tank</li>
//                                 </ul>
//                             </div>

//                             <div className='recent-searches'>
//                                 <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
//                                     Recent searches
//                                 </h3>
//                                 <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
//                                     {recentSearches.length > 0 && recentSearches.map((term, index) => (
//                                         <li
//                                             key={index}
//                                             className="cursor-pointer"
//                                             onClick={() => handleRecentSearchClick(term)}
//                                         >
//                                             {term}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             </div>
//                         </div>
//                     </div>
//                 </div>

//                 {/* --- RIGHT SECTION (Product Results) --- */}
//                 {/* On large screens: becomes the scrollable 4/5 column. */}
//                 <div className="right-section lg:col-span-4 lg:h-full lg:overflow-y-auto p-5">
//                     <SearchProducts
//                         onClose={closeSearch}
//                         searchTerm={searchTerm}
//                         setSearchTerm={setSearchTerm}
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default SearchItem;














































/// EVERYTHING LOOKS GREAT BUT THE CONTENT NOT SCROLLING WHEN ON SMALL -MEDIIUM SCREEN
import React, { useEffect, useState } from 'react';
// import SearchProducts from '../SearchProducts';
// import { useSearch } from '../../lib/hooks/useSearch';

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
                <div className="left-section lg:col-span-1 bg-white lg:h-full lg:overflow-y-auto border-r border-gray-100">
                    
                    {/* 1. STICKY INPUT HEADER */}
                    {/* sticky top-0 works relative to its nearest scrolling parent. 
                       On small screens: the main window (because left-section doesn't control scroll). 
                       On large screens: the 'left-section' div. */}
                    <div className='sticky top-0 bg-white z-10  pt-4 pb-1 border-b mx-5   border-gray-400/50'>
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
                    
                    {/* 2. LISTS CONTENT */}
                    <div className='p-5 hidden lg:block'>
                        {/* Ensure lists are stacked on small screens, not side-by-side 
                           (the inner grid was grid-cols-2, which is fine for small screens, but the popular searches will appear before recent). */}
                        <div className='grid grid-cols-2 gap-x-5 lg:grid-cols-1 lg:gap-y-8'>
                            <div className='popular-searches'>
                                <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
                                    Popular searches
                                </h3>
                                <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Revive Legging')}>Revive Legging</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Core Tee')}>Core Tee</li>
                                    <li className='cursor-pointer' onClick={() => handleRecentSearchClick('Push Tank')}>Push Tank</li>
                                </ul>
                            </div>

                            <div className='recent-searches'>
                                <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
                                    Recent searches
                                </h3>
                                <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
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

                    {/* 2. LISTS CONTENT */}
                    <div className='px-5 mt-5 md:mt-6'>
                        {/* Ensure lists are stacked on small screens, not side-by-side 
                           (the inner grid was grid-cols-2, which is fine for small screens, but the popular searches will appear before recent). */}
                        <div className='grid grid-cols-2 gap-x-5 lg:grid-cols-1 lg:gap-y-8 block lg:hidden pb-5 border-b border-gray-400/50 '>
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

                    <div className="right-section lg:col-span-4 lg:h-full lg:overflow-y-auto px-5">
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





























// EVERYTHING PERFECT BUT THE PRODUCT LIST IN BELOW THE INPUT ON LARGE SCREENS
// import React, { useEffect, useState } from 'react';
import SearchProducts from '../SearchProducts';
import { useSearch } from '../../lib/hooks/useSearch';


// const SearchItem = () => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const { isSearchOpen, closeSearch } = useSearch();
//     const [recentSearches, setRecentSearches] = useState([]);

//     const handleRecentSearchClick = (term) => {
//         setSearchTerm(term);
//     };

//     useEffect(() => {
//         const stored = localStorage.getItem('recentSearches');
//         if (stored) {
//             setRecentSearches(JSON.parse(stored));
//         }
//     }, []);

//     if (!isSearchOpen) return null;

//     return (
//         // 1. Full-screen, fixed container for the search overlay.
//         <div className='fixed inset-0 bg-white z-50 flex flex-col' onClick={closeSearch}>

//             {/* --- 2. FIXED INPUT HEADER --- */}
//             {/* This div is absolutely positioned and takes full width, remaining fixed at the top */}
//             <div
//                 className='w-full bg-white z-20 p-5 border-b border-gray-200'
//                 onClick={(e) => e.stopPropagation()} // Prevent clicking the input from closing the search
//             >
//                 <div className='relative'>
//                     <input
//                         type="text"
//                         placeholder="Search products..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="w-full font-inter text-[12px] pb-1 outline-none text-gray-700
//                             placeholder:font-inter placeholder:text-[13px] pr-14 bg-transparent"
//                     />
//                     {searchTerm.trim() !== '' && (
//                         <button
//                             onClick={() => setSearchTerm('')}
//                             className="absolute right-0 top-0 bottom-1 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
//                         >
//                             Clear
//                         </button>
//                     )}
//                 </div>
//             </div>

//             {/* --- 3. SCROLLABLE CONTENT AREA (The rest of the component) --- */}
//             {/* flex-grow allows this div to take up the remaining vertical space. 
//                 overflow-y-auto makes it the single scroll container for all content below the header. */}
//             <div
//                 className='flex-grow overflow-y-auto w-full'
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 {/* Content Grid Layout - now only for structuring content, not defining scroll */}
//                 <div className='lg:grid lg:grid-cols-5 gap-3 w-full h-full'>
//                     {/* --- LEFT SECTION --- */}
//                     {/* No separate scroll needed here, as the parent handles the scroll */}
//                     <div className="left-section lg:col-span-1 bg-white">
//                         {/* The old sticky input header content has been moved outside this div.
//                             Only the lists content remains here.
//                         */}
                        
//                         {/* 2. LISTS CONTENT */}
//                         <div className='p-5'>
//                             <div className='grid grid-cols-2 lg:grid-cols-1 lg:gap-y-8'>
//                                 <div className='popular-searches'>
//                                     <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
//                                         Popular searches
//                                     </h3>
//                                     <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
//                                         <li className='cursor-pointer' onClick={() => setSearchTerm('Revive Legging')}>Revive Legging</li>
//                                         <li className='cursor-pointer' onClick={() => setSearchTerm('Core Tee')}>Core Tee</li>
//                                         <li className='cursor-pointer' onClick={() => setSearchTerm('Push Tank')}>Push Tank</li>
//                                     </ul>
//                                 </div>

//                                 <div className='recent-searches'>
//                                     <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
//                                         Recent searches
//                                     </h3>
//                                     <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
//                                         {recentSearches.length > 0 && recentSearches.map((term, index) => (
//                                             <li
//                                                 key={index}
//                                                 className="cursor-pointer"
//                                                 onClick={() => handleRecentSearchClick(term)}
//                                             >
//                                                 {term}
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>

//                     {/* --- RIGHT SECTION --- */}
//                     {/* No separate scroll needed here */}
//                     <div className="right-section lg:col-span-4 p-5">
//                         <SearchProducts
//                             onClose={closeSearch}
//                             searchTerm={searchTerm}
//                             setSearchTerm={setSearchTerm}
//                         />
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// }

// export default SearchItem;



































// PERFECT BUT INPUT SCROLLS WHEN ON SMALL TO MEDIUM SCREENS
// import React, { useEffect, useState } from 'react';
// import SearchProducts from '../SearchProducts';
// import { useSearch } from '../../lib/hooks/useSearch';

// const SearchItem = () => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const { isSearchOpen, closeSearch } = useSearch();
//     const [recentSearches, setRecentSearches] = useState([]);

//     const handleRecentSearchClick = (term) => {
//         setSearchTerm(term);
//     };

//     useEffect(() => {
//         const stored = localStorage.getItem('recentSearches');
//         if (stored) {
//             setRecentSearches(JSON.parse(stored));
//         }
//     }, []);

//     if (!isSearchOpen) return null;

//     return (
//         <div 
//             className='parent-div lg:grid lg:grid-cols-5 gap-3 w-full h-screen'
//             onClick={(e) => e.stopPropagation()}
//         >
//             {/* --- LEFT COLUMN --- */}
//             {/* This is the scrolling container for the left side. */}
//             {/* It MUST have a defined height (h-screen) and overflow-y-auto. */}
//             <div className="left-column-container lg:col-span-1 bg-white h-screen overflow-y-auto">
                
//                 {/* 1. STICKY INPUT HEADER */}
//                 {/* This is a direct child of the scrolling container. */}
//                 {/* It sticks to the top of "left-column-container". */}
//                 <div className='sticky-input-header sticky top-0 bg-white z-10 p-5 border-b border-gray-200'>
//                     <div className='relative'>
//                         <input
//                             type="text"
//                             placeholder="Search products..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="w-full font-inter text-[12px] pb-1 outline-none text-gray-700
//                                        placeholder:font-inter placeholder:text-[13px] pr-14 bg-transparent"
//                         />
//                         {searchTerm.trim() !== '' && (
//                             <button
//                                 onClick={() => setSearchTerm('')}
//                                 className="absolute right-0 top-0 bottom-1 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
//                             >
//                                 Clear
//                             </button>
//                         )}
//                     </div>
//                 </div>
                
//                 {/* 2. SCROLLABLE CONTENT AREA */}
//                 {/* This is the sibling that will scroll underneath the sticky header. */}
//                 <div className='scrollable-lists-content p-5'> 
//                     <div className='grid grid-cols-2 lg:grid-cols-1 lg:gap-y-8'>
//                         <div className='popular-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
//                                 Popular searches
//                             </h3>
//                             <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
//                                 <li className='cursor-pointer'>Revive Legging</li>
//                                 <li className='cursor-pointer'>Core Tee</li>
//                                 <li className='cursor-pointer'>Push Tank</li>
//                             </ul>
//                         </div>

//                         <div className='recent-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] tracking-normal uppercase'>
//                                 Recent searches
//                             </h3>
//                             <ul className='mt-3 space-y-2 text-black font-inter font-normal text-[12px]'>
//                                 {recentSearches.length > 0 && recentSearches.map((term, index) => (
//                                     <li
//                                         key={index}
//                                         className="cursor-pointer"
//                                         onClick={() => handleRecentSearchClick(term)}
//                                     >
//                                         {term}
//                                     </li>
//                                 ))}
//                             </ul>
//                         </div>
//                     </div> 
//                 </div>
//             </div>

//             {/* --- RIGHT COLUMN --- */}
//             {/* This remains its own independent scrolling container. */}
//             <div className="right-column-container lg:col-span-4 h-screen overflow-y-auto p-5">
//                 <SearchProducts 
//                     onClose={closeSearch} 
//                     searchTerm={searchTerm} 
//                     setSearchTerm={setSearchTerm}
//                 />
//             </div>
//         </div>
//     );
// }

// export default SearchItem;








// PERFECT BUT INPUT ALSO SCROLLS ALONG
// import React, { useEffect, useState } from 'react';
// import SearchProducts from '../SearchProducts';
// import { useSearch } from '../../lib/hooks/useSearch';

// const SearchItem = () => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const { isSearchOpen, closeSearch } = useSearch();
//     const [recentSearches, setRecentSearches] = useState([]);

//     const handleRecentSearchClick = (term) => {
//         setSearchTerm(term);
//     };

//     useEffect(() => {
//         const stored = localStorage.getItem('recentSearches');
//         if (stored) {
//             setRecentSearches(JSON.parse(stored));
//         }
//     }, []);

//     if (!isSearchOpen) return null;

//     return (
//         // Re-establish the grid layout for the whole component.
//         // h-screen is added to make the grid container take up the full viewport height.
//         <div 
//             className='parent-div lg:grid lg:grid-cols-5 gap-3 w-full h-screen'
//             onClick={(e) => e.stopPropagation()}
//         >
//             {/* Left Column: Input and Lists */}
//             {/* This column is now a full-height, self-scrolling container. */}
//             <div className="first-div lg:col-span-1 bg-white overflow-y-auto h-screen">
                
//                 {/* 1. Sticky Header for the Input */}
//                 {/* This wrapper is sticky relative to its parent, "first-div". */}
//                 <div className='input-wrapper sticky top-0 bg-white z-10 px-5 pt-4'>
//                     <div className='relative'>
//                         <input
//                             type="text"
//                             placeholder="Search products..."
//                             value={searchTerm}
//                             onChange={(e) => setSearchTerm(e.target.value)}
//                             className="w-full font-inter text-[11px] md:text-[12px] pb-3 md:pb-4 border-b border-gray-300 outline-none text-gray-700
//                                        placeholder:font-inter placeholder:text-[13px] pr-14 bg-transparent" // bg-transparent so it uses the parent's white
//                         />
//                         {searchTerm.trim() !== '' && (
//                             <button
//                                 onClick={() => setSearchTerm('')}
//                                 className="absolute right-7 bottom-3 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
//                             >
//                                 Clear
//                             </button>
//                         )}
//                     </div>
//                 </div>
                
//                 {/* 2. Scrollable Lists within the Left Column */}
//                 {/* This content will now scroll underneath the sticky input above. */}
//                 <div className='lists-wrapper pt-5 px-5'> 
//                     <div className='mt-2 md:mt-3 grid grid-cols-2 lg:grid-cols-1 lg:gap-y-6 pb-4'>
//                         <div className='popular-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>
//                                 Popular searches
//                             </h3>
//                             <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px] space-y-1'>
//                                 <li className='cursor-pointer'>Revive Legging</li>
//                                 <li className='cursor-pointer'>Core Tee</li>
//                                 <li className='cursor-pointer'>Push Tank</li>
//                                 <li className='cursor-pointer'>Pump Short</li>
//                             </ul>
//                         </div>

//                         <div className='recent-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>
//                                 Recent searches
//                             </h3>
//                             <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px] space-y-1'>
//                                 {recentSearches.length === 0 ? (
//                                     <>
//                                         <li className='cursor-pointer'>Leggings</li>
//                                         <li className='cursor-pointer'>Core Tee</li>
//                                     </>
//                                 ) : (
//                                     recentSearches.map((term, index) => (
//                                         <li
//                                             key={index}
//                                             className="cursor-pointer"
//                                             onClick={() => handleRecentSearchClick(term)}
//                                         >
//                                             {term}
//                                         </li>
//                                     ))
//                                 )}
//                             </ul>
//                         </div>
//                     </div> 
//                 </div>
//             </div>

//             {/* Right Column: Products */}
//             {/* This column is also a full-height, self-scrolling container, independent of the left. */}
//             <div className="second-div lg:col-span-4 overflow-y-auto h-screen px-5">
//                 <SearchProducts 
//                     onClose={closeSearch} 
//                     searchTerm={searchTerm} 
//                     setSearchTerm={setSearchTerm}
//                 />
//             </div>
//         </div>
//     );
// }

// export default SearchItem;













//REASONING CODE FIRST
// const SearchItem = () => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const { isSearchOpen, closeSearch } = useSearch();
//     const [recentSearches, setRecentSearches] = useState([]);

//     const handleRecentSearchClick = (term) => {
//         setSearchTerm(term);
//     };

//     // Load recent searches from localStorage
//     useEffect(() => {
//         const stored = localStorage.getItem('recentSearches');
//         if (stored) {
//             setRecentSearches(JSON.parse(stored));
//         }
//     }, []);

//     if (!isSearchOpen) return null;

//     return (
//         // The main container no longer needs to be a grid itself.
//         <div className='parent-div w-full' onClick={(e) => e.stopPropagation()}>
            
//             {/* 1. Sticky Header for the Input */}
//             {/* This div ONLY contains the input and is made sticky. */}
//             {/* A z-index and background color are added to ensure it stays on top of content. */}
//             <div className="sticky top-0 z-10 bg-white px-5 pt-4">
//                 <div className='relative'>
//                     <input
//                         type="text"
//                         placeholder="Search products..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="w-full font-inter text-[11px] md:text-[12px] pb-3 md:pb-4 border-b border-gray-300 outline-none text-gray-700
//                                    placeholder:font-inter placeholder:text-[13px] pr-14 bg-white" // space for "Clear"
//                     />

//                     {searchTerm.trim() !== '' && (
//                         <button
//                             onClick={() => setSearchTerm('')}
//                             className="absolute right-7 bottom-3 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
//                         >
//                             Clear
//                         </button>
//                     )}
//                 </div>
//             </div>

//             {/* 2. Scrollable Content Wrapper */}
//             {/* This div now contains ALL other content and will scroll naturally. */}
//             {/* The grid layout is applied here to maintain your desired column structure. */}
//             <div className="content-wrapper lg:grid lg:grid-cols-5 gap-3 w-full px-5">
//                 {/* Left Column: Searches */}
//                 <div className="first-div pt-5 cols-span-1">
//                     <div className='grid grid-cols-2 lg:grid-cols-1 lg:gap-y-6 pb-4 border-b md:border-none border-gray-300'>
//                         <div className='popular-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>
//                                 Popular searches
//                             </h3>
//                             <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px]'>
//                                 <li className='cursor-pointer'>Revive Legging</li>
//                                 <li className='cursor-pointer'>Core Tee</li>
//                                 <li className='cursor-pointer'>Push Tank</li>
//                                 <li className='cursor-pointer'>Pump Short</li>
//                             </ul>
//                         </div>

//                         <div className='recent-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>
//                                 Recent searches
//                             </h3>
//                             <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px]'>
//                                 {recentSearches.length === 0 ? (
//                                     <>
//                                         <li className='cursor-pointer'>Leggings</li>
//                                         <li className='cursor-pointer'>Core Tee</li>
//                                         <li className='cursor-pointer'>Push Tank</li>
//                                         <li className='cursor-pointer'>Amplify Contour Legging</li>
//                                     </>
//                                 ) : (
//                                     recentSearches.map((term, index) => (
//                                         <li
//                                             key={index}
//                                             className="text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer"
//                                             onClick={() => handleRecentSearchClick(term)}
//                                         >
//                                             {term}
//                                         </li>
//                                     ))
//                                 )}
//                             </ul>
//                         </div>
//                     </div>
//                 </div>

//                 {/* Right Column: Products */}
//                 {/* Removed overflow-y-auto and maxHeight, as the whole page will scroll */}
//                 <div className="second-div lg:col-span-4 z-0">
//                     <SearchProducts
//                         onClose={closeSearch}
//                         searchTerm={searchTerm}
//                         setSearchTerm={setSearchTerm}
//                     />
//                 </div>
//             </div>
//         </div>
//     );
// };




//MAIN CODE

// import React, { useEffect, useState } from 'react'

// // import ModalPortal from '../ModalPortal';
// import SearchProducts from '../SearchProducts';
// import { useSearch } from '../../lib/hooks/useSearch';


// const SearchItem = () => {
// // const SearchModalOverlay = ({ onClose }) => {
//     const [searchTerm, setSearchTerm] = useState('');
//     const { isSearchOpen, closeSearch} = useSearch();

//     const [recentSearches, setRecentSearches] = useState([]);

//     const handleRecentSearchClick = (term) => {
//         setSearchTerm(term)
//     }

//     // Load recent searches from localStorage
//     useEffect(() => {
//         const stored = localStorage.getItem('recentSearches');
//         if (stored) {
//         setRecentSearches(JSON.parse(stored));
//         }
//     }, []);

//     if (!isSearchOpen) return null;
//   return (
//     <div 
//         className='parent-div lg:grid lg:grid-cols-5 gap-3 w-full'
//         onClick={(e) => e.stopPropagation()}
//     >
//         {/* Sticky search bar outside scrollable section md:w-fit*/}
//         <div className="first-div pt-4 cols-span-1 pl-5 bg-white sticky top-0  overflow-y-auto">
          
//             <div className='input-searches sticky top-0 bg-white'>
//                 <div className='sticky relative top-0 z-100 bg-white'>
//                     <input
//                         type="text"
//                         placeholder="Search products..."
//                         value={searchTerm}
//                         onChange={(e) => setSearchTerm(e.target.value)}
//                         className="w-full font-inter text-[11px] md:text-[12px] pb-3 md:pb-4 border-b border-gray-300 outline-none text-gray-700
//                                 placeholder:font-inter placeholder:text-[13px] pr-14 bg-white" // space for "Clear"
//                     />

//                     {searchTerm.trim() !== '' && (
//                         <button
//                         onClick={() => setSearchTerm('')}
//                         className="absolute right-7 bottom-3 text-[12px] text-gray-500 cursor-pointer hover:text-black font-inter transition"
//                         >
//                         Clear
//                         </button>
//                     )}

//                 </div>
                
            
           
//                 <div className='pt-5 md:col-span-1'>  
//                     <div className='mt-2 md:mt-3 grid grid-cols-2 lg:grid-cols-1 lg:gap-y-6 pb-4 border-b md:border-none border-gray-300 '>
//                         <div className='popular-searches '>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>
//                                 Popular searches
//                             </h3>
//                             <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px] '>
//                                 <li className='text-black font-inter font-normal tracking-normal text-[11px] cursor-pointer'>Revive Legging</li>
//                                 <li className='text-black font-inter font-normal tracking-normal text-[11px]  cursor-pointer'>Core Tee</li>
//                                 <li className='text-black font-inter font-normal tracking-normal text-[11px] cursor-pointer'>Push Tank</li>
//                                 <li className='text-black font-inter font-normal tracking-normal text-[11px] cursor-pointer'>Pump Short</li>

//                             </ul>
//                         </div>

//                         <div className='recent-searches'>
//                             <h3 className='font-proximanova text-black font-bold text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>Recent searches</h3>

//                             <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[11px]'>
//                                 {recentSearches.length === 0 ? (
//                                     <>
//                                     <li className='cursor-pointer'>Leggings</li>
//                                     <li className='cursor-pointer'>Core Tee</li>
//                                     <li className='cursor-pointer'>Push Tank</li>
//                                     <li className='cursor-pointer'>Amplify Contour Legging</li>
//                                     </>
//                                 ) : (
//                                     recentSearches.map((term, index) => (
//                                     <li 
//                                     key={index} 
//                                     className="text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer"
//                                     onClick={() => handleRecentSearchClick(term)}
//                                     >
//                                         {term}
//                                     </li>
//                                     ))
//                                 )}
//                             </ul>
//                         </div>
//                     </div>  
//                 </div>

//             </div>
           

//         </div>
         

//         {/* Scrollable content */}
//         <div className="second-div lg:col-span-4 overflow-y-auto pl-5 pr-5 z-0" style={{ maxHeight: '100vh' }}>
//             <SearchProducts  
//                 onClose={closeSearch} 
//                 searchTerm={searchTerm} 
//                 setSearchTerm={setSearchTerm}
//             />
//         </div>
//     </div>
         
//   )
// }

// export default SearchItem;