// src/pages/Home.jsx
import React from 'react';
import ShopGenders from '../components/designLayouts/ShopGenders'
import Trending from '../components/designLayouts/Trending'
import WeekTrend from '../components/WeekTrend'
import CategoryTrend from '../components/CategoryTrend'
import { collectionsWomen, collectionsMen, middleBanner0, middleBanner1 } from '../assets';
import MiddleBanner from '../components/MiddleBanner'
import MiniProducts from '../components/MiniProducts'
import { useModal } from '../lib/hooks/useModal';
// import { useRequest } from '../lib/hooks/useRequest';

// import { useModal } from '../context/ModalContextttt';



const Home = () => {
  const { openSheet } = useModal();
  // const { openRequest } = useRequest();

  // Debug context
  console.log('Home: useModal context', { openSheet: !!openSheet });

  return (
    <>
      <ShopGenders
        title="Shop"
        subtitle="NEW THIS WEEK"
        buttons={[
          { label: 'Women', value: 'women' },
          { label: 'Men', value: 'men' },
        ]}
        info="Shop All"
      />
      <WeekTrend onOpen={(product) => {
        console.log('Home: WeekTrend opening sheet for:', product?.id, product?.name);
        openSheet(product);
        }} 
      />
      <Trending gender="Women's" text="POPULAR RIGHT NOW" />
      <CategoryTrend collections={collectionsWomen} />
      <MiddleBanner
        image={middleBanner0}
        propClassName="lg:items-center lg:justify-center justify-end mb-7.5"
      />
      <Trending gender="Men's" text="TRENDING" />
      <CategoryTrend collections={collectionsMen} />
      <MiddleBanner
        image={middleBanner1}
        propClassName="items-start justify-center lg:items-center lg:lg:justify-end lg:mb-7.5"
      />
      <ShopGenders
        title="Shop"
        subtitle="NEW THIS WEEK"
        buttons={[
          { label: 'Women', value: 'women' },
          { label: 'Men', value: 'men' },
        ]}
        info="Shop All"
      />
      {/* <MiniProducts onProductClick={(product) => {
        console.log('Home: MiniProducts opening sheet for:', product?.id, product?.name);
        openSheet(product);
      }} /> */}
    </>
  );
};

export default Home;