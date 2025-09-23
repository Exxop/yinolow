
// gemine
import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
import { Skeleton } from "@mui/material";

import { FaPlus } from 'react-icons/fa6';
import { FaAngleLeft } from "react-icons/fa";
import { FaAngleRight } from "react-icons/fa";
import { FaBell } from "react-icons/fa";

import ImageBox from './designLayouts/ImageBox';
import { Link } from 'react-router-dom';
import { useModal } from '../lib/hooks/useModal';
import { showProductAddedToast } from '../lib/helpers/toastHelpers';
import { useRequest } from '../lib/hooks/useRequest';



const NewProductCard = ({
    product,
    index,
    wrapperClass = '',
    onOpen,
    isLoading = false,
    grid = false,
}) => {
    const [isHovering, setIsHovering] = useState(false);
    const [hoverDressSizes, setHoverDressSizes] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [selectedSize, setSelectedSize] = useState(null);
    const [hoveredSize, setHoveredSize] = useState(null);
    const [selectedColorIndex, setSelectedColorIndex] = useState(0); // NEW

    const { closeSheet } = useModal();
    const { openRequest } = useRequest();

    const {
        name = '',
        price = '',
        productLine ='',
        colors = [],
        size = [],
        id = '',
        slug = ''
    } = product || {};

    const selectedColor = colors[selectedColorIndex] || {};
    const selectedImages = selectedColor.images || [];
    const colorName = selectedColor.name || '';
    // const colorCount = colors.length;
    // const productLine = 

    const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

    const handleDragStart = (e) => {
        e.preventDefault();
    };

    const getImageToShow = () => {
        if (!selectedImages.length) return null;
        if (isHovering && selectedImages.length > 1) {
            return selectedImages[(currentImageIndex + 1) % selectedImages.length];
        }
        return selectedImages[currentImageIndex];
    };

    const showNextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % selectedImages.length);
    };

    const showPreviousImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + selectedImages.length) % selectedImages.length);
    };

    const handleNavigateToProductPage = (e) => {
        console.log("Navigating to product detail:");
    };

    const handleSizeSelect = (size) => {
        setSelectedSize(size);

        showProductAddedToast({
            image: selectedImages[0],
            name,
            size,
            color: selectedColor.name,
        });
    };


    return (
        <div
            key={index}
            className={`${grid ? '' : 'mb-5'} !bg-white`}
        >
            <div className={`group mb-1 relative overflow-hidden w-full aspect-[3/4] touch-pan-x hover:border-b border-gray-100 ${wrapperClass}`}
                onMouseEnter={() => setIsHovering(true)}
               
                onMouseLeave={() => {
                    setIsHovering(false);
                    setHoverDressSizes(false); 
                    setHoveredSize(null);
                }}
            >

                {isLoading ? (
                    <div className="relative w-full h-full">
                        <Skeleton
                            variant="rectangular"
                            width="100%"
                            height="100%"
                            animation="wave"
                            sx={{
                                bgcolor: 'grey.400',
                                zIndex: 100,
                                position: 'relative',
                                borderRadius: '10px',
                            }}
                        />
                        <div className="absolute inset-0 flex text-[14px] items-center justify-center text-black font-bebas tracking-wider leading-0.5 text-lg z-120">
                            YINOLOW
                        </div>
                    </div>
                ) : (
                    <Link
                        to={`/products/${id}/${slug}`}
                        onClick={() => {
                            console.log('Navigating to product page:', id, name);
                            closeSheet();
                        }}
                    >
                        <ImageBox
                            imgSrc={getImageToShow()}
                            className='image-box h-full relative object-cover w-full cursor-pointer no-drag border border-gray-50'
                            onDragStart={handleDragStart}
                            // onMouseEnter={() => setIsHovering(true)}
                            // onMouseLeave={() => setIsHovering(false)}
                            onClick={handleNavigateToProductPage}
                        />
                    </Link>
                )}

                {!grid && (
                    <span className='absolute top-3 left-3 font-proximanova text-[9px] text-black/60 font-bold  border border-black/10 py-[2.5px] px-[4px] bg-white z-10'>NEW</span>
                )}


                  {/* plus button  */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                        console.log('Plus icon clicked for:', { id, name });
                        if (!id) {
                            console.error('NewProductCard: Product missing id:', product);
                            return;
                        }
                        if (!product || !product.id) {
                            console.error('Invalid product in NewProductCard:', product);
                            return;
                        }
                        if (!onOpen) {
                            console.error('NewProductCard: onOpen is undefined');
                            return;
                        }
                        console.log('NewProductCard: Calling onOpen for:', id, name); // Debug
                        onOpen(product); // Pass product to onOpen
                    }}
                    className='
                     lg:hidden
                     absolute
                     bottom-5 right-5
                     m:bottom-[0.5px] m:right-[0.5px]
                     sm:bottom-[4px] sm:right-[4px]
                     md:bottom-2 md:right-2
                     p-3
                     text-[13px]
                     opacity-60 cursor-pointer
                     hover:bg-gray-100
                     rounded-full
                     transition'
                    aria-label="Open product details"
                >
                    <FaPlus />
                </button>

                {/* Left and Right click picture button  */}
                <div className='next-picture absolute bottom-11.5 flex justify-between w-full h-6'
                onMouseEnter={() => {
                    setHoverDressSizes(false); 
                    setHoveredSize(null);
                }}
                
                >
                    <p
                        onClick={(e) => {
                            e.stopPropagation(); // prevent bubbling to parent
                            e.preventDefault();
                            showPreviousImage();

                        }}
                        className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex ml-3 transition-all duration-300 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
                        <FaAngleLeft /></p>
                    <p
                        onClick={(e) => {
                            e.stopPropagation(); // prevent bubbling to parent
                            e.preventDefault()
                            showNextImage();
                        }}

                        className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex mr-3 transition-all duration-300 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}><FaAngleRight /></p>
                </div>

                {/* Size selection pop container  */}
                {/* w-[calc(100%-30px)] mx-[15px] */}
                <div className={`popUpContainer bg-white
                          absolute bottom-[0px]
                          transition-transform duration-200 ease-in-out
                          ${hoverDressSizes
                            ? 'translate-y-[0px]' // fully shown, with 3px gap
                            : isHovering
                                ? 'translate-y-[calc(100%-26px)]' // show 8px slice of the top of the child div
                                : 'translate-y-full' // fully hidden
                        }
                      `}

                    // This onMouseEnter activates the full size pop-up
                    onMouseEnter={() => {
                        console.log('Size popup entered');
                        setHoverDressSizes(true);
                    }}
                    // This onMouseLeave specifically handles leaving the size pop-up itself
                    // and ensures it collapses back to the "small div" state if the overall card is still hovered,
                    // or fully hides if the card is no longer hovered.
                    onMouseLeave={() => {
                        console.log('Size popup left');
                        setHoverDressSizes(false);
                        // No need to setIsHovering(false) here, as the parent onMouseLeave will handle total exit
                    }}
                >
                    {/* Pop up item size selection  */}
                    <div className={`hidden space-x-1 w-full z-1 lg:inline-block items-center text-center  transform transition-all duration-500 ease-in-out border border-t-0 border-gray-100 px-2 cursor-pointer`}

                         onMouseEnter={() => {
                          console.log('Size popup entered');
                          setHoverDressSizes(true);
                        }}
                        onMouseLeave={() => {
                          console.log('Size popup left');
                          setHoverDressSizes(false);
                          setHoveredSize(null);
                          setIsHovering(false);
                        }}
                    >

                        <div className={`pt-1 pb-1 flex justify-between items-center text-center leading-5 ${hoverDressSizes ? 'border-b-1 border-gray-100' : ''} `}>
                            <span className='capitalize text-[8px] text-black font-proximanova font-semibold tracking-wider'>QUICK ADD</span>
                            <p 
                                className='text-[10px] text-black font-bold p-1 rounded-[0px] hover:bg-[rgba(13,13,13,0.5)]'
                                onClick={(e) => {
                                    e.stopPropagation();
                                    e.preventDefault();
                                    console.log('Plus icon clicked for:', { id, name });
                                    if (!id) {
                                        console.error('NewProductCard: Product missing id:', product);
                                        return;
                                    }
                                    if (!product || !product.id) {
                                        console.error('Invalid product in NewProductCard:', product);
                                        return;
                                    }
                                    if (!onOpen) {
                                        console.error('NewProductCard: onOpen is undefined');
                                        return;
                                    }
                                    console.log('NewProductCard: Calling onOpen for:', id, name);
                                    onOpen(product);
                                }}
                            >
                                <FaPlus />
                            </p>
                        </div>

                        {/* Button size listed */}
                        {allSizes.map((sizeOption) => {
                            const isAvailable = Array.isArray(size) && size.includes(sizeOption);

                            const isSelected = selectedSize === sizeOption;
                            const isHovered = hoveredSize === sizeOption;
                    
                          
                          return (
                              <button
                                key={sizeOption}
                                onClick={() => {
                                    // setTimeout(() => {
                                    //     setHoverDressSizes(false);
                                    //     setIsHovering(false); 
                                    // }, 1000)

                                    // Hide all hover-related states when a size is clicked
                                    setHoverDressSizes(false);
                                    setIsHovering(false); 
                                    setHoveredSize(null); // Clear individual size hover too
                                    
                                    // This check prevents any action on unavailable sizes
                                    if (!isAvailable) {
                                    setHoverDressSizes(false);
                                    setIsHovering(false);
        
                                    console.log(`Requesting notification for size ${size} of product ${name}`);
                                        openRequest({ ...product, requestedSize: size });
                                        return;
                                    }

                                    handleSizeSelect(size);
                                    setTimeout(() => setSelectedSize(null), 1000);
                                }}
                                    
                                onMouseEnter={(e) => {
                                    e.stopPropagation();
                                    console.log('Size button hovered:', size);
                                    setHoveredSize(size);
                                }}
                                onMouseLeave={(e) => {
                                    e.stopPropagation();
                                    console.log('Size button hover left:', size);
                                    setHoveredSize(null);
                                }}
                                // The 'disabled' attribute has been removed from this line
                                className={`ButtonSize w-8 h-8
                                    
                                    text-black font-inter font-extrabold text-opacity-[80] mt-1.5 mb-1.5 focus:outline-none transition-all ${hoverDressSizes ? 'inline-block opacity-100' : ''}
                                ${isAvailable 
                                    ? isSelected 
                                        ? 'bg-black text-white cursor-pointer' 
                                        : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] cursor-pointer' 
                                    : `text-gray-400 hover:bg-[rgba(13,13,13,0.1)] cursor-pointer ${hoveredSize !== size ? 'line-through' : ''}`
                                }
                                `}
                                aria-label={isAvailable ? `Select size ${size}` : `Notify me when size ${size} is available`}
                              >
                                  <span className="text-[10px] block leading-none w-full h-full flex items-center justify-center relative">
                                    <span
                                      className={`absolute transition-opacity duration-150 ${
                                        !isAvailable && isHovered ? 'opacity-0' : 'opacity-100'
                                      } ${!isAvailable && !isHovered ? 'line-through' : ''}`}
                                    >
                                      {size}
                                    </span>
                    
                                    <span
                                      className={`absolute transition-opacity duration-150 ${
                                        !isAvailable && isHovered ? 'opacity-100' : 'opacity-0'
                                      }`}
                                    >
                                      <FaBell className="text-[11px] text-gray-600" />
                                    </span>
                                  </span>
                              </button>
                          )
                        })}
                    </div>
                </div>


            </div>

            {!grid && (
                <div className=" ">

                    {/* ✅ Color selection UI */}
                    <div className="productColorSelection flex space-x-0.5 mt-1">
                        {colors.map((clr, idx) => (
                            <button
                                key={clr.name}
                                onClick={() => {
                                    setSelectedColorIndex(idx);
                                    setCurrentImageIndex(0); // Reset to first image when switching color
                                }}
                                 className={`w-3 h-3 border transition  ${
                                    idx === selectedColorIndex ? 'p-1 border-1 border-gray-300' : 'border-gray-100'
                                }`}
                                style={{ backgroundColor: clr.hex || '#ccc' }}
                                aria-label={`Select color ${clr.name}`}
                            ></button>
                        ))}
                    </div>

                    {/* Product Name Section  */}
                    <h3 className={`title mt-1.5 mb-0 text-[11px] md:text-[12px] font-proximanova text-black font-bold leading-none uppercase`}>
                        {isLoading
                            ?
                            (
                                <Skeleton variant='rectangle' width="90%" height={15} className='!m-0 !p-0 leading-none block' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '2px' }} />
                            ) : (
                                name
                            )}
                    </h3>

                    {/* Product Line section  */}
                    <div className={` ${!isLoading ? 'mt-1 leading-none' : 'mb-[0]'}`}>
                        {isLoading
                            ? (
                                <Skeleton variant='rectangle' width='40%' height={6} className='mt-1 leading-none' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px' }} />
                            ) : (
                                <div className='flex flex-wrap items-center text-[8px] md:text-[9px] font-roboto truncate gap-x-1 opacity-60 capitalize'>
                                <span className='leading-none'>{productLine}</span>
                                </div>
                            )}
                    </div>
                    
                    {/* Product Color section  */}
                    <div className={` ${!isLoading ? 'mt-1 leading-none' : 'mb-[0]'}`}>
                        {isLoading
                            ? (
                                <Skeleton variant='rectangle' width='40%' height={6} className='mt-1 leading-none' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px' }} />
                            ) : (
                                <div className='flex flex-wrap items-center text-[9px] font-roboto truncate gap-x-1  opacity-60'>
                                <span>{colorName}</span>
                                </div>
                            )}
                    </div>
                        
                    {/* Product Price Section  */}
                    <span
                        className={`price block text-[9px] sm:text-[9.5px] opacity-100 tracking-wide font-proximanova font-semibold ${!isLoading ? 'mt-1.5 leading-none' : ''}`}
                    >
                        {isLoading ? (
                            <Skeleton variant='rectangle' width="20%" height={6} className='!m-0 !p-0 !mt-1 leading-none block' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px' }} />
                        ) : (
                            <>
                                <span style={{ fontFamily: `'Inter', sans-serif`, fontWeight: 1000, textShadow: '0 0 2px rgba(0, 0, 0, 0.3)' }} className="mr-[1px] font-extrabold ">&#8373;</span>
                                <span className='font-proximanova'>{price}</span>
                                
                            </>
                        )}
                    </span>
                </div>
            )}
        </div>
    );
};

