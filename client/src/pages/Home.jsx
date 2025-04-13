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
      <ShopGenders text='NEW THIS WEEK'/>
      <WeekTrend />
      <Trending gender="Women's" text="POPULAR RIGHT NOW"/>
      <CategoryTrend collections={collectionsWomen}/>
      <MiddleBanner 
        image={middleBanner0} 
        className='absolute inset-0 flex flex-col justify-center text-center
        md:translate-y-37 sm:translate-y-31 m:translate-y-13
        '
      />
      <Trending gender="Men's" text="TRENDING"/>
      <CategoryTrend collections={collectionsMen} />
      <MiddleBanner image={middleBanner1} className='lg:items-start'/>
      <ShopGenders text='THE ESSENTIALS'/>
      <MiniProducts />
    </>
  )
}

export default Home;