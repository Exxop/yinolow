import React, { useState } from 'react'
import ShopGenders from '../componenets/designLayouts/ShopGenders';
import WeekTrend from '../componenets/WeekTrend';
import Trending from '../componenets/designLayouts/Trending';
import CategoryTrend from '../componenets/CategoryTrend';
import { collectionsWomen, collectionsMen, middleBanner0, middleBanner1 } from '../assets';
import MiddleBanner from '../componenets/MiddleBanner';
import MiniProducts from '../componenets/MiniProducts';



const Home = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  // user clicks plus icon on product
  const handleOpenModal = (product) => {
    setSelectedProduct(product);
    console.log('click')
  };

  const handleCloseModal = () => {
    setSelectedProduct(null);
  };


  return (
    <>
      <ShopGenders 
        title='Shop' 
        subtitle='NEW THIS WEEK' 
        buttons={[
          {label: 'Women', value: 'women'},
          {label: 'Men', value: 'men'}
        ]} 
        info='Shop All'
      />
      <WeekTrend onProductClick={handleOpenModal}/>
      <Trending gender="Women's" text="POPULAR RIGHT NOW"/>
      <CategoryTrend collections={collectionsWomen}/>
      <MiddleBanner 
        image={middleBanner0} 
        propClassName='lg:items-center lg:justify-center justify-end mb-7.5'
      />
      <Trending gender="Men's" text="TRENDING"/>
      <CategoryTrend collections={collectionsMen} />
      <MiddleBanner 
        image={middleBanner1} 
        propClassName='items-start justify-center  lg:items-center lg:lg:justify-end lg:mb-7.5'
      />
      <ShopGenders 
        title='Shop' 
        subtitle='NEW THIS WEEK' 
        buttons={[
          {label: 'Women', value: 'women'},
          {label: 'Men', value: 'men'}
        ]} 
        info='Shop All'
      />
      <MiniProducts />

      {/* Modal Overlay with less opacity */}
      {selectedProduct && (
        <div
        className="fixed inset-0 bg-opacity-1 z-9999"
        onClick={handleCloseModal}
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }} // Using rgba for transparency

        >
          {/* Content inside the modal */}
          <pROD
        </div>
      )}
    </>
  )
}

export default Home;