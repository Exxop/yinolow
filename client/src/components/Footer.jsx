import React, {useEffect, useState }from 'react'
import { Link } from "react-router-dom";
import CustomButton from './designLayouts/CustomButton';
import ResponsiveLogo from './designLayouts/ResponsiveLogo';

import useOnScreenHook from "../lib/helpers/useOnScreenHook"

// const useOnScreen = (options) => {
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 727);
//   const [ref, setRef] = useState(null);
//   const [visible, setVisible] = useState(false);
//   // const [mobileVisible, setMobileVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(([entry]) => {
//       setVisible(entry.isIntersecting);
//       setMobileVisible(entry.isIntersecting);
//     }, options);

//     if (ref) {
//       observer.observe(ref);
//     }

//     // cleanup
//     return () => {
//       if (ref) {
//         observer.unobserve(ref)
//       }
//     };
//   }, [ref, options]);

//   return [setRef, visible];
// }


const Footer = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 600);
  const [setRef, visible] = useOnScreenHook({threshold: 1.0});
 

  return (
    <>
        <div ref={setRef} className='bg-white pt-5 h-400px font-inter text-black relative z-10'>
          <div className='grid grid-cols-1 lg:grid-cols-14 xl:grid-cols-13 lg:grid-rows-4 border-t border-b border-gray-300'>
          
            <div className='lg:col-span-2 xl:col-span-1 lg:row-span-3 border-b border-gray-300  lg:border-none pl-5 pt-2 pb-4 lg:pt-3 bg-white'>
              <span className='text-[13px] tracking-normal leading-8 font-inter font-bold text-black'>Help</span>
              <div className='grid grid-cols-1'>
                <Link to="#" className='text-black text-[11.5px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>Help Center</Link>
                <Link to="#" className='text-black text-[11.5px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>Contact Us</Link>
                <Link to="#" className='text-black text-[11.5px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>Track My Order</Link>
                <Link to="#" className='text-black text-[11.5px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>Start a Return</Link>
              </div>
            </div>

            <div className='bg-white lg:col-span-2 lg:row-span-3 xl:col-span-1 border-b border-gray-300  lg:border-none pl-5 pt-2 pb-4  lg:pt-3 '>
              <span className='text-[13px] tracking-normal leading-8 font-inter font-bold text-black'>More</span>
              <div className='grid grid-cols-1'>
                <Link to="#" className='text-black text-[11.5px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>About Us</Link>
                <Link to="#" className=' text-black text-[12px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>Yinolow</Link>
                <Link to="#" className=' text-black text-[12px] font-inter font-normal tracking-normal leading-4 pb-[4px]'>Projects</Link>
              </div>
            </div>

            <div className='lg:col-span-5 xl:col-span-8 lg:row-span-3 pl-5 pt-2 pb-4 lg:pt-3 bg-white lg:border-r border-gray-200'>
              <span className='text-[13px] tracking-normal leading-8 font-inter font-bold text-black'>Address</span>
              <p className='text-black font-inter text-[12px] tracking-normal font-normal leading-4'>13394 South Gessner Road, Missouri City Texas 77346, United States</p>
            </div>

            <div className='bg-white lg:col-span-5 xl:col-span-3 -order-1 lg:order-none border-b border-gray-200 lg:row-span-4 p-6'>

              <h1 className='text-lightBlack font-semibold text-[26px] font-inter'>Stay Connnected</h1>
              <div className='grid grid-cols-1 gap-2 mb-4'>
                <input type="text" id="phone_number" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter Phone Number" required />

                <input type="text" id="email_address" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter Email Address" required />

                <CustomButton text='Subscribe' textColor='text-white' padding='py-8' bgColor='bg-lightBlack'/>
              </div>
              <div className='font-sans text-[10px] leading-3  text-customBlack font-normal tracking-normal'>By signing up via text you agree to receive recurring automated marketing messages and shopping cart reminders at the phone number provided. Consent is not a condition of purchase. Reply STOP to unsubscribe. HELP for help. Msg frequency varies. Msg & Data rates may apply. View Privacy Policy & ToS
              </div>
            </div>
            


            <div className='lg:col-span-4 xl:col-span-5  pl-5 pt-2 pb-4 bg-white border-t border-r border-gray-200'>
              <span className='leading-8'>@ 2025 Yinolow - All Rights Reserved</span>
            </div>

            <div className='lg:col-span-5 xl:col-span-5 pl-5 pt-2 pb-4 bg-white border-r border-t border-gray-200'>
              <h1 className='font-inter text-[13px] leading-8 text-black font-bold'>Premium Workout Clothes & Athleisure</h1>
              <p></p>
            </div>

          </div>
        </div>
      

        
       
       {/* Footer Logo */}
      {/* <div className={`${visible ? 'block' : 'hidden'} bg-white py-1 w-full text-black px-5 sticky bottom-0 left-0 z-1
        `}>
          <ResponsiveLogo />
      </div> */}

      <div className={` ${visible ? 'block' : 'hidden'} bg-white py-1 w-full text-black px-5 sticky bottom-0 left-0 z-1
        `}>
        {window.innerWidth <= 600 ?
           <svg viewBox="8 0 164 130" xmlns="http://www.w3.org/2000/svg">
            <text
              x="7"
              y="5"
              style={{
                fontFamily: "'Syncopate',Oswald,sans-serif",
                fontSize: '30px',
                fontWeight: 700,
                letterSpacing: '-2px',
                fill: 'black',
                // dominantBaseline: 'hanging'
              }}
            >
              YI
            </text>
      
            <text
              x="0"
              y="50"
              style={{
                fontFamily: "'Syncopate',Oswald,sans-serif",
                fontSize: '30px',
                fontWeight: 700,
                letterSpacing: '-3.5px',
                fill: 'black',
                // dominantBaseline: 'hanging'
              }}
            >
              NO 
            </text>
      
            <text
              x="0"
              y="125"
              style={{
                fontFamily: "'Syncopate',Oswald, sans-serif",
                fontSize: '30px',
                fontWeight: 700,
                letterSpacing: '-2px',
                fill: 'black',
                // dominantBaseline: 'hanging'
              }}
            >
              LOW
            </text>
           </svg>
        :
          <svg viewBox="0 0 600 74" xmlns="http://www.w3.org/2000/svg"> 
          <text
            x="0"
            y="65"
            style={{
              fontFamily: "'Syncopate',Oswald, Syncopate, sans-serif",
              fontSize: '81px',
              // fontSize: '85px',
              fontWeight: 700,
              letterSpacing: '1.5px',
              fill: 'black'
            }}
          >
            YI   NO   LOW
          </text>
          </svg>
        }
       
      </div>
    </>
  )
};

export default Footer;