export default NewProductCard;





//----------------------------+++++--------------------------

// const NewProductCard = ({
//     product,
//     index,
//     wrapperClass = '',
//     onOpen,  // This is for the + button, to open a new modal overlay
//     isLoading = false,
//     grid = false,
// }) => {
//     // const navigate = useNavigate();
//     const [isHovering, setIsHovering] = useState(false);
//     const [hoverDressSizes, setHoverDressSizes] = useState(false);
//     const [currentImageIndex, setCurrentImageIndex] = useState(0);
//     const [selectedSize, setSelectedSize] = useState(null);
//     const [hoveredSize, setHoveredSize] = useState(null); // Changed initial state to null
//     const { closeSheet } = useModal();
//     const { openRequest } = useRequest();


//     const { name = '', price = '', color = '', colors = [], images = [], id = '', slug = '' } = product || {};

//     const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];


//     // Function to prevent default drag behavior
//     const handleDragStart = (e) => {
//         e.preventDefault();
//     };

//     // Determine which image to show:
//     const getImageToShow = () => {
//         if (!images.length) return null;
//         if (isHovering && images.length > 1) {
//             return images[(currentImageIndex + 1) % images.length];
//         }
//         return images[currentImageIndex];
//     };

//     //Determine next and previous image using righ/left arrows
//     const showNextImage = () => {
//         setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
//     }

