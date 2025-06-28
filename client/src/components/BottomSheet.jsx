

// import React, { Fragment, useEffect, useRef } from 'react';
// import { Dialog, Transition } from '@headlessui/react';
// import { useModal } from '../context/ModalContext';

// const BottomSheet = ({ children }) => {
//   const { sheetOpen, closeSheet, loading, selectedProduct } = useModal();
//   const contentRef = useRef(null);

//   // Scroll to top when product changes
//   useEffect(() => {
//     if (selectedProduct && contentRef.current && !loading) {
//       console.log('Scrolling to top for product:', selectedProduct.id, selectedProduct.name);
//       contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   }, [selectedProduct?.id, loading]);

//   // Debug rendering
//   useEffect(() => {
//     console.log('BottomSheet rendering:', { sheetOpen, loading, selectedProductId: selectedProduct?.id });
//   }, [sheetOpen, loading, selectedProduct?.id]);

//   if (!sheetOpen) {
//     console.log('BottomSheet: Not rendering, sheetOpen is false');
//     return null;
//   }

//   return (
//     <Transition show={sheetOpen} as={Fragment}>
//       <Dialog onClose={closeSheet} className="relative z-[1000]">
//         {/* Backdrop */}
//         <Transition.Child
//           as={Fragment}
//           enter="ease-out duration-800"
//           enterFrom="opacity-50"
//           enterTo="opacity-100"
//           leave="ease-in duration-200"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <div
//             className="fixed inset-0 bg-black/60"
//             aria-hidden="true"
//             onClick={closeSheet}
//           />
//         </Transition.Child>

//         {/* Sheet */}
//         <Transition.Child
//           as={Fragment}
//           enter="ease-out duration-400"
//           enterFrom="translate-y-full"
//           enterTo="translate-y-0"
//           leave="ease-in duration-300"
//           leaveFrom="translate-y-0"
//           leaveTo="translate-y-full"
//         >
//           <div
//             ref={contentRef}
//             className="fixed inset-x-0 bottom-0 max-h-[90vh] overflow-y-auto bg-white rounded-t-2xl lg:rounded-none lg:max-w-md lg:mx-auto lg:mt-16 will-change-transform"
//             style={{ transform: 'translate3d(0, 0, 0)' }} // Force GPU acceleration
//           >
//             <div className="p-4 min-h-[80vh]" onClick={(e) => e.stopPropagation()}>
//               <div className="mx-auto w-12 h-1.5 bg-gray-300 rounded-full mb-4 lg:hidden" />
//               {loading ? (
//                 <div className="min-h-[80vh] flex justify-center items-center">
//                   <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
//                 </div>
//               ) : selectedProduct ? (
//                 <div className="min-h-[80vh]">{children}</div>
//               ) : (
//                 <div className="p-4 text-center text-red-500">Error: No product selected</div>
//               )}
//               <div className="h-4" />
//             </div>
//           </div>
//         </Transition.Child>
//       </Dialog>
//     </Transition>
//   );
// };

// export default BottomSheet;


import React, { useEffect, useRef } from 'react';
import { useModal } from '../lib/hooks/useModal';
// import { useModal } from '../context/ModalContextttt';


const BottomSheet = ({ children }) => {
  const { sheetOpen, closeSheet, loading, selectedProduct } = useModal();
  const contentRef = useRef(null);

  useEffect(() => {
    if (selectedProduct && contentRef.current && !loading) {
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProduct?.id, loading]);

  if (!sheetOpen) return null;

  return (
    <div className="fixed inset-0 z-[1000]">
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 transition-opacity duration-500 ease-in-out ${
          sheetOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={closeSheet}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={contentRef}
        className={`
          fixed inset-x-0 bottom-0
          max-h-[90vh] overflow-y-auto
          bg-white rounded-t-2xl lg:rounded-none lg:max-w-md lg:mx-auto lg:mt-16
          transform transition-transform duration-5000 ease-in-out

          ${sheetOpen ? 'translate-y-0' : 'translate-y-[calc(100%+30px)]'}
        `}
      >
        <div className="p-4 min-h-[80vh]" onClick={(e) => e.stopPropagation()}>
          <div className="mx-auto w-12 h-1.5 bg-gray-300 rounded-full mb-4 lg:hidden" />
          {loading ? (
            <div className="min-h-[80vh] flex justify-center items-center">
              <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
            </div>
          ) : selectedProduct ? (
            <div className="min-h-[80vh]">{children}</div>
          ) : (
            <div className="p-4 text-center text-red-500">Error: No product selected</div>
          )}
          <div className="h-4" />
        </div>
      </div>
    </div>
  );
};

export default BottomSheet;

