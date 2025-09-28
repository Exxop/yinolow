// import React, { useState } from 'react'
// import { useOutletContext } from 'react-router-dom';
// import ShopGenders from '../componenets/designLayouts/ShopGenders';
// import WeekTrend from '../componenets/WeekTrend';
// import Trending from '../componenets/designLayouts/Trending';
// import CategoryTrend from '../componenets/CategoryTrend';
// import { collectionsWomen, collectionsMen, middleBanner0, middleBanner1 } from '../assets';
// import MiddleBanner from '../componenets/MiddleBanner';
// import MiniProducts from '../componenets/MiniProducts';
// import ProductDetail from './ProductDetail';



// const Home = ({ search }) => {
//   // const { clickSearch, handleCloseSearchModal, handleOpenModal  } = useOutletContext();
//   // const { handleOpenModal  } = useOutletContext();

//   // You'll also need state for your search modal, assuming useOutletContext handles it.
//   // If not, you'd need similar state for search.
//   const { 
//     clickSearch, 
//     handleCloseSearchModal,
//     handleOpenProductModal, 
//     handleOpenModal  
//   } = useOutletContext(); // Keep this if you use search


//   return (
//     <>
//       <ShopGenders 
//         title='Shop' 
//         subtitle='NEW THIS WEEK' 
//         buttons={[
//           {label: 'Women', value: 'women'},
//           {label: 'Men', value: 'men'}
//         ]} 
//         info='Shop All'
//       />
//       <WeekTrend onOpen={handleOpenProductModal}/>


//       {/* // gemine  */}
//       {/* <WeekTrend onOpen={handleOpenModal} />   */}

//       <Trending gender="Women's" text="POPULAR RIGHT NOW"/>
//       <CategoryTrend collections={collectionsWomen}/>
//       <MiddleBanner 
//         image={middleBanner0} 
//         propClassName='lg:items-center lg:justify-center justify-end mb-7.5'
//       />
//       <Trending gender="Men's" text="TRENDING"/>
//       <CategoryTrend collections={collectionsMen} />
//       <MiddleBanner 
//         image={middleBanner1} 
//         propClassName='items-start justify-center  lg:items-center lg:lg:justify-end lg:mb-7.5'
//       />
//       <ShopGenders 
//         title='Shop' 
//         subtitle='NEW THIS WEEK' 
//         buttons={[
//           {label: 'Women', value: 'women'},
//           {label: 'Men', value: 'men'}
//         ]} 
//         info='Shop All'
//       />
//       <MiniProducts onProductClick={handleOpenProductModal}/>  {/* {handleOpenModal} */}
      
//     </>
//   );
// };

// export default Home;