//     const showPreviousImage = () => {
//         setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
//     }

//     const handleNavigateToProductPage = (e) => {
//         // e.preventDefault();
//         // e.stopPropagation();

//         console.log("Navigating to product detail:")
//         // onCardClick?.();  // close modal if open
//         // navigate(`/products/${product.id}/${product.slug}`);
//     }

//     return (
//         <div
//             key={index}
//             className={`${grid ? '' : 'mb-5'} !bg-white`}
//         >
//             <div className={`group mb-1 relative overflow-hidden w-full aspect-[3/4] touch-pan-x hover:border-b border-gray-100 ${wrapperClass}`}
//                 onMouseEnter={() => setIsHovering(true)}
//                 onMouseLeave={() => setIsHovering(false)}>

//                 {isLoading ? (
//                     <div className="relative w-full h-full">
//                         <Skeleton
//                             variant="rectangular"
//                             width="100%"
//                             height="100%"
//                             animation="wave"
//                             sx={{
//                                 bgcolor: 'grey.400',
//                                 zIndex: 100,
//                                 position: 'relative',
//                                 borderRadius: '10px',
//                             }}
//                         />
//                         <div className="absolute inset-0 flex text-[14px] items-center justify-center text-black font-bebas tracking-wider leading-0.5 text-lg z-120">
//                             YINOLOW
//                         </div>
//                     </div>
//                 ) : (
//                     // <Link to={`/products/${product.id}/${product.slug}`}>
//                     <Link
//                         to={`/products/${id}/${slug}`}
//                         onClick={() => {
//                             console.log('Navigating to product page:', id, name);
//                             closeSheet();
//                         }}
//                     >
//                         <ImageBox
//                             imgSrc={getImageToShow()}
//                             className='image-box h-full relative object-cover w-full  cursor-pointer no-drag '
//                             // draggable="true"  // Makes the image draggable
//                             onDragStart={handleDragStart}
//                             onMouseEnter={() => setIsHovering(true)}
//                             onMouseLeave={() => setIsHovering(false)}
//                             // onClick={onClick}

