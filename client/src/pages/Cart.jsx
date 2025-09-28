import React, { useEffect, useState } from 'react'
import RecommendedButton from '../components/designLayouts/RecommendedButton';
import { products } from '../assets';
import RecommendedProducts from '../components/RecommendedProducts';


const Cart = () => {
    const [activeTab, setActiveTab] = useState('recommended');
    const [recentlyViewed, setRecentlyViewed] = useState([]);

 
    const recommended = products
    .slice(0, 10) // or randomize if you like
    .map((p) => ({
      ...p,
      id: String(p.id),
      slug: p.slug || `product-${p.id}`,
      name: p.name || 'Unnamed Product',
    }));



    // Update recently viewed
    useEffect(() => {
      const viewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
      setRecentlyViewed(viewed);
    }, []);

  return (
    <div className=''>
     
      <div className='block lg:hidden'>YOUR BAG</div>


      <div className='flex flex-col-reverse lg:flex-row lg:h-screen  lg:overflow-hidden'>

        {/* Recommended/Recently Viewed products  */}
        <div className='recommeded-div pt-4 lg:w-2/3 w-full lg:overflow-y-auto'>

          <div className='font-inter text-[10px] font-medium '>
            <RecommendedButton 
              text={'You might like'}
              button1='Recommended' 
              button2='Recently Viewed'
              active={activeTab}
              setActive={setActiveTab}
            />

            <div>
              {/* Products List */}
              <RecommendedProducts
                products={activeTab === 'recommended' ? recommended : recentlyViewed}
              />
            </div>
          </div>
        </div>


        {/* List Cart Items  */}
        <div className='cart-bag flex flex-col items-center justify-center text-center w-full min-h-[60vh] lg:w-1/3 lg:border-l border-gray-300'>
          <p className='font-proximanova text-[13px] leading-2 tracking-normal font-bold uppercase'>Your BAG IS EMPTY</p>
          <p className='font-inter font-medium leading-1 tracking-normal'>Give your bag some love </p>

          <div>
            <button className='capitalize'>Shop Women</button>
            <button className=' capitalize'>Shop Men</button>
          </div>

        </div>


      </div>

    </div>
  )
}

export default Cart;