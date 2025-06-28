// import React, { useState } from 'react'
// import { useNavigate } from 'react-router-dom';
// import { Skeleton } from "@mui/material"

// import { FaPlus } from 'react-icons/fa6';
// import { FaAngleLeft } from "react-icons/fa";
// import { FaAngleRight } from "react-icons/fa";

// import ImageBox from './designLayouts/ImageBox';
// import { Link } from 'react-router-dom';
// import { useModal } from '../context/ModalContext';


// const NewProductCardOldxxx = ({ 
//   product, 
//   index,
//   wrapperClass = '', 
//   onOpen,  // This is for the + button, to open a new modal overlay
//   isLoading=false, 
//   grid = false, 
// }) => {
//     const navigate = useNavigate();
//     const [isHovering, setIsHovering] = useState(false);
//     const [hoverDressSizes, setHoverDressSizes] = useState(false);
//     const [currentImageIndex, setCurrentImageIndex] = useState(0);
//     const { closeSheet } = useModal();


//     // const {
//     //   name = '',
//     //   price = '',
//     //   color = '',
//     //   colors = [],
//     //   images = [],
//     //   id = '',
//     //   slug = ''
//     // } = product || {};

//     const { name = '', price = '', color = '', colors = [], images = [], id = '', slug = '' } = product || {};


//     // Function to prevent default drag behavior
//     const handleDragStart = (e) => {
//       e.preventDefault();  
//     };

//     // Determine which image to show:
//     // const getImageToShow = () => {
//     //   // if (isLoading || !product?.images?.length) return null; //skelton inclusion
//     //   if (isLoading || !images.length) return null;

//     //   if (isHovering && product.images.length > 1) {
//     //     const nextIndex = (currentImageIndex + 1) % product.images.length;
//     //     return product.images[nextIndex];
//     //   }
//     //   return product.images[currentImageIndex];
//     // };

//       // Determine which image to show:
//       const getImageToShow = () => {
//         if (!images.length) return null;
//         if (isHovering && images.length > 1) {
//           return images[(currentImageIndex + 1) % images.length];
//         }
//         return images[currentImageIndex];
//       };

//     //Determine next and previous image using righ/left arrows
//     const showNextImage = () => {
//       setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
//     }

//     const showPreviousImage = () => {
//       setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length)
//     }

//     const handleNavigateToProductPage = (e) => {
//       // e.preventDefault();
//       // e.stopPropagation();
     
//       console.log("Navigating to product detail:")
//       // onCardClick?.();  // close modal if open
//       // navigate(`/products/${product.id}/${product.slug}`);
//     }

//   return (
//     <div 
//       key={index} 
//       className={`${grid ? '' : 'mb-5'} !bg-white`}
//     >
//       <div className={`group mb-1 relative overflow-hidden w-full aspect-[3/4] touch-pan-x ${wrapperClass}`}
//         onMouseEnter={() => setIsHovering(true)} 
//         onMouseLeave={() => setIsHovering(false)}>

//           {isLoading ? (
//              <div className="relative w-full h-full">
//              <Skeleton
//                variant="rectangular"
//                width="100%"
//                height="100%"
//                animation="wave"
//                sx={{
//                  bgcolor: 'grey.400',
//                  zIndex: 100,
//                  position: 'relative',
//                  borderRadius: '10px',
//                }}
//              />
//              <div className="absolute inset-0 flex text-[14px] items-center justify-center text-black font-bebas tracking-wider leading-0.5 text-lg z-120">
//                YINOLOW
//              </div>
//            </div>
//           ) : (
//             // <Link to={`/products/${product.id}/${product.slug}`}>
//             <Link 
//               to={`/products/${id}/${slug}`}
//               onClick={(e) => {
//                   console.log('Navigating to product page:', id, name);
//                   closeSheet();
//               }}
//             >
//               <ImageBox
//                 imgSrc={getImageToShow()}
//                 className='image-box h-full relative object-cover w-full border-1 border-gray-300 rounded-[10px] cursor-pointer no-drag '
//                 // draggable="true"  // Makes the image draggable
//                 onDragStart={handleDragStart} 
//                 onMouseEnter={() => setIsHovering(true)}
//                 onMouseLeave={() => setIsHovering(false)}
//                 // onClick={onClick}
               
//                 onClick={handleNavigateToProductPage}
                
//               />
//             </Link>
//           )}
            
//             {!grid && (
//               <p className='absolute top-3 left-3 text-[10px] text-black font-inter font-semibold bg-gray-50 border-1 border-gray-300 py-0.4 px-1.5 rounded-sm opacity-60 z-10'>NEW</p>
//             )}
            