//                             onClick={handleNavigateToProductPage}

//                         />
//                     </Link>
//                 )}

//                 {!grid && (
//                     <span className='absolute top-3 left-3 font-proximanova text-[9px] text-black/60 font-bold  border border-black/10 py-[2.5px] px-[4px] bg-white z-10'>NEW</span>
//                 )}

//                 {/* plus button  */}
//                 <button
//                     onClick={(e) => {
//                         e.stopPropagation();
//                         e.preventDefault();
//                         console.log('Plus icon clicked for:', { id, name });
//                         if (!id) {
//                             console.error('NewProductCard: Product missing id:', product);
//                             return;
//                         }
//                         if (!product || !product.id) {
//                             console.error('Invalid product in NewProductCard:', product);
//                             return;
//                         }
//                         if (!onOpen) {
//                             console.error('NewProductCard: onOpen is undefined');
//                             return;
//                         }
//                         console.log('NewProductCard: Calling onOpen for:', id, name); // Debug
//                         onOpen(product); // Pass product to onOpen
//                     }}
//                     className='
//                      lg:hidden
//                      absolute
//                      bottom-5 right-5
//                      m:bottom-[0.5px] m:right-[0.5px]
//                      sm:bottom-[4px] sm:right-[4px]
//                      md:bottom-2 md:right-2
//                      p-3
//                      text-[13px]
//                      opacity-60 cursor-pointer
//                      hover:bg-gray-100
//                      rounded-full
//                      transition'
//                     aria-label="Open product details"
//                 >
//                     <FaPlus />
//                 </button>

