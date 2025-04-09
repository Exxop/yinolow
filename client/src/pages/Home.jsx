import React from 'react'
import ShopGenders from '../componenets/designLayouts/ShopGenders';
import WeekTrend from '../componenets/Week';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';


const Home = () => {
  return (
    <>
      <ShopGenders />
      <div className='flex gap-1'>
        <WeekTrend />
      </div>
    
    </>
  )
}

export default Home;