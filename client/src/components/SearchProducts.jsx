import React, { useEffect, useState } from 'react'
import { products } from '../assets';
import TrendingProducts from './TrendingProducts'


const SearchProducts = ({ onProductClick, searchTerm, setSearchTerm }) => {
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [recentSearches, setRecentSearches] = useState([]);

    
    const handleRecentSearchClick = (term) => {
        setSearchTerm(term)
    }

    const handleClick = (product) => {
        onProductClick(product); // this handles both: open product + close overlay
    };

    // Load recent searches from localStorage
    useEffect(() => {
        const stored = localStorage.getItem('recentSearches');
        if (stored) {
        setRecentSearches(JSON.parse(stored));
        }
    }, []);


    // Filter products when searchTerm changes
    useEffect(() => {
        const trimmed = searchTerm.trim();
        
        if (trimmed === '') {
        // Reset filtered products and loading state when search is cleared
        setFilteredProducts([]);
        setIsLoading(false);
        return;
        }

        setIsLoading(true); // Show loading while filtering

        const delay = setTimeout(() => {
        const results = products.filter((product) =>
            product.name.toLowerCase().includes(trimmed.toLowerCase())
        );
        setFilteredProducts(results);
        setIsLoading(false);

        // Update recent searches (avoid duplicates, keep max 5)
        setRecentSearches((prev) => {
            const updated = [trimmed, ...prev.filter((term) => term !== trimmed)].slice(0, 4);
            localStorage.setItem('recentSearches', JSON.stringify(updated));
            return updated;
        });
        }, 400); // Simulate "thinking"

        return () => clearTimeout(delay); // Cancel timeout if user types again
    }, [searchTerm]);



    const showTrending = searchTerm?.trim() === '' || filteredProducts.length === 0;
    const trimmedSearch = searchTerm.trim();
    const isSearchEmpty = trimmedSearch === '';
    const hasResults = filteredProducts.length > 0;


  return (
    // <div className='bg-white p-5 md:grid md:grid-cols-3'>
     <div className='bg-white pt-5'>
    
        {/* Popular & Recent Searches */}
        {/* <div className='first-div hidden md:block md:col-span-1'>   */}
            {/* <div className='mt-2 md:mt-3 grid grid-cols-2 md:grid-cols-1 md:gap-7 pb-4 border-b md:border-none border-gray-300'>
                <div className='popular-searches'>
                    <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 uppercase'>
                        Popular searches
                    </h3>
                    <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[12px]'>
                        <li className='text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer'>Revive Legging</li>
                        <li className='text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer'>Core Tee</li>
                        <li className='text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer'>Push Tank</li>
                        <li className='text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer'>Amplify Contour Legging Tee</li>

                    </ul>
                </div>
                <div className='recent-searches'>
                    <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 uppercase'>Recent searches</h3>

                    <ul className='mt-2 text-black font-inter font-normal tracking-normal text-[12px]'>
                        {recentSearches.length === 0 ? (
                            <>
                            <li className='cursor-pointer'>Leggings</li>
                            <li className='cursor-pointer'>Core Tee</li>
                            <li className='cursor-pointer'>Push Tank</li>
                            <li className='cursor-pointer'>Amplify Contour Legging Tee</li>
                            </>
                        ) : (
                            recentSearches.map((term, index) => (
                            <li 
                            key={index} 
                            className="text-black font-inter font-normal tracking-normal text-[12px] cursor-pointer"
                            onClick={() => handleRecentSearchClick(term)}
                            >
                                {term}
                            </li>
                            ))
                        )}
                    </ul>
                </div>
            </div>   */}
        {/* </div> */}

        {/*Right column && Product List */}
        {/* <div className='second-div mt-4 md:mt-0 md:col-span-3'> */}
        <div className='second-div '>

            {/* Heading Section */}
            {isSearchEmpty ? (
                // Trending Products 
                <h3 className='font-proximanova text-black font-bold sticky top-0 text-[11px] md:text-[11px] tracking-normal leading-1.5 uppercase'>
                Trending Products
                </h3>
            ) : hasResults ? (
                // X Results Found 
                <div className='border-b border-gray-300 pb-4 mb-4'>
                    <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 capitalize'>
                        {`${filteredProducts.length} Product${filteredProducts.length > 1 ? 's' : ''}`}
                    </h3>
                </div>
            ) : (
                // No results (centered with border)
                <div className='border-b border-gray-300 pb-4 mb-4'>
                    <h3 className='font-proximanova text-black font-bold text-[12px] tracking-normal leading-1.5 uppercase text-center'>
                        We're sorry, but no results could be found
                    </h3>
                </div>
            )}

            <TrendingProducts 
                products={showTrending ? products : filteredProducts} 
                onProductClick={onProductClick}
                isLoading={isLoading} // pass to show skeletons
            />
        </div>
    
    </div>
  )
}

export default SearchProducts