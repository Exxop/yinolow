// src/components/RequestFormModal.jsx
// import React, { useState } from 'react';
// import { FaTimes } from 'react-icons/fa';
// import { useRequest } from '../lib/hooks/useRequest';
// import { toast } from 'react-hot-toast';



// const RequestFormModal = () => {
//   const { isRequestOpen, selectedProduct, closeRequest, loading } = useRequest();
//   const [email, setEmail] = useState('');

//   if (!isRequestOpen) return null;

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email) {
//       toast.error('Please enter your email address');
//       return;
//     }
//     console.log('Request submitted:', {
//       email,
//       productId: selectedProduct?.id,
//       productName: selectedProduct?.name,
//       requestedSize: selectedProduct?.requestedSize,
//     });
//     toast.success(`We'll notify you when ${selectedProduct?.name} in size ${selectedProduct?.requestedSize} is back in stock!`);
//     setEmail('');
//     closeRequest();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/90 bg-opacity-50 z-40 flex items-end justify-end p-4">
//       <div
//         className={`bg-white rounded-lg shadow-lg w-full max-w-sm p-6 transform transition-all duration-300 ease-in-out ${
//           isRequestOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
//         }`}
//       >
//         {loading ? (
//           <div className="flex items-center justify-center h-32">
//             <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
//           </div>
//         ) : (
//           <>
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-[14px] font-proximanova font-bold uppercase text-black">
//                 Request Stock Notification
//               </h2>
//               <button
//                 onClick={closeRequest}
//                 className="text-[16px] text-gray-600 hover:text-black"
//                 aria-label="Close request modal"
//               >
//                 <FaTimes />
//               </button>
//             </div>
//             <form onSubmit={handleSubmit}>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Product
//                 </label>
//                 <input
//                   type="text"
//                   value={selectedProduct?.name || ''}
//                   readOnly
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Size
//                 </label>
//                 <input
//                   type="text"
//                   value={selectedProduct?.requestedSize || ''}
//                   readOnly
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
//                   placeholder="Enter your email"
//                   required
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-black text-white text-[12px] font-inter font-bold py-2 rounded hover:bg-gray-800 transition"
//               >
//                 Submit Request
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RequestFormModal;


// src/components/RequestFormModal.jsx
// import React, { useState } from 'react';
// import { useRequest } from '../lib/hooks/useRequest';
// import { toast } from 'react-hot-toast';

// const RequestFormModal = () => {
//   const { isRequestOpen, selectedProduct, closeRequest, loading } = useRequest();
//   const [email, setEmail] = useState('');

//   if (!isRequestOpen) return null;

//   const handleBackdropClick = (e) => {
//     // Close modal only if clicking the backdrop (not the form)
//     if (e.target === e.currentTarget) {
//       console.log('RequestFormModal: Backdrop clicked, closing modal');
//       closeRequest();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email) {
//       toast.error('Please enter your email address');
//       return;
//     }
//     console.log('Request submitted:', {
//       email,
//       productId: selectedProduct?.id,
//       productName: selectedProduct?.name,
//       requestedSize: selectedProduct?.requestedSize,
//     });
//     toast.success(`We'll notify you when ${selectedProduct?.name} in size ${selectedProduct?.requestedSize} is back in stock!`);
//     setEmail('');
//     closeRequest();
//   };

//   return (
//     <div
//       className="fixed inset-0 bg-black/80 bg-opacity-50 z-40 flex items-end justify-end p-4"
//       onClick={handleBackdropClick}
//     >
//       <div
//         className={`bg-white rounded-lg shadow-lg w-full max-w-sm p-6 transform transition-all duration-300 ease-in-out ${
//           isRequestOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
//         }`}
//         onClick={(e) => e.stopPropagation()} // Prevent clicks inside form from closing modal
//       >
//         {loading ? (
//           <div className="flex items-center justify-center h-32">
//             <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
//           </div>
//         ) : (
//           <>
//             <h2 className="text-[14px] font-proximanova font-bold uppercase text-black mb-4">
//               Request Stock Notification
//             </h2>
//             <form onSubmit={handleSubmit}>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Product
//                 </label>
//                 <input
//                   type="text"
//                   value={selectedProduct?.name || ''}
//                   readOnly
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Size
//                 </label>
//                 <input
//                   type="text"
//                   value={selectedProduct?.requestedSize || ''}
//                   readOnly
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
//                   placeholder="Enter your email"
//                   required
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-black text-white text-[12px] font-inter font-bold py-2 rounded hover:bg-gray-800 transition"
//               >
//                 Submit Request
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default RequestFormModal;


// transition is perfect but submit request button not showing
// import React, { useState, useEffect } from 'react';
// import { useRequest } from '../lib/hooks/useRequest';
// import { toast } from 'react-hot-toast';

// const RequestFormModal = () => {
//   const { isRequestOpen, selectedProduct, closeRequest, loading } = useRequest();
//   const [email, setEmail] = useState('');
//   const [isVisible, setIsVisible] = useState(false);
//   const [isAnimatingIn, setIsAnimatingIn] = useState(false);

//   // Handle open/close animations
//   useEffect(() => {
//     if (isRequestOpen) {
//       console.log('RequestFormModal: Mounting modal');
//       setIsVisible(true);
//       const timer = setTimeout(() => {
//         console.log('RequestFormModal: Starting open animation');
//         setIsAnimatingIn(true);
//       }, 10);
//       return () => clearTimeout(timer);
//     } else {
//       console.log('RequestFormModal: Starting close animation');
//       setIsAnimatingIn(false);
//       const timer = setTimeout(() => {
//         console.log('RequestFormModal: Modal fully closed');
//         setIsVisible(false);
//       }, 300);
//       return () => clearTimeout(timer);
//     }
//   }, [isRequestOpen]);

//   if (!isVisible) return null;

//   const handleBackdropClick = (e) => {
//     if (e.target === e.currentTarget) {
//       console.log('RequestFormModal: Backdrop clicked, closing modal');
//       closeRequest();
//     }
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!email) {
//       toast.error('Please enter your email address');
//       return;
//     }
//     console.log('Request submitted:', {
//       email,
//       productId: selectedProduct?.id,
//       productName: selectedProduct?.name,
//       requestedSize: selectedProduct?.requestedSize,
//     });
//     toast.success(`We'll notify you when ${selectedProduct?.name} in size ${selectedProduct?.requestedSize} is back in stock!`);
//     setEmail('');
//     closeRequest();
//   };

//   return (
//     <div
//       className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-end justify-end p-4"
//       onClick={handleBackdropClick}
//     >
//       <div
//         className={`bg-white rounded-lg shadow-lg w-full sm:max-w-sm p-4 sm:p-6 h-[240px] transform transition-all duration-300 ease-in-out ${
//           isAnimatingIn ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
//         }`}
//         onClick={(e) => e.stopPropagation()}
//       >
//         {loading ? (
//           <div className="flex items-center justify-center h-full">
//             <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
//           </div>
//         ) : (
//           <>
//             <h2 className="text-[14px] font-proximanova font-bold uppercase text-black mb-4">
//               Request Stock Notification
//             </h2>
//             <form onSubmit={handleSubmit}>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Product
//                 </label>
//                 <input
//                   type="text"
//                   value={selectedProduct?.name || ''}
//                   readOnly
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Size
//                 </label>
//                 <input
//                   type="text"
//                   value={selectedProduct?.requestedSize || ''}
//                   readOnly
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
//                 />
//               </div>
//               <div className="mb-4">
//                 <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
//                   Email Address
//                 </label>
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-black"
//                   placeholder="Enter your email"
//                   required
//                 />
//               </div>
//               <button
//                 type="submit"
//                 className="w-full bg-black text-white text-[12px] font-inter font-bold py-2 rounded hover:bg-gray-800 transition"
//               >
//                 Submit Request
//               </button>
//             </form>
//           </>
//         )}
//       </div>
//     </div>
//   );
// };
// export default RequestFormModal;



// src/components/RequestFormModal.jsx
import React, { useState, useEffect } from 'react';
import { useRequest } from '../lib/hooks/useRequest';
import { toast } from 'react-hot-toast';

const RequestFormModal = () => {
  const { isRequestOpen, selectedProduct, closeRequest, loading } = useRequest();
  const [email, setEmail] = useState('');
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);

  // Handle open/close animations
  useEffect(() => {
    if (isRequestOpen) {
      console.log('RequestFormModal: Mounting modal');
      setIsVisible(true);
      const timer = setTimeout(() => {
        console.log('RequestFormModal: Starting open animation');
        setIsAnimatingIn(true);
      }, 10);
      return () => clearTimeout(timer);
    } else {
      console.log('RequestFormModal: Starting close animation');
      setIsAnimatingIn(false);
      const timer = setTimeout(() => {
        console.log('RequestFormModal: Modal fully closed');
        setIsVisible(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isRequestOpen]);

  // Log form rendering
  useEffect(() => {
    if (isRequestOpen && !loading) {
      console.log('RequestFormModal: Rendering form with fields:', {
        product: selectedProduct?.name,
        size: selectedProduct?.requestedSize,
        email,
      });
    }
  }, [isRequestOpen, loading, selectedProduct, email]);

  if (!isVisible) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      console.log('RequestFormModal: Backdrop clicked, closing modal');
      closeRequest();
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }
    console.log('Request submitted:', {
      email,
      productId: selectedProduct?.id,
      productName: selectedProduct?.name,
      requestedSize: selectedProduct?.requestedSize,
    });
    toast.success(`We'll notify you when ${selectedProduct?.name} in size ${selectedProduct?.requestedSize} is back in stock!`);
    setEmail('');
    closeRequest();
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 bg-opacity-50 z-40 flex items-end justify-end  cursor-pointer"
      onClick={handleBackdropClick}
    >
      {/* [260px] */}
      <div
        className={`bg-white rounded-t-2xl shadow-lg w-full p-4 sm:max-w-sm sm:p-6 h-[350px]  transform transition-all duration-300 ease-in-out border border-gray-300 ${
          isAnimatingIn ? 'translate-y-4 opacity-100' : 'translate-y-full opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-gray-900"></div>
          </div>
        ) : (
          <>
          <section>
              <h2 className="text-[13px] pt-5 pb-1 text-center font-proximanova font-bold uppercase text-black">
              NOTIFY ME WHEN AVAILABLE
              </h2>

              <hr className='border-gray-300 mt-2'/>
              
              <div className='mt-4 flex gap-[18px]'>
                <div className='flex-none no-drag w-18 h-25 object-cover'>
                  <img src={selectedProduct?.images[0]} alt={selectedProduct.name}  className='w-full h-full object-cover no-drag'/>
                </div>

                <div className='flex flex-grow flex-col space-y-[1px] font-roboto'>
                  <h2 className='font-proximanova text-[11px] font-bold uppercase'>{selectedProduct?.name}</h2>

                  <span className='text-[10px] font-bold'>{selectedProduct?.productLine}</span>

                  <p className='font-proximanova font-semibold text-[11px] opacity-70 capitalize'>{selectedProduct?.colors[0]} &bull; <span className='uppercase text-[11px]'>{selectedProduct?.requestedSize} </span></p>

                  <p className='font-proximanova font-semibold text-[11px]'>&#8373;{selectedProduct?.price}</p>

                </div>
              </div>

              <hr className='border-gray-300 mt-4'/>

              <form onSubmit={handleSubmit} acceptCharset='UTF-8'>
                {/* <div className="mb-3">
                  <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
                    Product
                  </label>
                  <input
                    type="text"
                    value={selectedProduct?.name || ''}
                    readOnly
                    className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
                  />
                </div>
                <div className="mb-3">
                  <label className="block text-[12px] font-inter font-semibold text-gray-700 mb-1">
                    Size
                  </label>
                  <input
                    type="text"
                    value={selectedProduct?.requestedSize || ''}
                    readOnly
                    className="w-full px-3 py-2 text-[12px] font-inter border border-gray-300 rounded bg-gray-100"
                  />
                </div> */}
                <div className="flex flex-col mt-4">
                  <label className="block font-proximanova font-semibold text-[12px] ">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-none font-proximanova text-[12px] bg-transparent outline-none border-b opacity-70  border-gray-300 pb-[1px] focus:outline-none"
                    placeholder="bell@gmail.com"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-500 text-white text-[12px] font-inter font-bold py-2 hover:bg-blue-800 transition mt-3 uppercase"
                >
                  Notify Me
                </button>
              </form>
          </section>
            
          </>
        )}
      </div>
    </div>
  );
};

export default RequestFormModal;