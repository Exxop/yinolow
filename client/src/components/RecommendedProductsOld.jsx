// import React, { useEffect, useState } from 'react'
// // import { products } from "../assets"
// import NewProductCard from './NewProductCardOldxxx'


// const RecommendedProductsOld = ({ products, onOpen }) => {
//   // ✅ Safely get context
//   const [loading, setLoading] = useState(true);

//    useEffect(() => {
//       const timer = setTimeout(() => {
//         setLoading(false);
//       }, 1000); // simulate loading for 1.5 seconds
//       return () => clearTimeout(timer);
//   }, []);

//   return (
//     <div className='
//         grid
//         gap-x-5
//         lg:gap-y-5
//         px-4
//         max-w-[1440px] 
//         grid-cols-2 
//         sm:grid-cols-2 
//         md:grid-cols-3 
//         lg:grid-cols-4 
//         xl:grid-cols-5
//         '>
//         {products?.map((product, index) => (
//         <NewProductCard 
//             onOpen={onOpen}
            
//             key={product.id} 
//             product={product} 
//             index={index}
//             isLoading={loading}
//             wrapperClass='
//             w-full 
//             aspect-[4/5]
//             '
//             // onOpen={(product) => {
//             //   console.log('RecommendedProducts onOpen called for:', product.id, product.name); // Debug
//             //   handleOpenProductModal?.(product);
//             // }}
//         />
//         ))}
//     </div>

//   );
// };

// export default RecommendedProductsOld;