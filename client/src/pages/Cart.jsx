import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from '../redux/cartReducer';
import RecommendedButton from '../components/designLayouts/RecommendedButton';
import { collectionsMen, products } from '../assets';
import RecommendedProducts from '../components/RecommendedProducts';
import CustomButton from '../components/designLayouts/CustomButton';
import { FaMinus, FaPlus } from 'react-icons/fa';



const Cart = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const totalPrice = useSelector((state) => state.cart.totalPrice);

    const [activeTab, setActiveTab] = useState('recommended');
    const [recentlyViewed, setRecentlyViewed] = useState([]);

 
    const recommended = products
    .slice(0, 10) // or randomize if you like
    .map((p) => ({
      ...p,
      id: String(p.id),
      slug: p.slug || `product-${p.id}`,
      name: p.name || 'Unnamed Product',
    }));



    // Update recently viewed
    useEffect(() => {
      const viewed = JSON.parse(localStorage.getItem('recentlyViewed')) || [];
      setRecentlyViewed(viewed);
    }, []);

  return (
    <div className=''>
     
      


      <div className='flex flex-col-reverse lg:flex-row lg:h-screen overflow-y-auto lg:overflow-x-hidden'>

        {/* Recommended/Recently Viewed products  */}
        <div className='recommeded-div pt-2 lg:w-2/3 w-full lg:overflow-y-auto'>

          <div className='font-inter text-[10px] font-medium '>
            <RecommendedButton 
              text={'You might like'}
              button1='Recommended' 
              button2='Recently Viewed'
              active={activeTab}
              setActive={setActiveTab}
            />

            <div>
              {/* Products List */}
              <RecommendedProducts
                products={activeTab === 'recommended' ? recommended : recentlyViewed}
              />
            </div>
          </div>
        </div>


        <>
          {cartItems.length === 0 ? (          
            <div className='cart-empty flex flex-col items-center justify-center text-center w-full min-h-[70vh] md:min-h-[80vh] lg:w-1/3 border-b lg:border-b-0 lg:border-l border-gray-300'>
              <p className='font-proximanova font-bold text-[12px] opacity-78 uppercase'>Your BAG IS EMPTY</p>
              <p className='text-[9px] font-bold font-inter text-black opacity-70 mt-2.5'>Give your bag some love!</p>
              <div className='flex flex-col justify-center items-center gap-2 mt-5 w-41 md:w-45'>
                <button className='text-[12px] text-neutral-100 py-1.5 w-full bg-black rounded-full capitalize'>Shop Women</button>
                <button className='text-[12px] text-neutral-100 py-1.5 w-full bg-black rounded-full capitalize'>Shop Men</button>
              </div>
            </div>
          ) : (
            <div className="cart-wrapper lg:w-1/3 lg:border-l border-gray-300 lg:overflow-y-auto">
              <div className='flex-col sticky top-0 bg-white z-100 items-center justify-center text-center block py-4 border-b border-gray-300'>
                <p className='text-[11px] font-proximanova font-bold leading-3'>YOUR BAG</p>
              </div>

              {cartItems.map((item) => (
                

                  <div key={item.uniqueItemId} className="cart-item flex flex-col w-full p-2  ">
                    <div className='flex flex-row justify-start gap-2'>
                      <img src={item.image} className='w-30 md:w-35 h-40 object-cover' alt={item.name} />
                      <div className='product-details p-0'>
                        <p className='text-[12px] font-proximanova opacity-79 uppercase'>{item.name}</p>
                        <p className='font-inter text-[10px] mt-1 opacity-50'>{item.color} . {item.size}</p>
                        <span className='text-[12px] font-proximanova mt-1.5'>${item.price}</span>
                      </div>
                    </div>

                    <div className='flex justify-between items-center mt-2 border-b pb-2 border-gray-300'>
                      <button
                        className='font-inter text-[11px] font-medium border-[0.1px] border-gray-300 px-3 py-1 rounded-full capitalize'
                        onClick={() => dispatch(removeItem(item.uniqueItemId))}
                      >
                        Delete
                      </button>

                      <div className='flex justify-between items-center py-1 px-3 w-25 border border-gray-300 rounded-full'>
                        <button
                          className='text-[12px]'
                          onClick={() =>
                            dispatch(updateQuantity({ uniqueItemId: item.uniqueItemId, quantity: item.quantity - 1 }))
                          }
                        >
                          <FaMinus />
                        </button>
                        <p className='text-[12px]'>{item.quantity}</p>
                        <button
                          className='text-[12px]'
                          onClick={() =>
                            dispatch(updateQuantity({ uniqueItemId: item.uniqueItemId, quantity: item.quantity + 1 }))
                          }
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </div>
              
              ))}
            </div>
          )}
        </>



        {/* List Cart Items  */}
        {/* <div className='cart-bag flex flex-col items-center justify-center text-center w-full min-h-[70vh] md:min-h-[80vh] lg:w-1/3 border-b lg:border-b-0 lg:border-l border-gray-300 hidden'>
          <p className='font-proximanova font-bold font text-[12px] opacity-78 leading-2 uppercase '>Your BAG IS EMPTY</p>
          <p className='text-[9px] font-bold font-inter text-black opacity-70 leading-1 tracking-normal mt-2.5'>Give your bag some love! </p>

          <div className='flex flex-col justify-center text-center items-center gap-2 mt-5 w-41 md:w-45'>
            <button className='text-[12px] font-proximanova text-neutral-100 py-1.5 w-full bg-black rounded-full capitalize cursor-pointer'>Shop Women</button>
            <button className='text-[12px] font-proximanova text-neutral-100 
            py-1.5 w-full bg-black rounded-full capitalize cursor-pointer'>Shop Men</button>
          </div>
        </div> */}

        {/* <div className='cart-bag  w-full min-h-[70vh] md:min-h-[80vh] p-2 lg:w-1/3 border-b lg:border-b-0 lg:border-l border-gray-300'>
          <div className='h-50  mb-5 '>
            <div className='flex flex-row justify-start gap-2'>
                <img src={collectionsMen[1].img[0]}
                className='w-30 md:w-35 h-40 object-cover'
                alt={collectionsMen[1].name} 
                />

              <div className='product-details p-0 '>
                <p className='text-[12px] font-proximanova opacity-79  uppercase'>Starr Bodysuit </p>
                <p className='font-inter text-[10px] mt-1 opacity-50'>Orchid . XL</p>
                <span className='text-[12px] font-proximanova mt-1.5'>$56</span>

              </div>
            </div>
            
            <div className='flex justify-between items-center text-center mt-2 border-b-1 border-gray-300 pb-2'>
              <p className='font-inter text-[11px] font-medium border-[0.1px] border-gray-300 px-3 py-1 rounded-full capitalize cursor-pointer'>Delete</p>

              <div className='flex font-proximanova justify-between items-center py-1 px-3 w-25 border border-gray-300 rounded-full '>
                <button className='text-[12px] cursor-pointer'><FaMinus /></button>
                <p className='text-[12px]'>1</p>
                <button className='text-[12px] cursor-pointer'> <FaPlus /></button>
              </div>

            </div>

          </div>

        </div> */}
      </div>
    </div>
  )
}

export default Cart;