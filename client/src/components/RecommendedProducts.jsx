// src/components/RecommendedProducts.jsx
import React from 'react';
import NewProductCard from './NewProductCard';
// import { useModal } from '../context/ModalContext';

const RecommendedProducts = ({ products, onOpen }) => {

   if (!products?.length) {
    console.log('RecommendedProducts: No products provided');
    return null;
  }

    console.log('RecommendedProducts rendering with products:', products.length, { hasOnOpen: !!onOpen });

  return (
    <div className="
    grid 
    grid-cols-2 
    sm:grid-cols-2 
    md:grid-cols-3 
    lg:grid-cols-4 
    xl:grid-cols-5 
    gap-x-5 
    lg:gap-y-5 
    px-4 
    max-w-[1440px]">
      {products?.map((product, idx) => (
        <NewProductCard
          // key={product.id}
          product={product}
          index={idx}
           key={product.id || idx} // Fallback to idx if id is missing

           onOpen={onOpen} // Pass onOpen directly
          //  onOpen={() => onOpen(product)} 
          wrapperClass="w-full aspect-[4/5]"
        />
      ))}
    </div>
  );
};

export default RecommendedProducts;