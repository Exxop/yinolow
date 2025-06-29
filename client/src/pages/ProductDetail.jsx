import React, { useEffect, useState, setRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom';

import useFetchHook from '../lib/helpers/useFetchHook';
import { products } from '../assets';
// import { useModal } from '../context/ModalContextttt';


import ImageBox from '../components/designLayouts/ImageBox';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode} from 'swiper/modules';

import 'swiper/css';
import CustomButton from '../components/designLayouts/CustomButton';
import RecommendedButton from '../components/designLayouts/RecommendedButton';
import RecommendedProducts from '../components/RecommendedProducts';
import useOnScreenHook from '../lib/helpers/useOnScreenHook';
import useIsMobile from "../lib/helpers/screenDetection"
import { showProductAddedToast } from '../lib/helpers/toastHelpers';
import { useModal } from '../lib/hooks/useModal';


const ProductDetail = () => {
      const { id } = useParams();
      const { selectedProduct, sheetOpen, openSheet} = useModal();
      // const navigate = useNavigate();
      const [activeTab, setActiveTab] = useState('recommended');
      const [recentlyViewed, setRecentlyViewed] = useState([]);
      const [loading, setLoading] = useState(true); // New loading state

      const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

      // Use selectedProduct for modal, or fetch from URL for standalone
      const product = sheetOpen ? selectedProduct : products.find((p) => p.id === parseInt(id));

      const [selectedColor, setSelectedColor] = useState(product.color);
      const [selectedSize, setSelectedSize] = useState(null);

      const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);
      const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
      const isMobiles = useIsMobile(); // true if screen < 600
      const [setRef, visible] = useOnScreenHook({threshold: 0});
    
    
      // Simulate async loading for product fetch
      useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
          console.log('ProductDetail: Loading complete for product ID:', id);
          setLoading(false);
        }, 350); // Match BottomSheet spinner duration
        return () => clearTimeout(timer);
      }, [id]); // Trigger on route change (id changes)
    
      
      if (!product) {
        console.error('ProductDetail: No valid product found', { sheetOpen, selectedProduct, id });
        return <div className="p-4 text-center text-red-500">Product not found</div>;
      }
    
      console.log('ProductDetail rendering for:', product.id, product.name); // Debug
    
      // Recommended products
      // const recommended = products.filter(
      //   (p) => p.id !== product.id && p.tags?.some((tag) => product.tags?.includes(tag))
      // );
    
      // filter recommended data based on product tags
      const recommended = products
        .filter((p) => p.id !== product.id && p.tags?.some((tag) => product.tags?.includes(tag)))
        .map((p) => ({
          ...p,
          id: String(p.id), // Ensure id is a string
          slug: p.slug || `product-${p.id}`, // Provide fallback slug
          name: p.name || 'Unnamed Product', // Provide fallback name
        }))
        .filter((p) => p.id && p.name && p.slug); // Exclude invalid products
    

      // Update recently viewed
      useEffect(() => {
        const viewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
        const filtered = viewed.filter((p) => p.id !== product.id);
        const updated = [product, ...filtered].slice(0, 10);
        localStorage.setItem('recentlyViewed', JSON.stringify(updated));
        setRecentlyViewed(JSON.parse(localStorage.getItem('recentlyViewed')) || []); // store recently viewed data in useState
      }, [product.id, activeTab]);

      
      useEffect(() => {
        const handleResize = () => {
          setIsMobile(window.innerWidth <= 600);
          setIsLargeScreen(window.innerWidth >= 1024);
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
      }, [])
    
      
    
      if (loading) {
        return (
          <div className="min-h-[80vh] flex justify-center items-center">
            <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
          </div>
        );
      }
   

    // 
    // useEffect(() => {
    //   const observer = new IntersectionObserver(([entry]) => {
    //     setVisible(entry.isIntersecting);
    //   })
    // })

    // const { data, loading, error } = useFetchHook(`https://api.escuelajs.co/api/v1/products/${id}`)
  return (
      <>
        <div className='bg-white'>
          {/* min-h-screen */}
          <div className='relative'>
            {/* h-screen  */}
            <div className=''>
              <Swiper
                grabCursor={true}
                freeMode={true}
                modules={[FreeMode]}
                slidesPerView="auto"
                className="w-full"
              >
                {product.images.map((image, index) => (
                  <SwiperSlide key={index} className='!w-[500px] active:cursor-grabbing'>
                    <ImageBox imgSrc={image} width={500} className='object-cover h-full w-[500px]'/>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
        
            <div className="detailInfo lg:absolute sm:flex gap-6 justify-between lg:block top-[14.5%] right-[2.5%] w-full lg:w-[320px] bg-white z-2 lg:rounded-[10px] lg:border border-gray-300 lg:p-4 p-5 lg:shadow-lg">
            
              <div className='sm:hidden colorSecletion flex justify-items-start mb-4 gap-2 '>
                    {product?.colors.map((color) => (
                      <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`cursor-pointer w-6 h-6 rounded-full border-2 ${selectedColor === color ? `ring-0.2 ring-${selectedColor}` : `border-${color}-300`} bg-${color}-500`}
                      ></button>
                    ))}
              </div>
            
              <div className='small-screen flex-1'>
                <h1 className='text-[13.2px] sm:text-[14px] font-proximanova text-black font-bold leading-5 uppercase'>{product.name}</h1>
                <div className='flex justify-between items-center text-center mt-1 lg:mt-0.5'>
                  <div className='flex justify-center items-center'>
                      <p className='text-[12px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold'><span className='font-extrabold'>{selectedColor}</span></p>
                      <span className="mx-2 text-black-500 sm:hidden">•</span>
                      <p className='sm:hidden text-[12px] sm:text-[10.5px] lg:text-[10px] text-black-900 font-inter font-bold tracking-normal leading-5'><span>{product.colors.length} Colors</span></p>
                      <span></span>
                  </div>
                  
                  <div className='flex items-center flex-wrap'>
                    <span className='text-[12px] md:text-[13px] lg:text-[11px] font-proximanova text-black font-bold leading-5 tracking-normal'>
                      
                      <span style={{ fontFamily: `'Inter', sans-serif`, fontWeight: 1000, textShadow: '0 0 2px rgba(0, 0, 0, 0.1)' }} className="mr-[1px]  font-extrabold text-black text-[11px] md:text-[12px] lg:text-[11px]">&#8373;</span>
                      {product.price}</span>
                  </div>
                </div>
                <p className='font-inter text-black text-[10.7px] sm:text-[10.8px] lg:text-[10px] opacity-80 tracking-normal leading-5 capitalize lg:border-b-[0.1px] border-gray-300 mt-1 lg:mt-0 pb-1'>
                  {product.productLine}</p>
              </div>
            
              <div className='small-screen-part2 flex-1'>
                <div className='colors mt-2'>
                  <div className='flex justify-between'>
                    <p className='hidden sm:block text-[12px] sm:text-[10.5px] lg:text-[10px] text-black font-inter font-bold tracking-normal leading-5'><span>{product.colors.length} Colors</span></p>
                    <p className='hidden sm:block text-[13px] sm:text-[10.5px]  lg:text-[10px] text-black font-bold font-inter  tracking-normal leading-5 opacity-80 capitalize'><span>{selectedColor}</span></p>
                  </div>

                  <div className='hidden colorSecletion sm:flex justify-items-start mt-4 mb-4 gap-2 '>
                    {product?.colors.map((color) => (
                      <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`cursor-pointer w-6 h-6 rounded-full border-2 ${selectedColor === color ? `ring-0.2 ring-${selectedColor}` : `border-${color}-300`} bg-${color}-500`}
                      ></button>
                    ))}
                  </div>
                </div>
                <div className='sizeSelection'>
                  <div ref={setRef} className='mb-3.5 lg:mb-2'>
                    <button 
                      className='sm:text-[10px] text-[11.5px] lg:text-[10px] font-inter font-bold tracking-wide text-black cursor-pointer'
                    >
                      Size Guide
                    </button>
                    
                  </div>
                  {allSizes.map((size) => {
                    const isAvailable = product.size.includes(size);
                    const isSelected = selectedSize === size;

                    return (
                      <button
                        // ref={setRef}
                        key={size}
                        onClick={() => isAvailable && setSelectedSize(size)}
                        disabled={!isAvailable}
                        className={`w-12 h-12
                          lg:w-9 lg:h-9 sm:w-11 sm:h-11 sm:text-[10.5px] md:text-[11px] text-[12.5px] lg:text-[10px] font-inter font-semibold  uppercase 
                          ml-0 lg:ml-0 mr-3.5 lg:mr-1 sm:mr-1 sm:mb-1 lg:mb-2 md:mr-1 rounded-[5px] transition-colors duration-100 cursor-pointer
                          ${isAvailable 
                            ? isSelected 
                              ? 'bg-black text-white' 
                              : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] text-opacity-80' 
                            : 'text-gray-400 hover:bg-[rgba(13,13,13,0.1)] line-through '}
                        `}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>


                {/* For large screens: keep original placement */}
                <div className='hidden customButton lg:block z-100'>
                  <CustomButton 
                      text={`${selectedSize ? `Add  ${selectedSize}  To Bag` : 'Select Size'}`}  
                      bgColor='bg-black' 
                      textColor='text-white' 
                      padding='px-6' 
                      textSize='text-[13px]'
                      minWidth='min-w-[280px]'
                      paddingY='py-[11.5px]'
                      onClick={() => {
                        if (!selectedSize) return; 
                          // toast.error('Please select a size.');
                        //   return;
                        
                        showProductAddedToast({
                          image: product.images[0],
                          name: product.name,
                          size: selectedSize,
                          color: selectedColor
                        })
                      }}
                    
                  />
                </div>

              {/* Button for small screens: fixed at bottom center */}
              {!isLargeScreen && (isMobile ? visible : true) && (
                  <div 
                  className={`
                    fixed bottom-7 left-1/2 transform -translate-x-1/2 w-full px-4 z-200
                    lg:hidden flex justify-center
                    transition-all duration-500 ease-in-out
                    ${isMobiles && visible ? 'translate-y-0 opacity-100' : isMobiles ? 'translate-y-20 opacity-0 pointer-events-none' : ''}
                  `}  
                  >
                    <CustomButton 
                      text={`${selectedSize ? `Add  ${selectedSize}  To Bag` : 'Select Size'}`}  
                      bgColor='bg-black' 
                      textColor='text-white' 
                      padding='py-3' 
                      textSize='text-[15px]'
                      minWidth='min-w-[360px] md:min-w-[400px]'
                      paddingY='py-4 md:py-4.5'
                      border='border-1'
                      onClick={() => {
                        if (!selectedSize) return; 
                          // toast.error('Please select a size.');
                        //   return;
                        
                        showProductAddedToast({
                          image: product.images[0],
                          name: product.name,
                          size: selectedSize,
                          color: selectedColor
                        })
                      }}
                      
                    />
                  </div>
                )}


        
                <div className='materialWashingDirect sm:mt-0.5 lg:mt-3 border-t-[0.1px] border-gray-300 pt-2'>
                  <p className='text-[12px] sm:text-[10.5px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold mt-1 lg:mt-0 lg:mb-1 mb-3'><span>Materials And Washing Directions</span></p>
                  {product.material.map((material, index) => (
                    <ul key={index} className='list-disc pl-4'>
                      <li className='font-inter font-black text-[12px] sm:text-[10.5px] lg:text-[10px] opacity-70 tracking-normal leading-4.5 lg:leading-3.5'>{material}</li>
                    </ul>
                  ))}
                </div>
                <div className='description mt-3 border-t-[0.1px]  border-gray-300 pt-2'>
                  <p className='text-[12px] mt-1 lg:mt-0 sm:text-[10.5px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold'><span>Description</span></p>
                  <p className='font-inter font-black text-[12px] sm:text-[10.5px] lg:text-[10px] opacity-70 tracking-normal leading-4.5 lg:leading-3.5  lg:mt-0 mt-3'>
                    {product?.description}
                  </p>
                </div>

              </div>

            </div>
          </div>

          {/* Recommended/Recently Viewed products  */}
          <div className='mt-1'>
            {/* Recommended and recently Viewed Buttons */}
            <RecommendedButton
              text={'You might also like'}
              button1='Recommended' 
              button2='Recently Viewed'
              active={activeTab}
              setActive={setActiveTab}
              />

            <div>
              {/* Products List */}
              <RecommendedProducts
                products={activeTab === 'recommended' ? recommended : recentlyViewed}
                onOpen={(product) => {
                  console.log('ProductDetail: Opening sheet for recommended product:', product.id, product.name);
                  openSheet(product);
                }}
              />
            </div>
          </div>
        </div>
      </>
   
  )
}

export default ProductDetail;