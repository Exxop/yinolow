import React from 'react'
import ShopGenders from '../componenets/designLayouts/ShopGenders';
import WeekTrend from '../componenets/WeekTrend';
import Trending from '../componenets/designLayouts/Trending';
import CategoryTrend from '../componenets/CategoryTrend';
import { collectionsWomen, collectionsMen } from '../assets';



const Home = () => {
  return (
    <>
      <ShopGenders />
      <WeekTrend />
      <Trending gender="Women's" text="POPULAR RIGHT NOW"/>
      <CategoryTrend collections={collectionsWomen}/>

      {/* <Trending gender="Men's" text="TRENDING"/> */}
      {/* <CategoryTrend collections={collectionsMen}/> */}
    </>
  )
}

export default Home;