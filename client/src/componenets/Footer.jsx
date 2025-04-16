import React, { useRef, useEffect, useState }from 'react'
import { Link } from "react-router-dom";
import CustomButton from './designLayouts/CustomButton';


const useOnScreen = (options) => {
  const [ref, setRef] = useState(null);
  // const ref = useRef();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    }, options);

    if (ref) {
      observer.observe(ref);
    }

    // cleanup
    return () => {
      if (ref) {
        observer.unobserve(ref)
      }
    };
  }, [ref, options]);

  return [setRef, visible];
}


const Footer = () => {
  const [setRef, visible] = useOnScreen({rootMargin: '-300px'}); //300px after the element is observed

 

  return (
    <>
        <div ref={setRef} className='bg-white h-400px font-inter text-black relative z-3'>
          <div className='grid grid-cols-4 grid-rows-2'>
            <div className='col-span-3 border p-5'>
              <div>
                <p>Help</p>
                <div>
                <Link to="#">Help Center</Link>
                <Link to="#">Careers</Link>
                <Link to="#">Contact Us</Link>
                <Link to="#">Track My Order</Link>
              </div>
              </div>

              <div>
                <h3>More</h3>
              </div>

              <div>
                <h3>Address</h3>
                <p>13394 South Gessner Road, Missouri City Texas 77346, United States</p>
              </div>

            </div>

            <div className='bg-amber-300 row-span-2 border p-5'>
              <p>Stay Connnected</p>
              <div>
                <input type="text" id="phone_number" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter Phone Number" required />

                <input type="text" id="email_address" class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 " placeholder="Enter Email Address" required />

                <CustomButton text='Subscribe' padding='py-8'/>
              </div>
              <div className='font-sans text-[10px] leading-2 font-semibold text-black-100'>By signing up via text you agree to receive recurring automated marketing messages and shopping cart reminders at the phone number provided. Consent is not a condition of purchase. Reply STOP to unsubscribe. HELP for help. Msg frequency varies. Msg & Data rates may apply. View Privacy Policy & ToS
              </div>
            </div>
            {/* <div className='bg-sky-200 border p-5'>3</div> */}
            <div className='bg-amber-950 col-span-2 border p-5'>3</div>

            <div className='p-5 border'>
              <h1 className='font-inter text-[13px] leading-3 text-black font-bold'>Premium Workout Clothes & Athleisure</h1>
              <p></p>
            </div>

          </div>
        </div>

      <div
        className={`${visible ? 'block' : 'hidden'} bg-white py-1 w-full text-black px-5 sticky bottom-0 left-0 z-1
        `}>
        <svg
          viewBox="0 0 600 74"
          xmlns="http://www.w3.org/2000/svg"
          > 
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
      </div>
    </>
  )
};

export default Footer;


