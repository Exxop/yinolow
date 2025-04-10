import React from 'react'
import ShopGenders from '../componenets/designLayouts/ShopGenders';
import WeekTrend from '../componenets/WeekTrend';
import Trending from '../componenets/designLayouts/Trending';
import CategoryTrend from '../componenets/CategoryTrend';


const Home = () => {
  return (
    <>
      <ShopGenders />
      <WeekTrend />
      <Trending gender="Women's" text="POPULAR RIGHT NOW"/>
      <CategoryTrend />
      {/* <Trending gender="Men's" text="TRENDING"/> */}
    </>
  )
}

export default Home;