//             <button
//               onClick={(e) => {
//                   e.stopPropagation();
//                   e.preventDefault();
//                   console.log('Plus icon clicked for:', { id, name });
//                   if (!id) {
//                     console.error('NewProductCard: Product missing id:', product);
//                     return;
//                   }
//                   if (!product || !product.id) {
//                     console.error('Invalid product in NewProductCard:', product);
//                     return;
//                   }
//                   if (!onOpen) {
//                     console.error('NewProductCard: onOpen is undefined');
//                     return;
//                   }
//                   console.log('NewProductCard: Calling onOpen for:', id, name); // Debug
//                   onOpen(product); // Pass product to onOpen
//               }}
//               className='
//               lg:hidden
//               absolute 
//               bottom-5 right-5 
//               m:bottom-[0.5px] m:right-[0.5px] 
//               sm:bottom-[4px] sm:right-[4px]
//               md:bottom-2 md:right-2 
//               p-3 
//               text-[13px] 
//               opacity-60 cursor-pointer
//               hover:bg-gray-100 
//               rounded-full 
//               transition'
//               aria-label="Open product details"
//             >
//               <FaPlus />
//             </button>

//             <div className='next-picture absolute bottom-11.5 flex justify-between w-full h-6'>
//               <p 
//               onClick={(e) => {
//                 e.stopPropagation(); // prevent bubbling to parent
//                 e.preventDefault()
//                 showPreviousImage();
//               }}
//               className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex ml-4 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'}`}>
//                 <FaAngleLeft /></p>                  
//               <p 
//               onClick={(e) => {
//                 e.stopPropagation(); // prevent bubbling to parent
//                 e.preventDefault()
//                 showNextImage();
//               }}
              
//               className={`hidden w-7.5 h-7.5 text-black text-center items-center justify-center border-1 border-gray-300 rounded-full bg-white lg:flex mr-4 transition-all duration-500 cursor-pointer ${isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}><FaAngleRight /></p> 
//             </div>
      
//             <div className={`
//                 absolute bottom-[0px] 
//                 w-[calc(100%-30px)] mx-[15px]
//                 transition-transform duration-300 ease-in-out
//                 ${hoverDressSizes
//                     ? 'translate-y-[-13px]' // fully shown, with 3px gap
//                     : isHovering
//                     ? 'translate-y-[calc(100%-34px)]' // show 8px slice of the top of the child div
//                     : 'translate-y-full' // fully hidden
//                   }
//               `}
//               >
//                 <div className={`hidden w-full z-1 lg:inline-block items-center text-center space-x-1 bg-white rounded-[10px] transform transition-all duration-500 ease-in-out border-1 border-gray-300 px-2 cursor-pointer`}
//                   onMouseEnter={() => setHoverDressSizes(true)} 
//                   onMouseLeave={() => setHoverDressSizes(false)}
//               >

//                   <div className='border-b-1 border-gray-300 pt-2 flex justify-between items-center text-center leading-5'>
//                     <span className='capitalize text-[9px] text-black font-sync font-semibold mb-1'>QUICK ADD</span>
//                     <p className='mb-1 text-[10px] text-black font-bold p-1 rounded-[0px] hover:bg-[rgba(13,13,13,0.5)]'><FaPlus /></p>
//                   </div>

//                     {['SM', 'M', 'L', 'XL','XS','XXS','XXL'].map((size) => (
//                       <button
//                         key={size}
//                         className={`w-9 h-9 text-black font-inter font-semibold text-[9px] hover:bg-[rgba(13,13,13,0.2)] text-opacity-[80] m-1 rounded-sm focus:outline-none cursor-pointer ${hoverDressSizes ? 'inline-block opacity-100' : ''}`}
//                         // onClick={() => addToCart(size)} // Call a function when clicked
//                       >
//                         {size}
//                       </button>
//                     ))}
//                 </div>

//             </div>
//       </div>
//       {/* use grid boolean to hide product info for ONLY four grid feature  */}
//       {!grid && (
//         <div className=" ">
//           <h3 className={`title text-[11.9px]  md:text-[13.3px] font-proximanova text-black font-bold uppercase`}>
//             {isLoading 
//             ? 
//             (
//               <Skeleton variant='rectangle' width="90%" height={15} className='!m-0 !p-0 leading-none block' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '2px'}}  />
//             ) : (
//               // 'Amplify Contour Legging'
//               product.name
//             )}
//           </h3>

//           <div
//             className={` ${
//               !isLoading ? 'mt-[0px]' : 'mt-[0px] mb-[1px]'
//             }`}
//           >
//             {isLoading 
//             ? 
//             (
//               <Skeleton variant='rectangle' width='40%' height={6} className='mt-1 leading-none' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px'}} />
//             ) : (
//               <div className='flex flex-wrap items-center text-[10px] font-inter font-bold gap-x-1 gap-y-1 opacity-70'>
//                 <span>{product.color}</span>
//                 <span className="text-[18px] font-bold leading-none">·</span>
//                 <p className="p-0">{product?.colors?.length}</p>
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
    
//               <Skeleton variant='rectangle' width="20%" height={6} className='!m-0 !p-0 !mt-1 leading-none block' animation="wave" sx={{ bgcolor: 'grey.400', borderRadius: '1px'}} />
//             ) : (
//               <>
              
//               {product?.price}</>
//             )}
//           </span>
//         </div>
//        )}

//     </div>
//   )
// }

// export default NewProductCardOldxxx;