import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { products } from '../assets';
import MiniProductsCard from './MiniProductsCard';

// Import Swiper.js models
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/grid';
import { Link } from 'react-router-dom';


const MiniProducts = ({ onProductClick }) => {
    const [spaceBetweenValue, setSpaceBetweenValue] = useState(0); 
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // console.log('useEffect ran');
        const handleResize = () => {
            const width = window.innerWidth;

            // console.log('Window width:', width);
            if (width <= 440){
              setSpaceBetweenValue(9);
            } else if (width >= 441 && width <= 600) {
                setSpaceBetweenValue(9);
                // console.log('MObile');
            } else if (width >= 601 && width < 727) {
                setSpaceBetweenValue(10);
                // console.log('small screen');
            } else if (width >= 728 && width < 983) {
                setSpaceBetweenValue(12);
                // console.log('Medium screen');
            } else if (width >= 984 && width < 1239) {
                setSpaceBetweenValue(10.5);
                // console.log('Large screen');
            }else if (width >= 1240 && width < 1495) {
                setSpaceBetweenValue(12);
                // console.log('X Large screen');
            }else {
                setSpaceBetweenValue(20);
                // console.log('2 Extra Large');
            }

            // setResizeKey(prev => prev + 1); // Force Swiper to re-render
        };
    
        handleResize();
        window.addEventListener('resize', handleResize);
    
        return () => {
            window.removeEventListener('resize', handleResize);
            // console.log('resize listener removed');
        };
    }, []);

    useEffect(() => {
            const timer = setTimeout(() => {
              setLoading(false);
            }, 3000); // simulate loading for 1.5 seconds
            return () => clearTimeout(timer);
    }, []);
 
  return ( 
     // testing old self
    <div className={`px-5 overflow-hidden scrollbar-hide z-10`}>
      <Swiper
          key={spaceBetweenValue}
          spaceBetween={spaceBetweenValue}
          draggable={true}
          freeMode={true}
          modules={[FreeMode]}
          // className="!overflow-visible"
          className="mySwiper" // testing old self
          slidesPerView="auto"
          // autoWidth={true}
        >
           {Array.from({ length: Math.ceil(products.length / 2) }).map((_, i) => (
          <SwiperSlide key={i}  className="!w-auto bg-white z-10">
            <div className="grid grid-rows-2 m:gap-y-2 md:gap-y-3.5 sm:gap-y-4 lg:gap-y-2.5 z-3 cursor-pointer">
            
              <MiniProductsCard 
                product={products[i * 2]} 
                index={i * 2} 
                isLoading={loading} 
                onOpen={() => onProductClick(products[i * 2])}
                />
              {products[i * 2 + 1] && (
                <MiniProductsCard 
                  product={products[i * 2 + 1]} 
                  index={i * 2 + 1} 
                  isLoading={loading} 
                  onOpen={() => onProductClick(products[i * 2 + 1])}
                />
              )}
            </div>
          </SwiperSlide>
          ))}
      </Swiper>
    </div>
    
  );
};

export default MiniProducts;







// import React, { useEffect, useState, useRef } from 'react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { products } from '../assets';
// import MiniProductsCard from './MiniProductsCard';
// import { FreeMode } from 'swiper/modules';
// import 'swiper/css';

// const MiniProducts = ({ onProductClick }) => {
//   const [spaceBetweenValue, setSpaceBetweenValue] = useState(0); 
// //     const [loading, setLoading] = useState(true);
//   // const [swiperConfig, setSwiperConfig] = useState({
//   //   spaceBetween: 10,
    
//   // });
//   const [loading, setLoading] = useState(true);
//   const swiperRef = useRef(null);

//       useEffect(() => {
//         console.log('useEffect ran');
//         const handleResize = () => {
//             const width = window.innerWidth;

//             console.log('Window width:', width);
//             if (width <= 440){
//               setSpaceBetweenValue(9);
//             } else if (width >= 441 && width <= 600) {
//                 setSpaceBetweenValue(9);
//                 console.log('MObile');
//             } else if (width >= 601 && width < 727) {
//                 setSpaceBetweenValue(10);
//                 console.log('small screen');
//             } else if (width >= 728 && width < 983) {
//                 setSpaceBetweenValue(12);
//                 console.log('Medium screen');
//             } else if (width >= 984 && width < 1239) {
//                 setSpaceBetweenValue(10.5);
//                 console.log('Large screen');
//             }else if (width >= 1240 && width < 1495) {
//                 setSpaceBetweenValue(12);
//                 console.log('X Large screen');
//             }else {
//                 setSpaceBetweenValue(20);
//                 console.log('2 Extra Large');
//             }

