// src/pages/ProductDetail.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import { products } from '../assets';
import { useModal } from '../context/ModalContext';
import ImageBox from '../components/designLayouts/ImageBox';
import { showProductAddedToast } from '../lib/helpers/toastHelpers';
import CustomButton from '../components/designLayouts/CustomButton';
import RecommendedProducts from '../components/RecommendedProductsOld';
import RecommendedButton from '../components/designLayouts/RecommendedButton';


const ProductDetail = () => {
  const { id } = useParams();
  const { selectedProduct, sheetOpen, openSheet} = useModal();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('recommended');
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [loading, setLoading] = useState(true); // New loading state


  // Simulate async loading for product fetch
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      console.log('ProductDetail: Loading complete for product ID:', id);
      setLoading(false);
    }, 350); // Match BottomSheet spinner duration
    return () => clearTimeout(timer);
  }, [id]); // Trigger on route change (id changes)

  // Use selectedProduct for modal, or fetch from URL for standalone
  const product = sheetOpen ? selectedProduct : products.find((p) => p.id === parseInt(id));
  if (!product) {
    console.error('ProductDetail: No valid product found', { sheetOpen, selectedProduct, id });
    return <div className="p-4 text-center text-red-500">Product not found</div>;
  }

  console.log('ProductDetail rendering for:', product.id, product.name); // Debug

  // Recommended products
  // const recommended = products.filter(
  //   (p) => p.id !== product.id && p.tags?.some((tag) => product.tags?.includes(tag))
  // );

  //insight
  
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
    setRecentlyViewed(JSON.parse(localStorage.getItem('recentlyViewed')) || []);
  }, [product.id, activeTab]);

  const allSizes = ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
  const [selectedColor, setSelectedColor] = useState(product.color);
  const [selectedSize, setSelectedSize] = useState(null);

   if (loading) {
    return (
      <div className="min-h-[80vh] flex justify-center items-center">
        <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* <Swiper 
        grabCursor 
        freeMode 
        modules={[FreeMode]} 
        slidesPerView="auto" 
        className="w-full"
      >
        {product.images?.map((image, idx) => (
          <SwiperSlide key={idx} className="!w-[500px]">
            <ImageBox imgSrc={image} width={500} className="object-cover h-full w-[500px]" />
          </SwiperSlide>
        )) || <div>No images available</div>}
      </Swiper> */}
      <Swiper grabCursor freeMode modules={[FreeMode]} slidesPerView="auto" className="w-full">
        {(product.images?.length ? product.images : []).map((image, idx) => (
          <SwiperSlide key={idx} className="!w-[500px]">
            <ImageBox imgSrc={image} width={500} className="object-cover h-full w-[500px]" />
          </SwiperSlide>
        )) || <div>No images available</div>}
      </Swiper>

      <div className="p-4 lg:p-6 lg:max-w-sm lg:mx-auto">
        <h1 className="text-sm font-bold uppercase">{product.name}</h1>
        <div className="flex justify-between items-center mt-1">
          <div className="flex items-center gap-2 text-xs font-bold">
            <span>{selectedColor}</span>
            <span className="text-gray-500">•</span>
            <span>{product.colors.length} Colors</span>
          </div>
          <span className="text-sm font-bold">₵{product.price}</span>
        </div>

        {/* Color Selection */}
        <div className="flex gap-2 mt-4">
          {product.colors.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-6 h-6 rounded-full border-2 ${
                selectedColor === color ? `ring-2 ring-${color}-500` : `border-${color}-300`
              } bg-${color}-500`}
              aria-label={`Select ${color}`}
            />
          ))}
        </div>

        {/* Size Selection */}
        <div className="mt-4">
          <button className="text-xs font-bold">Size Guide</button>
          <div className="flex flex-wrap gap-2 mt-2">
            {allSizes.map((size) => {
              const isAvailable = product.size.includes(size);
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  onClick={() => isAvailable && setSelectedSize(size)}
                  disabled={!isAvailable}
                  className={`w-12 h-12 text-xs font-semibold rounded ${
                    isAvailable
                      ? isSelected
                        ? 'bg-black text-white'
                        : 'bg-transparent text-black hover:bg-gray-200'
                      : 'text-gray-400 line-through cursor-not-allowed'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>

        {/* Add to Bag Button */}
        <CustomButton
          text={selectedSize ? `Add ${selectedSize} to Bag` : 'Select Size'}
          bgColor="bg-black"
          textColor="text-white"
          padding="px-6 py-3"
          textSize="text-sm"
          minWidth="min-w-full"
          onClick={() => {
            if (!selectedSize) return;
            showProductAddedToast({
              image: product.images[0],
              name: product.name,
              size: selectedSize,
              color: selectedColor,
            });
          }}
          className="mt-4 w-full"
        />

        {/* Material & Description */}
        <div className="mt-4 border-t pt-4">
          <h3 className="text-xs font-bold">Materials and Washing Directions</h3>
          <ul className="list-disc pl-4 text-xs text-gray-600">
            {product.material.map((material, idx) => (
              <li key={idx}>{material}</li>
            ))}
          </ul>
        </div>
        <div className="mt-4 border-t pt-4">
          <h3 className="text-xs font-bold">Description</h3>
          <p className="text-xs text-gray-600">{product.description}</p>
        </div>

        {/* Recommended/Recently Viewed */}
        <div className="mt-6">
          <RecommendedButton
            text="You might also like"
            button1="Recommended"
            button2="Recently Viewed"
            active={activeTab}
            setActive={setActiveTab}
          />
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
  );
};

export default ProductDetail;