//                 {/* Left and Right click picture button  */}
//                 <div className='next-picture absolute bottom-11.5 flex justify-between w-full h-6'>
//                     <p
//                         onClick={(e) => {
//                             e.stopPropagation(); // prevent bubbling to parent
//                             e.preventDefault()
//                             showPreviousImage();
//                         }}
//                         className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex ml-3 transition-all duration-300 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
//                         <FaAngleLeft /></p>
//                     <p
//                         onClick={(e) => {
//                             e.stopPropagation(); // prevent bubbling to parent
//                             e.preventDefault()
//                             showNextImage();
//                         }}

//                         className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex mr-3 transition-all duration-300 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}><FaAngleRight /></p>
//                 </div>

//                 {/* Size selection pop container  */}
//                 {/* w-[calc(100%-30px)] mx-[15px] */}
//                 <div className={`bg-white
//                           absolute bottom-[0px]
//                           transition-transform duration-200 ease-in-out
//                           ${hoverDressSizes
//                             ? 'translate-y-[0px]' // fully shown, with 3px gap
//                             : isHovering
//                                 ? 'translate-y-[calc(100%-26px)]' // show 8px slice of the top of the child div
//                                 : 'translate-y-full' // fully hidden
//                         }
//                       `}
//                 >
//                     {/* Pop up item size selection  */}
//                     <div className={`hidden space-x-1 w-full z-1 lg:inline-block items-center text-center  transform transition-all duration-500 ease-in-out border border-t-0 border-gray-100 px-2 cursor-pointer`}
//                         // onMouseEnter={() => setHoverDressSizes(true)}
//                         // onMouseLeave={() => setHoverDressSizes(false)}

//                          onMouseEnter={() => {
//                           console.log('Size popup entered');
//                           setHoverDressSizes(true);
//                         }}
//                         onMouseLeave={() => {
//                           console.log('Size popup left');
//                           setHoverDressSizes(false);
//                           setHoveredSize(null);
//                         }}
//                     >

//                         <div className={`pt-1 pb-1 flex justify-between items-center text-center leading-5 ${hoverDressSizes ? 'border-b-1 border-gray-100' : ''} `}>
//                             <span className='capitalize text-[8px] text-black font-proximanova font-semibold tracking-wider'>QUICK ADD</span>
//                             <p 
//                                 className='text-[10px] text-black font-bold p-1 rounded-[0px] hover:bg-[rgba(13,13,13,0.5)]'
//                                 onClick={(e) => {
//                                     e.stopPropagation();
//                                     e.preventDefault();
//                                     console.log('Plus icon clicked for:', { id, name });
//                                     if (!id) {
//                                         console.error('NewProductCard: Product missing id:', product);
//                                         return;
//                                     }
//                                     if (!product || !product.id) {
//                                         console.error('Invalid product in NewProductCard:', product);
//                                         return;
//                                     }
//                                     if (!onOpen) {
//                                         console.error('NewProductCard: onOpen is undefined');
//                                         return;
//                                     }
//                                     console.log('NewProductCard: Calling onOpen for:', id, name);
//                                     onOpen(product);
//                                 }}
//                             >
//                                 <FaPlus />
//                             </p>
//                         </div>

//                         {/* Button size listed */}
//                         {allSizes.map((size) => {
//                           const isAvailable = Array.isArray(product.size) && product.size.includes(size);
//                           const isSelected = selectedSize === size;
//                           const isHovered = hoveredSize === size;
//                           console.log('Size button rendering:', {
//                             size,
//                             isAvailable,
//                             isHovered,
//                             productSizes: product.size,
//                           });
                          
//                           return (
//                               <button
//                                   key={size}
//                                   onClick={() => {
//                                       // This check prevents any action on unavailable sizes
//                                       if (!isAvailable) {
//                                         setHoverDressSizes(false);
//                                         setIsHovering(false);
            
//                                         console.log(`Requesting notification for size ${size} of product ${name}`);
//                                         openRequest({ ...product, requestedSize: size });
//                                         return;
//                                       }

//                                       setSelectedSize(size);
//                                       showProductAddedToast({
//                                           image: images[0],
//                                           name: name,
//                                           size: size,
//                                           color: color
//                                       });
//                                       setTimeout(() => setSelectedSize(null), 1000);
//                                     }}
//                                     onMouseEnter={(e) => {
//                                       e.stopPropagation();
//                                       console.log('Size button hovered:', size);
//                                       setHoveredSize(size);
//                                     }}
//                                     onMouseLeave={(e) => {
//                                       e.stopPropagation();
//                                       console.log('Size button hover left:', size);
//                                       setHoveredSize(null);
//                                     }}
//                                   // The 'disabled' attribute has been removed from this line
//                                   className={`ButtonSize w-8 h-8
                                      