//             // setResizeKey(prev => prev + 1); // Force Swiper to re-render
//         };
    
//         handleResize();
//         window.addEventListener('resize', handleResize);
    
//         return () => {
//             window.removeEventListener('resize', handleResize);
//             console.log('resize listener removed');
//         };
//     }, []);


//   // useEffect(() => {
//   //   const handleResize = () => {
//   //     const width = window.innerWidth;
//   //     let spaceBetween = 10;
//   //     let slidesPerView = 2;

//   //     // Calculate slidesPerView based on viewport width
//   //     const maxCardWidth = 152; // max-w-[152px]
//   //     const containerWidth = width - 40; // Account for padding (px-5 = 40px)

//   //     // Estimate card width based on viewport
//   //     let cardWidth = Math.min(maxCardWidth, containerWidth / 2); // Minimum 2 cards
//   //     if (width <= 440) {
//   //       cardWidth = Math.min(maxCardWidth, containerWidth / 2);
//   //       spaceBetween = 9;
//   //     } else if (width <= 600) {
//   //       cardWidth = Math.min(maxCardWidth, containerWidth / 2.5);
//   //       spaceBetween = 9;
//   //     } else if (width <= 727) {
//   //       cardWidth = Math.min(maxCardWidth, containerWidth / 3);
//   //       spaceBetween = 10;
//   //     } else if (width <= 983) {
//   //       cardWidth = Math.min(maxCardWidth, containerWidth / 4);
//   //       spaceBetween = 12;
//   //     } else if (width <= 1239) {
//   //       cardWidth = Math.min(maxCardWidth, containerWidth / 5);
//   //       spaceBetween = 10.5;
//   //     } else if (width <= 1495) {
//   //       cardWidth = Math.min(maxCardWidth, containerWidth / 6);
//   //       spaceBetween = 12;
//   //     } else {
//   //       cardWidth = maxCardWidth;
//   //       spaceBetween = 20;
//   //     }

//   //     // Calculate slidesPerView based on dynamic card width
//   //     slidesPerView = Math.floor(containerWidth / (cardWidth + spaceBetween));
//   //     slidesPerView = Math.max(2, slidesPerView);

//   //     setSwiperConfig({ spaceBetween, slidesPerView });

//   //     if (swiperRef.current && swiperRef.current.swiper) {
//   //       swiperRef.current.swiper.update();
//   //     }
//   //   };

//   //   handleResize();
//   //   window.addEventListener('resize', handleResize);

//   //   return () => {
//   //     window.removeEventListener('resize', handleResize);
//   //   };
//   // }, []);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setLoading(false);
//     }, 3000);
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className="px-5 overflow-hidden scrollbar-hide z-10">
//       <Swiper
//         ref={swiperRef}
//         spaceBetween={spaceBetweenValue}
//         // spaceBetween={swiperConfig.spaceBetween}
//         // slidesPerView={swiperConfig.slidesPerView}
//         slidesPerView="auto"
//         freeMode={true}
//         modules={[FreeMode]}
//         className="mySwiper"
//       >
//         {Array.from({ length: Math.ceil(products.length / 2) }).map((_, i) => (
//           <SwiperSlide key={i} className="!w-auto">
//             <div className="grid grid-rows-2 gap-y-2 sm:gap-y-3 md:gap-y-3.5 lg:gap-y-2.5 cursor-pointer">
//               <MiniProductsCard
//                 product={products[i * 2]}
//                 index={i * 2}
//                 isLoading={loading}
//                 onOpen={() => onProductClick(products[i * 2])}
//               />
//               {products[i * 2 + 1] && (
//                 <MiniProductsCard
//                   product={products[i * 2 + 1]}
//                   index={i * 2 + 1}
//                   isLoading={loading}
//                   onOpen={() => onProductClick(products[i * 2 + 1])}
//                 />
//               )}
//             </div>
//           </SwiperSlide>
//         ))}
//       </Swiper>
//     </div>
//   );
// };

// export default MiniProducts;