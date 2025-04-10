import React from 'react'


const Trending = ({gender, text}) => {
  return (
    <>
        <div className='mb-5 mx-3'>
            <p className='text-black font-inter text-[15px] font-semibold tracking-normal opacity-98'>{gender}</p>
            <p className='text-black font-sync capitalize text-[20px] tracking-normal font-bold leading-5'>{text}</p>
        </div>
    
    </>
  )
}

export default Trending;