//                                      text-black font-inter font-extrabold text-opacity-[80] mt-1.5 mb-1.5 focus:outline-none transition-all ${hoverDressSizes ? 'inline-block opacity-100' : ''}
//                                   ${isAvailable 
//                                       ? isSelected 
//                                           ? 'bg-black text-white cursor-pointer' 
//                                           : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] cursor-pointer' 
//                                       : `text-gray-400 hover:bg-[rgba(13,13,13,0.1)] cursor-pointer ${hoveredSize !== size ? 'line-through' : ''}`
//                                   }
//                                   `}
//                                   aria-label={isAvailable ? `Select size ${size}` : `Notify me when size ${size} is available`}
//                               >
//                                   <span className="text-[10px] block leading-none w-full h-full flex items-center justify-center relative">
//                                     <span
//                                       className={`absolute transition-opacity duration-150 ${
//                                         !isAvailable && isHovered ? 'opacity-0' : 'opacity-100'
//                                       } ${!isAvailable && !isHovered ? 'line-through' : ''}`}
//                                     >
//                                       {size}
//                                     </span>
                    
//                                     <span
//                                       className={`absolute transition-opacity duration-150 ${
//                                         !isAvailable && isHovered ? 'opacity-100' : 'opacity-0'
//                                       }`}
//                                     >
//                                       <FaBell className="text-[11px] text-gray-600" />
//                                     </span>
//                                   </span>
//                               </button>
//                           )
//                         })}
//                     </div>
//                 </div>
//             </div>
//             {/* use grid boolean to hide product info for ONLY four grid feature  */}
//             {!grid && (
//                 <div className=" ">

//                     <span className='productColorSelection'></span>

//                     <h3 className={`title text-[11.9px]  md:text-[13.3px] font-proximanova text-black font-bold uppercase`}>
//                         {isLoading
//                             ?
//                             (
//                                 <Skeleton variant='rectangle' width="90%" height={15} className='!m-0 !p-0 leading-none block' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '2px' }} />
//                             ) : (
//                                 name
//                             )}
//                     </h3>

//                     <div
//                         className={` ${!isLoading ? 'mt-[0px]' : 'mt-[0px] mb-[1px]'
//                             }`}
//                     >
//                         {isLoading
//                             ?
//                             (
//                                 <Skeleton variant='rectangle' width='40%' height={6} className='mt-1 leading-none' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px' }} />
//                             ) : (
//                                 <div className='flex flex-wrap items-center text-[10px] font-inter font-bold gap-x-1 gap-y-1 opacity-70'>
//                                     <span>{color}</span>
//                                     <span className="text-[18px] font-bold leading-none">·</span>
//                                     <p className="p-0">{colors.length}</p>
//                                     <span>Colors</span>
//                                 </div>
//                             )}
//                     </div>

//                     <span
//                         className={`price block text-[10px] sm:text-[10px] leading-none opacity-100 tracking-wide font-proximanova font-semibold ${!isLoading ? 'mt-[3px]' : ''
//                             }`}
//                     >
//                         {isLoading ? (

//                             <Skeleton variant='rectangle' width="20%" height={6} className='!m-0 !p-0 !mt-1 leading-none block' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px' }} />
//                         ) : (
//                             <>
//                                 <span style={{ fontFamily: `'Inter', sans-serif`, fontWeight: 1000, textShadow: '0 0 2px rgba(0, 0, 0, 0.3)' }} className="mr-[1px] font-extrabold ">&#8373;</span>
//                                 {price}
//                             </>
//                         )}
//                     </span>
//                 </div>
//             )}

//         </div>
//     )
// }

// export default NewProductCard;



/// color selection
// ... [imports remain unchanged]























//grok
// src/components/NewProductCard.jsx
// import React, { useState } from 'react';
// import { Skeleton } from '@mui/material';
// import { FaPlus, FaAngleLeft, FaAngleRight, FaBell } from 'react-icons/fa6';
// import ImageBox from './designLayouts/ImageBox';
// import { Link } from 'react-router-dom';
// import { useModal } from '../lib/hooks/useModal';
// import { useRequest } from '../lib/hooks/useRequest';
// import { showProductAddedToast } from '../lib/helpers/toastHelpers';

// const NewProductCard = ({
//   product,
//   index,
//   wrapperClass = '',
//   onOpen,
//   isLoading = false,
//   grid = false,
// }) => {
//   const [isHovering, setIsHovering] = useState(false);
//   const [hoverDressSizes, setHoverDressSizes] = useState(false);
//   const [currentImageIndex, setCurrentImageIndex] = useState(0);
//   const [selectedSize, setSelectedSize] = useState(null);
//   const [hoveredSize, setHoveredSize] = useState(null);
//   const { closeSheet } = useModal();
//   const { openRequest } = useRequest();

//   const { name = '', price = '', color = '', colors = [], images = [], id = '', slug = '' } = product || {};

//   const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];

//   const handleDragStart = (e) => {
//     e.preventDefault();
//   };

//   const getImageToShow = () => {
//     if (!images.length) return null;
//     if (isHovering && images.length > 1) {
//       return images[(currentImageIndex + 1) % images.length];
//     }
//     return images[currentImageIndex];
//   };

