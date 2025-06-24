// src/components/NewProductCard.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaAngleLeft, FaAngleRight } from 'react-icons/fa6';
import ImageBox from './designLayouts/ImageBox';
import { useModal } from '../context/ModalContext';


const NewProductCard = ({ product, index, wrapperClass = '', onOpen }) => {
  const [isHovering, setIsHovering] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { closeSheet } = useModal();

  const { name = '', price = '', color = '', colors = [], images = [], id = '', slug = '' } = product || {};

  const getImageToShow = () => {
    if (!images.length) return null;
    if (isHovering && images.length > 1) {
      return images[(currentImageIndex + 1) % images.length];
    }
    return images[currentImageIndex];
  };

  const showNextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const showPreviousImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  return (
    <div key={index} className="bg-white">
      <div
        className={`relative overflow-hidden ${wrapperClass}`}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        <Link 
          to={`/products/${id}/${slug}`}
          onClick={(e) => {
            console.log('Navigating to product page:', id, name);
            closeSheet();
          }}
        >
          <ImageBox
            imgSrc={getImageToShow()}
            className="object-cover w-full h-full border border-gray-300 rounded-lg cursor-pointer"
            onDragStart={(e) => e.preventDefault()}
          />
        </Link>
        <p className="absolute top-3 left-3 text-xs bg-gray-50 border border-gray-300 py-0.5 px-1.5 rounded-sm opacity-60">
          NEW
        </p>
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
          className="absolute bottom-4 right-4 p-2 text-sm bg-white rounded-full hover:bg-gray-100 lg:hidden"
          aria-label={`View details for ${name}`}
        >
          <FaPlus />
        </button>
        <div className="absolute bottom-12 flex justify-between w-full">
          <button
            onClick={(e) => {
              e.stopPropagation();
              showPreviousImage();
            }}
            className={`hidden lg:flex w-8 h-8 items-center justify-center bg-white border border-gray-300 rounded-full ml-4 transition-transform ${
              isHovering ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
            }`}
          >
            <FaAngleLeft />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              showNextImage();
            }}
            className={`hidden lg:flex w-8 h-8 items-center justify-center bg-white border border-gray-300 rounded-full mr-4 transition-transform ${
              isHovering ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            }`}
          >
            <FaAngleRight />
          </button>
        </div>
      </div>
      <div className="mt-2">
        <h3 className="text-sm font-bold uppercase">{name}</h3>
        <div className="flex items-center gap-1 text-xs font-bold text-gray-600">
          <span>{color}</span>
          <span>·</span>
          <span>{colors.length} Colors</span>
        </div>
        <span className="block text-sm font-semibold">₵{price}</span>
      </div>
    </div>
  );
};

export default NewProductCard;