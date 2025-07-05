import React, { useEffect, useState, setRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { CiHeart } from "react-icons/ci";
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
  // --- ALL HOOKS MUST BE DECLARED AT THE TOP LEVEL, UNCONDITIONALLY ---
  const { id } = useParams();
  const { selectedProduct, sheetOpen, openSheet } = useModal();
  const [activeTab, setActiveTab] = useState('recommended');
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeButton, setActiveButton] = useState('fabric');
 
  const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

  // Determine the product to display
  // This logic is crucial: it tries to get product from modal first, then from URL
  const product = sheetOpen ? selectedProduct : products.find((p) => p.id === parseInt(id));

  // Initialize selectedColor and selectedSize.
  // These should be initialized *after* product is determined for the current render.
  // However, `useState` must be called unconditionally.
  // We'll update their values inside `useEffect` if `product` changes.
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  const isMobiles = useIsMobile();
  const [setRef, visible] = useOnScreenHook({ threshold: 0 });

  const highlights = product.highlights;


  const renderContent = () => {
    switch (activeButton) {
      case 'fabric':
        return (
          <>
            <div className='flex flex-col justify-self-start'>
              <div className='font-roboto'>
                <p className='text-[9px] md:text-[10px] lg:text-[11px] font-proximanova text-black leading-5 tracking-normal font-bold mt-1 lg:mt-0 lg:mb-1'><span>Fit suggestion</span></p>
                {product.fit.map((fit, index) => (
                    <ul key={index} className='list-none font-roboto mt-[-2px] pl-0'>
                      <li className='font-roboto text-[9px] md:text-[10px] lg:text-[11px] opacity-70 mb-2 list-none'>{fit}</li>
                    </ul>
                  ))}

              </div>
              <div className='font-roboto'>
                <p className='text-[9px] md:text-[10px] font-proximanova text-black leading-5 tracking-normal font-bold mt-1 lg:mt-0 '><span>Materials and washing directions</span></p>
                  {product.material.map((material, index) => (
                    <ul key={index} className='list-disc font-roboto mt-[1px] pl-4'>
                      <li className='font-roboto text-[9px] md:text-[11px] lg:text-[11px] mb-2 opacity-80'>{material}</li>
                    </ul>
                  ))}

              </div>

            </div>
          
          </>
        )
      case 'description':
        return (
            <>
            <div className='flex flex-col justify-self-start'>
                {highlights && highlights.length > 0 && (
                    <div className='font-roboto'>
                      <p className='text-[9px] md:text-[10px] lg:text-[11px] font-proximanova text-black leading-5 tracking-normal font-bold mt-1 lg:mt-0 lg:mb-1'><span>Highlights</span></p>
                      {product?.highlights?.map((highlight, index) => {
                          return (
                            <>  
                              <ul key={index} className='list-none font-roboto mt-[-2px] pl-0'>
                                <li className='font-roboto text-[9px] md:text-[10px] lg:text-[11px] opacity-70 mb-2 list-none'>{highlight}</li>
                              </ul>
                          </>
                          )  
                      })}
                    </div>
                )}
              

              <div className='font-roboto'>
                <p className='text-[9px] sm:text-[9.5px] font-proximanova text-black leading-5 tracking-normal font-bold mt-1 lg:mt-0 '><span>Description</span></p>
                  {/* {product.material.map((material, index) => (
                    <ul key={index} className='list-disc font-roboto mt-[1px] pl-4'>
                      <li className='font-roboto text-[9px] md:text-[11px] lg:text-[11px] mb-2 opacity-80'>{material}</li>
                    </ul>
                  ))} */}

                  <span className='font-roboto text-[8px] sm:text-[9px] opacity-70 tracking-normal'>
                    {product?.description}
                  </span>

              </div>

            </div>
          
          </>
        )
      case 'shipping':
        return (
          <>
            <div className='font-roboto text-[9px] md:text-[10px] lg:text-[11px]  mb-2 '>
                <p className='font-roboto text-[9px] md:text-[10px] lg:text-[11px]  mb-1'>Standard Shipping - &#8373;15 gh</p>
                <ul className='font-roboto text-[9px] md:text-[9.5px] lg:text-[11px] mb-2 list-disc pl-3 opacity-90'>
                  <li>Estimated Deliver 3-5 business days. *Once your order has shipped</li>
                  <li>Free Standard Shipping on orders over &#8373;500 gh </li>
                </ul>

              <p className='font-roboto mb-1 text-[9px] md:text-[10px] lg:text-[11px] '>Expedited Shipping - &#8373;25 gh</p>
              <ul className='mb-2 font-roboto text-[9px] md:text-[9.5px] lg:text-[11px] opacity-90 list-disc pl-3'>
                  <li>Estimated delivery 2-3 business days. *Once your order has shipped</li>
              </ul>
              

              <span className='font-roboto text-[9px] md:text-[10px] lg:text-[11px] '>Returns</span>
              <ul className='font-roboto text-[9px] md:text-[9.5px] lg:text-[11px] opacity-95 list-disc pl-3'>
                <li>6-Day Return Policy, excluding final sale items, underwear, bottles, and socks</li>
              </ul>

            </div>
            
          </>
        )
      default:
        return null;
    }
  };

  // --- Effects (all called unconditionally) ---

  // Effect to initialize/update selectedColor and selectedSize, and handle loading state
  useEffect(() => {
    if (product) {
      // Only set these states if a valid product object is present
      // setSelectedColor(product.color); // Set initial color from product
      setSelectedColor(product.colors?.[0] || null);
      setSelectedSize(null); // Reset size for a new product view

      setLoading(true); // Start loading for new product data display
      const timer = setTimeout(() => {
        console.log('ProductDetail: Loading complete for product ID:', product.id);
        setLoading(false);
      }, 350); // Matches BottomSheet spinner duration
      return () => clearTimeout(timer);
    } else {
      // If no product is available (e.g., sheet is closing or product not found),
      // reset states and ensure loading is false.
      setSelectedColor(null);
      setSelectedSize(null);
      setLoading(false);
    }
  }, [product]); // Re-run when product ID or default color changes --> product?.id, product?.color

  // Update recently viewed
  useEffect(() => {
    if (product) { // Only update if a valid product exists
      const viewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
      const filtered = viewed.filter((p) => p.id !== product.id);
      const updated = [product, ...filtered].slice(0, 10);
      localStorage.setItem('recentlyViewed', JSON.stringify(updated));
      setRecentlyViewed(updated);
    } else {
      setRecentlyViewed([]); // Clear if no product is being viewed
    }
  }, [product]); // Depend only on product ID for this effect --> product?.id

  // Resize listener
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 600);
      setIsLargeScreen(window.innerWidth >= 1024);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []); // Empty dependency array means this runs once on mount and cleans up on unmount

  // --- Conditional Renders (after all hooks are called) ---

  // Display loading spinner or error if product is not yet available or loading
  if (loading || !product) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center text-red-500">
        {loading ? (
          <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
        ) : (
          "Error: Product data unavailable."
        )}
      </div>
    );
  }

  // At this point, 'product' is guaranteed to be a valid object
  console.log('ProductDetail rendering for:', product.id, product.name);

  // Filter recommended data based on product tags (now that 'product' is defined)
  const recommended = products
    .filter((p) => p.id !== product.id && p.tags?.some((tag) => product.tags?.includes(tag)))
    .map((p) => ({
      ...p,
      id: String(p.id),
      slug: p.slug || `product-${p.id}`,
      name: p.name || 'Unnamed Product',
    }))
    .filter((p) => p.id && p.name && p.slug); // Ensure valid structure
   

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
                {selectedColor?.images?.map((image, index) => (
                  <SwiperSlide key={index} className='!w-[500px] active:cursor-grabbing'>
                    <ImageBox imgSrc={image} width={500} className='object-cover h-full w-[500px]'/>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
        
            {/* Main Product Detail Container  */}
            <div className="detailInfo lg:absolute gap-6 justify-between lg:block top-[14.5%] right-[2.5%] w-full lg:w-[320px] bg-white z-2 lg:rounded-[10px] lg:border border-gray-300 lg:p-4 p-5 lg:shadow-lg
            
            ">
            
              {/* Product Detail info  flex-1*/}
              <div className='small-screen border-b-1 pb-0.5 sm:border-none border-gray-200'>
                {/* Product Name  */}
                <h1 className='text-[13.2px] sm:text-[14px] font-proximanova text-black font-bold uppercase'>{product.name}</h1>

                {/* Product Price  */}
                <div className='mt-0 p-0 lg:mt-0.5 '>
                  {/* <div className='flex justify-center items-center'> */}
                      {/* <p className='text-[12px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold'><span className='font-extrabold'>{selectedColor.name}</span></p> */}
                      {/* <span className="mx-2 text-black-500 sm:hidden">•</span> */}

                      {/* <p className='sm:hidden text-[12px] sm:text-[10.5px] lg:text-[10px] text-black-900 font-inter font-bold tracking-normal leading-5'><span>{product.colors.length} Colors</span></p> */}
                      {/* <span></span> */}
                  {/* </div> */}
                  <div className='flex items-center flex-wrap justify-end mb-0 pb-0'>
                    <span className='text-[12px] md:text-[13px] lg:text-[11px] font-proximanova text-black font-extrabold tracking-normal mt-[-6px]'>
                      
                      <span style={{ fontFamily: `'Inter', sans-serif`, fontWeight: 1000, textShadow: '0 0 2px rgba(0, 0, 0, 0.1)' }} className="mr-[1px] font-extrabold text-black text-[11px] md:text-[12px] lg:text-[11px]">&#8373;</span>
                      <span className='font-proximanova'>{product.price}</span>
                    </span>
                  </div>
                </div>

                <p className='font-inter text-black text-[10.7px] sm:text-[10.8px] lg:text-[10px] opacity-80 tracking-normal capitalize lg:border-b-[0.1px] border-gray-300 lg:mt-0 pb-1 mt-[-6px] leading-none'>
                  {product.productLine}</p>
              </div>
            

              <div className='small-screen-part2 flex-1'>
                <div className='colors mt-1'>
                  {/* Selected Color  */}
                  <div className='flex flex-col'>
                    <p className='text-[13px] sm:text-[10.5px] lg:text-[10px] text-black font-bold font-inter tracking-normal opacity-80 capitalize'><span>{selectedColor?.name}</span></p>
                  </div>

                  {/* Product -- Available Colors  */}
                  <div className='flex justify-items-start mt-1.5 gap-1 '>
                    {product?.colors.map((color) => (
                      <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`cursor-pointer w-6 h-6  ${selectedColor === color ? `ring-0.2 ring-${selectedColor}` : `border-${color}-300`} bg-${color}-500`}
                      style={{backgroundColor: color.hex || '#ccc'}}
                      aria-label={`Select color ${color.name}`}
                      ></button>
                    ))}
                  </div>
                </div>

                {/* Product Size Guide and Selection  */}
                <div>
                  <div ref={setRef} className='flex items-center justify-between mb-3.5 font-roboto mt-3 lg:mb-2'>
                    <span className='text-[9px] md:text-[10px] opacity-90 hover:opacity-70 active:opacity-70 transition-all uppercase'>Size</span>
                    <button 
                      className='text-[9px] md:text-[10px] sm:text-[10px] lg:text-[10px] tracking-wide text-black underline opacity-90  hover:opacity-70 active:opacity-70 uppercase transition duration-200 cursor-pointer'
                    >
                      Size Guide
                    </button>
                    
                  </div>

                  <div className='flex gap-[2px] w-full'>
                    {allSizes.map((size) => {
                    const isAvailable = product.size.includes(size);
                    const isSelected = selectedSize === size;

                    return (
                      <button
                        // ref={setRef } w-12 h-12  lg:w-9 lg:h-9 sm:w-11 sm:h-11
                        key={size}
                        onClick={() => isAvailable && setSelectedSize(size)}
                        disabled={!isAvailable}
                        // className={`min-w-[3.5rem]
                        //    sm:text-[10.5px] md:text-[11px] text-[12.5px] lg:text-[10px] font-inter font-semibold  uppercase overflow-hidden
                        //   ml-0 lg:ml-0 mr-3.5 lg:mr-1 sm:mr-1 sm:mb-1 lg:mb-2 md:mr-1 rounded-[5px] transition-colors duration-100 cursor-pointer
                        //   ${isAvailable 
                        //     ? isSelected 
                        //       ? 'bg-black text-white' 
                        //       : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] text-opacity-80' 
                        //     : 'text-gray-400 hover:bg-[rgba(13,13,13,0.1)] line-through '}
                        // `}
                        className={`flex-1 sm:text-[10px] text-[10px] font-roboto min-w-[60px] min-h-[22px] border border-gray-200 uppercase overflow-hidden 
                          ${isAvailable 
                            ? isSelected
                              ? 'bg-black text-white'
                              : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] text-opacity-40'
                              : 'text-gray-400 line-through cursor-not-allowed'
                          }
                          `}
                      >
                        {size}
                      </button>
                    );
                    })}
                  </div>
                 
                  
                </div>


                {/* For large screens -- Custome Button: keep original placement */}
                <div className='customButton mt-4 mb-3 w-full flex gap-1.5'>
                  <CustomButton 
                      text={`${selectedSize ? `Add ${selectedSize}  To Bag` : 'Select Size'}`}  
                      // bgColor='bg-black' 
                      bgColor={`${selectedSize ? 'bg-black' : 'bg-black opacity-60'}`}
                      textColor='text-white' 
                      padding='px-6' 
                      textSize='text-[13px]'
                      // minWidth='min-w-[280px]'
                      minWidth='w-full'
                      paddingY='py-[11.5px]'
                      onClick={() => {
                        if (!selectedSize) return; 
                          // toast.error('Please select a size.');
                        //   return;
                        
                        showProductAddedToast({
                          image: product.images[0],
                          name: product.name,
                          size: selectedSize,
                          color: selectedColor.name
                        })
                      }}
                  />
                  <button className='w-10 h-10 bg-black hover:opacity-80 flex items-center justify-center rounded-sm transition duration-500 cursor-pointer'>
                      <CiHeart className='text-white text-[28px]'/>
                  </button>
                </div>

                {/* For Small screens -- Custome Button: fixed at bottom center */}
                {!isLargeScreen && (isMobile ? visible : true) && (
                    <div 
                    className={`hidden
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
                            color: selectedColor.name
                          })
                        }}
                        
                      />
                    </div>
                )}

                <div className='w-full flex flex-col gap-5 font-roboto'>
                  <div className='flex font-roboto  border-t-1 border-gray-200'>
                    <button
                      onClick={() => setActiveButton('fabric')}
                      className={`text-[10.5px] font-roboto text-black opacity-90  flex-1 hover:bg-blue-50 cursor-pointer uppercase ${
                        activeButton === 'fabric' ? 'border-b border-black' : 'text-gray-500'
                      }`}
                    >
                      Fit & Fabric
                    </button>

                     <button
                        onClick={() => setActiveButton('description')}
                        className={`text-[10.5px] font-roboto py-2 flex-1 hover:bg-blue-50 cursor-pointer uppercase ${
                        activeButton === 'description' ? 'border-b border-black' : 'text-gray-500'
                        }`}
                     >
                      Description
                    </button>

                     <button
                      onClick={() => setActiveButton('shipping')}
                      className={`text-[10.5px] py-2 flex-1 hover:bg-blue-50 cursor-pointer uppercase ${
                        activeButton === 'shipping' ? 'border-b border-black' : 'text-gray-500'
                      }`}
                      
                     >
                      Shipping & Returns
                    </button>

                  </div>
                    
                  <div className=''>
                    {renderContent()}
                  </div>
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






//working but some html codes missing
// const ProductDetail = () => {
//   // --- ALL HOOKS MUST BE DECLARED AT THE TOP LEVEL, UNCONDITIONALLY ---
//   const { id } = useParams();
//   const { selectedProduct, sheetOpen, openSheet } = useModal();
//   const [activeTab, setActiveTab] = useState('recommended');
//   const [recentlyViewed, setRecentlyViewed] = useState([]);
//   const [loading, setLoading] = useState(true);

//   // Define allSizes here, within the component's scope
//   const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

//   // Determine the product to display
//   const product = sheetOpen ? selectedProduct : products.find((p) => p.id === parseInt(id));

//   // Initialize selectedColor and selectedSize.
//   const [selectedColor, setSelectedColor] = useState(null);
//   const [selectedSize, setSelectedSize] = useState(null);

//   const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 1024);
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
//   const isMobiles = useIsMobile();
//   const [setRef, visible] = useOnScreenHook({ threshold: 0 });

//   // --- Effects (all called unconditionally) ---

//   // Effect to initialize/update selectedColor and selectedSize when product changes
//   useEffect(() => {
//     if (product) { // Only set if product is available
//       setSelectedColor(product.color);
//       setSelectedSize(null); // Reset selected size for new product
//       setLoading(true); // Start loading for new product
//       const timer = setTimeout(() => {
//         console.log('ProductDetail: Loading complete for product ID:', product.id);
//         setLoading(false);
//       }, 350);
//       return () => clearTimeout(timer);
//     } else {
//       // If product is null (e.g., sheet is closing), reset states and loading
//       setSelectedColor(null);
//       setSelectedSize(null);
//       setLoading(false); // No product to load, so not loading
//     }
//   }, [product]); // Depend on product.id and color for re-initialization
//   // [product?.id, product?.color]

//   // Update recently viewed (always runs)
//   useEffect(() => {
//     if (product) { // Only update if a valid product exists
//       const viewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
//       const filtered = viewed.filter((p) => p.id !== product.id);
//       const updated = [product, ...filtered].slice(0, 10);
//       localStorage.setItem('recentlyViewed', JSON.stringify(updated));
//       setRecentlyViewed(updated); // Set recentlyViewed state with the updated list
//     } else {
//       setRecentlyViewed([]); // Clear recently viewed if no product
//     }
//   }, [product]); // Only re-run when the product ID changes
//   // product?.id 

//   // Resize listener (always runs)
//   useEffect(() => {
//     const handleResize = () => {
//       setIsMobile(window.innerWidth <= 600);
//       setIsLargeScreen(window.innerWidth >= 1024);
//     };
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   // --- Conditional Renders (after all hooks are called) ---

//   // Show loading spinner if still loading OR if no product is available initially
//   if (loading || !product) {
//     return (
//       <div className="min-h-[80vh] flex justify-center items-center text-red-500">
//         {loading ? (
//           <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
//         ) : (
//           "Error: Product data unavailable." // Display this if not loading but no product found
//         )}
//       </div>
//     );
//   }

//   // Now `product` is guaranteed to be defined if we reach this point
//   console.log('ProductDetail rendering for:', product.id, product.name);

//   // Filter recommended data based on product tags (can be done here now)
//   const recommended = products
//     .filter((p) => p.id !== product.id && p.tags?.some((tag) => product.tags?.includes(tag)))
//     .map((p) => ({
//       ...p,
//       id: String(p.id),
//       slug: p.slug || `product-${p.id}`,
//       name: p.name || 'Unnamed Product',
//     }))
//     .filter((p) => p.id && p.name && p.slug);

//   return (
//     <>
//       <div className='bg-white'>
//         <div className='relative'>
//           <div>
//             <Swiper
//               grabCursor={true}
//               freeMode={true}
//               modules={[FreeMode]}
//               slidesPerView="auto"
//               className="w-full"
//             >
//               {product.images.map((image, index) => (
//                 <SwiperSlide key={index} className='!w-[500px] active:cursor-grabbing'>
//                   <ImageBox imgSrc={image} width={500} className='object-cover h-full w-[500px]' />
//                 </SwiperSlide>
//               ))}
//             </Swiper>
//           </div>

//           <div className="detailInfo lg:absolute sm:flex gap-6 justify-between lg:block top-[14.5%] right-[2.5%] w-full lg:w-[320px] bg-white z-2 lg:rounded-[10px] lg:border border-gray-300 lg:p-4 p-5 lg:shadow-lg">
//             <div className='sm:hidden colorSecletion flex justify-items-start mb-4 gap-2 '>
//               {/* Ensure product.colors is an array before mapping */}
//               {product?.colors?.map((color) => (
//                 <button
//                   key={color}
//                   onClick={() => setSelectedColor(color)}
//                   className={`cursor-pointer w-6 h-6 rounded-full border-2 ${selectedColor === color ? `ring-0.2 ring-${selectedColor}` : `border-${color}-300`} bg-${color}-500`}
//                 ></button>
//               ))}
//             </div>

//             <div className='small-screen flex-1'>
//               <h1 className='text-[13.2px] sm:text-[14px] font-proximanova text-black font-bold leading-5 uppercase'>{product.name}</h1>
//               <div className='flex justify-between items-center text-center mt-1 lg:mt-0.5'>
//                 <div className='flex justify-center items-center'>
//                   <p className='text-[12px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold'><span className='font-extrabold'>{selectedColor}</span></p>
//                   <span className="mx-2 text-black-500 sm:hidden">•</span>
//                   <p className='sm:hidden text-[12px] sm:text-[10.5px] lg:text-[10px] text-black-900 font-inter font-bold tracking-normal leading-5'><span>{product.colors?.length} Colors</span></p>
//                   <span></span>
//                 </div>

//                 <div className='flex items-center flex-wrap'>
//                   <span className='text-[12px] md:text-[13px] lg:text-[11px] font-proximanova text-black font-bold leading-5 tracking-normal'>
//                     <span style={{ fontFamily: `'Inter', sans-serif`, fontWeight: 1000, textShadow: '0 0 2px rgba(0, 0, 0, 0.1)' }} className="mr-[1px]  font-extrabold text-black text-[11px] md:text-[12px] lg:text-[11px]">&#8373;</span>
//                     {product.price}
//                   </span>
//                 </div>
//               </div>
//               <p className='font-inter text-black text-[10.7px] sm:text-[10.8px] lg:text-[10px] opacity-80 tracking-normal leading-5 capitalize lg:border-b-[0.1px] border-gray-300 mt-1 lg:mt-0 pb-1'>
//                 {product.productLine}
//               </p>
//             </div>

//             <div className='small-screen-part2 flex-1'>
//               <div className='colors mt-2'>
//                 <div className='flex justify-between'>
//                   <p className='hidden sm:block text-[12px] sm:text-[10.5px] lg:text-[10px] text-black font-inter font-bold tracking-normal leading-5'><span>{product.colors?.length} Colors</span></p>
//                   <p className='hidden sm:block text-[13px] sm:text-[10.5px] lg:text-[10px] text-black font-bold font-inter tracking-normal leading-5 opacity-80 capitalize'><span>{selectedColor}</span></p>
//                 </div>

//                 <div className='hidden colorSecletion sm:flex justify-items-start mt-4 mb-4 gap-2 '>
//                   {product?.colors?.map((color) => (
//                     <button
//                       key={color}
//                       onClick={() => setSelectedColor(color)}
//                       className={`cursor-pointer w-6 h-6 rounded-full border-2 ${selectedColor === color ? `ring-0.2 ring-${selectedColor}` : `border-${color}-300`} bg-${color}-500`}
//                     ></button>
//                   ))}
//                 </div>
//               </div>
//               <div className='sizeSelection'>
//                 <div ref={setRef} className='mb-3.5 lg:mb-2'>
//                   <button
//                     className='sm:text-[10px] text-[11.5px] lg:text-[10px] font-inter font-bold tracking-wide text-black cursor-pointer'
//                   >
//                     Size Guide
//                   </button>
//                 </div>
//                 {allSizes.map((size) => {
//                   // Ensure product.size is an array before checking includes
//                   const isAvailable = Array.isArray(product.size) && product.size.includes(size);
//                   const isSelected = selectedSize === size;

//                   return (
//                     <button
//                       key={size}
//                       onClick={() => isAvailable && setSelectedSize(size)}
//                       disabled={!isAvailable}
//                       className={`w-12 h-12
//                                 lg:w-9 lg:h-9 sm:w-11 sm:h-11 sm:text-[10.5px] md:text-[11px] text-[12.5px] lg:text-[10px] font-inter font-semibold  uppercase
//                                 ml-0 lg:ml-0 mr-3.5 lg:mr-1 sm:mr-1 sm:mb-1 lg:mb-2 md:mr-1 rounded-[5px] transition-colors duration-100 cursor-pointer
//                                 ${isAvailable
//                           ? isSelected
//                             ? 'bg-black text-white'
//                             : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] text-opacity-80'
//                           : 'text-gray-400 hover:bg-[rgba(13,13,13,0.1)] line-through '}
//                             `}
//                     >
//                       {size}
//                     </button>
//                   );
//                 })}
//               </div>

//               <div className='hidden customButton lg:block z-100'>
//                 <CustomButton
//                   text={`${selectedSize ? `Add  ${selectedSize}  To Bag` : 'Select Size'}`}
//                   bgColor='bg-black'
//                   textColor='text-white'
//                   padding='px-6'
//                   textSize='text-[13px]'
//                   minWidth='min-w-[280px]'
//                   paddingY='py-[11.5px]'
//                   onClick={() => {
//                     if (!selectedSize) return;

//                     showProductAddedToast({
//                       image: product.images[0],
//                       name: product.name,
//                       size: selectedSize,
//                       color: selectedColor
//                     });
//                   }}
//                 />
//               </div>

//               {!isLargeScreen && (isMobile ? visible : true) && (
//                 <div
//                   className={`
//                                 fixed bottom-7 left-1/2 transform -translate-x-1/2 w-full px-4 z-200
//                                 lg:hidden flex justify-center
//                                 transition-all duration-500 ease-in-out
//                                 ${isMobiles && visible ? 'translate-y-0 opacity-100' : isMobiles ? 'translate-y-20 opacity-0 pointer-events-none' : ''}
//                             `}
//                 >
//                   <CustomButton
//                     text={`${selectedSize ? `Add  ${selectedSize}  To Bag` : 'Select Size'}`}
//                     bgColor='bg-black'
//                     textColor='text-white'
//                     padding='py-3'
//                     textSize='text-[15px]'
//                     minWidth='min-w-[360px] md:min-w-[400px]'
//                     paddingY='py-4 md:py-4.5'
//                     border='border-1'
//                     onClick={() => {
//                       if (!selectedSize) return;

//                       showProductAddedToast({
//                         image: product.images[0],
//                         name: product.name,
//                         size: selectedSize,
//                         color: selectedColor
//                       });
//                     }}
//                   />
//                 </div>
//               )}

//             </div>
//           </div>
            
//           {/* Description small screen  */}
//           <div className='materialWashingDirect sm:mt-0.5 lg:mt-3 border-t-[0.1px] border-gray-300 pt-2'>
//             <p className='text-[12px] sm:text-[10.5px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold mt-1 lg:mt-0 lg:mb-1 mb-3'><span>Materials And Washing $$$$ Directions</span></p>
//             {product.material?.map((material, index) => (
//               <ul key={index} className='list-disc pl-4'>
//                 <li className='font-inter font-black text-[12px] sm:text-[10.5px] lg:text-[10px] opacity-70 tracking-normal leading-4.5 lg:leading-3.5'>{material}</li>
//               </ul>
//             ))}
//           </div>
//           <div className='description mt-3 border-t-[0.1px] border-gray-300 pt-2'>
//             <p className='text-[12px] mt-1 lg:mt-0 sm:text-[10.5px] lg:text-[11px] font-inter text-black leading-5 tracking-normal font-extrabold'><span>Description</span></p>
//             <p className='font-inter font-black text-[12px] sm:text-[10.5px] lg:text-[10px] opacity-70 tracking-normal leading-4.5 lg:leading-3.5 lg:mt-0 mt-3'>
//               {product?.description}
//             </p>
//           </div>

//         </div>

//         <div className='mt-1'>
//           <RecommendedButton
//             text={'You might also like'}
//             button1='Recommended'
//             button2='Recently Viewed'
//             active={activeTab}
//             setActive={setActiveTab}
//           />

//           <div>
//             <RecommendedProducts
//               products={activeTab === 'recommended' ? recommended : recentlyViewed}
//               onOpen={(product) => {
//                 console.log('ProductDetail: Opening sheet for recommended product:', product.id, product.name);
//                 openSheet(product);
//               }}
//             />
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ProductDetail;