//   const showNextImage = () => {
//     setCurrentImageIndex((prev) => (prev + 1) % images.length);
//   };

//   const showPreviousImage = () => {
//     setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
//   };

//   const handleNavigateToProductPage = () => {
//     console.log('Navigating to product detail:');
//   };

//   return (
//     <div key={index} className={`${grid ? '' : 'mb-5'} !bg-white`}>
//       <div
//         className={`group mb-1 relative overflow-hidden w-full aspect-[3/4] touch-pan-x hover:border-b border-gray-100 ${wrapperClass}`}
//         onMouseEnter={() => {
//           console.log('Card entered');
//           setIsHovering(true);
//         }}
//         onMouseLeave={() => {
//           console.log('Card left');
//           setIsHovering(false);
//           setHoverDressSizes(false);
//           setHoveredSize(null);
//         }}
//       >
//         {isLoading ? (
//           <div className="relative w-full h-full">
//             <Skeleton
//               variant="rectangular"
//               width="100%"
//               height="100%"
//               animation="wave"
//               sx={{
//                 bgcolor: 'grey.400',
//                 zIndex: 100,
//                 position: 'relative',
//                 borderRadius: '10px',
//               }}
//             />
//             <div className="absolute inset-0 flex text-[14px] items-center justify-center text-black font-bebas tracking-wider leading-0.5 text-lg z-120">
//               YINOLOW
//             </div>
//           </div>
//         ) : (
//           <Link
//             to={`/products/${id}/${slug}`}
//             onClick={() => {
//               console.log('Navigating to product page:', id, name);
//               closeSheet();
//             }}
//           >
//             <ImageBox
//               imgSrc={getImageToShow()}
//               className="image-box h-full relative object-cover w-full cursor-pointer no-drag"
//               onDragStart={handleDragStart}
//               onMouseEnter={() => setIsHovering(true)}
//               onMouseLeave={() => setIsHovering(false)}
//               onClick={handleNavigateToProductPage}
//             />
//           </Link>
//         )}
//         {!grid && (
//           <p className="absolute top-3 left-3 text-[10px] text-black font-inter font-semibold bg-gray-50 border-1 border-gray-300 py-0.4 px-1.5 rounded-sm opacity-60 z-10">
//             NEW
//           </p>
//         )}
//         <button
//           onClick={(e) => {
//             e.stopPropagation();
//             e.preventDefault();
//             console.log('Plus icon clicked for:', { id, name });
//             if (!id) {
//               console.error('NewProductCard: Product missing id:', product);
//               return;
//             }
//             if (!product || !product.id) {
//               console.error('Invalid product in NewProductCard:', product);
//               return;
//             }
//             if (!onOpen) {
//               console.error('NewProductCard: onOpen is undefined');
//               return;
//             }
//             console.log('NewProductCard: Calling onOpen for:', id, name);
//             onOpen(product);
//           }}
//           className="lg:hidden absolute bottom-5 right-5 m:bottom-[0.5px] m:right-[0.5px] sm:bottom-[4px] sm:right-[4px] md:bottom-2 md:right-2 p-3 text-[13px] opacity-60 cursor-pointer hover:bg-gray-100 rounded-full transition"
//           aria-label="Open product details"
//         >
//           <FaPlus />
//         </button>
//         <div className="next-picture absolute bottom-11.5 flex justify-between w-full h-6">
//           <p
//             onClick={(e) => {
//               e.stopPropagation();
//               e.preventDefault();
//               showPreviousImage();
//             }}
//             className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex ml-3 transition-all duration-500 cursor-pointer ${
//               isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
//             }`}
//           >
//             <FaAngleLeft />
//           </p>
//           <p
//             onClick={(e) => {
//               e.stopPropagation();
//               e.preventDefault();
//               showNextImage();
//             }}
//             className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex mr-3 transition-all duration-500 cursor-pointer ${
//               isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
//             }`}
//           >
//             <FaAngleRight />
//           </p>
//         </div>
//         <div
//           className={`bg-white absolute bottom-[0px] transition-transform duration-300 ease-in-out z-20 ${
//             hoverDressSizes
//               ? 'translate-y-[0px]'
//               : isHovering
//               ? 'translate-y-[calc(100%-26px)]'
//               : 'translate-y-full'
//           }`}
//         >
    

