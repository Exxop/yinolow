import React from 'react'
import ShopGenders from '../componenets/designLayouts/ShopGenders';
import WeekTrend from '../componenets/WeekTrend';
import Trending from '../componenets/designLayouts/Trending';
import CategoryTrend from '../componenets/CategoryTrend';
import { collectionsWomen, collectionsMen, middleBanner0, middleBanner1 } from '../assets';
import MiddleBanner from '../componenets/MiddleBanner';
import MiniProducts from '../componenets/MiniProducts';



const Home = () => {
  return (
    <>
      <ShopGenders text1='Shop' text2='NEW THIS WEEK' button1="Women" button2="Men" info='Shop All'/>
      <WeekTrend />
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

      <ShopGenders text1='Shop' text2='THE ESSENTIALS' button1="Women" button2={"Men"} info='Shop All'/>
      <MiniProducts />
    </>
  )
}

export default Home;