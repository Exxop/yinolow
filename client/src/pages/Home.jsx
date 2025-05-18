import React, { useState } from 'react'
import { useOutletContext } from 'react-router-dom';
import ShopGenders from '../componenets/designLayouts/ShopGenders';
import WeekTrend from '../componenets/WeekTrend';
import Trending from '../componenets/designLayouts/Trending';
import CategoryTrend from '../componenets/CategoryTrend';
import { collectionsWomen, collectionsMen, middleBanner0, middleBanner1 } from '../assets';
import MiddleBanner from '../componenets/MiddleBanner';
import MiniProducts from '../componenets/MiniProducts';
import ProductDetail from './ProductDetail';
import ModalOverlay from '../componenets/designLayouts/ModalOverlay';
import SearchModalOverlay from '../componenets/designLayouts/SearchModalOverlay';
import SearchProducts from '../componenets/SearchProducts';



const Home = ({ search }) => {
  // const { clickSearch, handleCloseSearchModal, handleOpenModal  } = useOutletContext();
  const { handleOpenModal  } = useOutletContext();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // user clicks plus icon on product
  // const handleOpenModal = (product) => {
  //   setSelectedProduct(product);
  //   console.log('click')
  // };

  // const handleCloseModal = () => {
  //   setSelectedProduct(null);
  // };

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
      <MiniProducts onProductClick={handleOpenModal}/>


         {/* Modal Overlay with less opacity */}
     

      {/* {clickSearch && (
        <SearchModalOverlay onClose={handleCloseSearchModal}>
          <SearchProducts 
              onProductClick={(product) => {
                handleOpenModal(product);            // open product modal
                handleCloseSearchModal();            // close search overlay
              }}
          />
        </SearchModalOverlay>
      )}

      {selectedProduct && (
        <ModalOverlay onClose={handleCloseModal}>
            <ProductDetail product={selectedProduct}/>
        </ModalOverlay>
      )} */}
    </>
  );
};

export default Home;