//           <div
//             className={`hidden space-x-1 w-full z-30 lg:inline-block items-center text-center transform transition-all duration-500 ease-in-out border border-t-0 border-gray-100 px-2 cursor-pointer pointer-events-auto`}
//             onMouseEnter={() => {
//               console.log('Size popup entered');
//               setHoverDressSizes(true);
//             }}
//             onMouseLeave={() => {
//               console.log('Size popup left');
//               setHoverDressSizes(false);
//               setHoveredSize(null);
//             }}
//           >
//             <div
//               className={`pt-1 pb-1 flex justify-between items-center text-center leading-5 ${
//                 hoverDressSizes ? 'border-b-1 border-gray-100' : ''
//               }`}
//             >
//               <span className="capitalize text-[8px] text-black font-proximanova font-semibold tracking-wider">
//                 QUICK ADD
//               </span>
//               <p className="text-[10px] text-black font-bold p-1 rounded-[0px] hover:bg-[rgba(13,13,13,0.5)]">
//                 <FaPlus />
//               </p>
//             </div>
//             {allSizes.map((size) => {
//               const isAvailable = Array.isArray(product.size) && product.size.includes(size);
//               const isSelected = selectedSize === size;
//               const isHovered = hoveredSize === size;
//               console.log('Size button rendering:', {
//                 size,
//                 isAvailable,
//                 isHovered,
//                 productSizes: product.size,
//               });
//               return (
//                 <button
//                   key={size}
//                   onClick={() => {
//                     if (!isAvailable) {
//                       console.log(`Requesting notification for size ${size} of product ${name}`);
//                       openRequest({ ...product, requestedSize: size });
//                       return;
//                     }
//                     setSelectedSize(size);
//                     showProductAddedToast({
//                       image: images[0],
//                       name,
//                       size,
//                       color,
//                     });
//                     setTimeout(() => setSelectedSize(null), 1000);
//                   }}
//                   onMouseEnter={(e) => {
//                     e.stopPropagation();
//                     console.log('Size button hovered:', size);
//                     setHoveredSize(size);
//                   }}
//                   onMouseLeave={(e) => {
//                     e.stopPropagation();
//                     console.log('Size button hover left:', size);
//                     setHoveredSize(null);
//                   }}
//                   className={`w-8 h-8 text-black font-inter font-extrabold text-[10px] text-opacity-[80] m-0 focus:outline-none transition-all cursor-pointer pointer-events-auto ${
//                     hoverDressSizes ? 'inline-block opacity-100' : 'opacity-0'
//                   } ${
//                     isAvailable
//                       ? isSelected
//                         ? 'bg-black text-white cursor-pointer'
//                         : 'bg-transparent text-black hover:bg-[rgba(13,13,13,0.25)] cursor-pointer'
//                       : 'text-gray-400 hover:bg-[rgba(13,13,13,0.1)] cursor-pointer'
//                   }`}
//                   aria-label={isAvailable ? `Select size ${size}` : `Notify me when size ${size} is available`}
//                 >
//                   <span className="text-[10px] space-x-1 block leading-none w-full h-full flex items-center justify-center relative">
//                     <span
//                       className={`absolute transition-opacity duration-150 ${
//                         !isAvailable && isHovered ? 'opacity-0' : 'opacity-100'
//                       } ${!isAvailable && !isHovered ? 'line-through' : ''}`}
//                     >
//                       {size}
//                     </span>
//                     <span
//                       className={`absolute transition-opacity duration-150 ${
//                         !isAvailable && isHovered ? 'opacity-100' : 'opacity-0'
//                       }`}
//                     >
//                       <FaBell className="text-[11px] text-gray-600" />
//                     </span>
//                   </span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//       {!grid && (
//         <div className="">
//           <h3
//             className={`title text-[11.9px] md:text-[13.3px] font-proximanova text-black font-bold uppercase`}
//           >
//             {isLoading ? (
//               <Skeleton
//                 variant="rectangle"
//                 width="90%"
//                 height={15}
//                 className="!m-0 !p-0 leading-none block"
//                 animation="wave"
//                 sx={{ bgcolor: 'grey.400', borderRadius: '2px' }}
//               />
//             ) : (
//               name
//             )}
//           </h3>
//           <div className={`${!isLoading ? 'mt-[0px]' : 'mt-[0px] mb-[1px]'}`}>
//             {isLoading ? (
//               <Skeleton
//                 variant="rectangle"
//                 width="40%"
//                 height={6}
//                 className="mt-1 leading-none"
//                 animation="wave"
//                 sx={{ bgcolor: 'grey.400', borderRadius: '1px' }}
//               />
//             ) : (
//               <div className="flex flex-wrap items-center text-[10px] font-inter font-bold gap-x-1 gap-y-1 opacity-70">
//                 <span>{color}</span>
//                 <span className="text-[18px] font-bold leading-none">·</span>
//                 <p className="p-0">{colors.length}</p>
//                 <span>Colors</span>
//               </div>
//             )}
//           </div>
//           <span
//             className={`price block text-[10px] sm:text-[10px] leading-none opacity-100 tracking-wide font-proximanova font-semibold ${
//               !isLoading ? 'mt-[3px]' : ''
//             }`}
//           >
//             {isLoading ? (
//               <Skeleton
//                 variant="rectangle"
//                 width="20%"
//                 height={6}
//                 className="!m-0 !p-0 !mt-1 leading-none block"
//                 animation="wave"
//                 sx={{ bgcolor: 'grey.400', borderRadius: '1px' }}
//               />
//             ) : (
//               <>${price}</>
//             )}
//           </span>
//         </div>
//       )}
//     </div>
//   );
// };

// export default NewProductCard;





