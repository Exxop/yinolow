// import React, { useEffect, useRef } from 'react';
// import { useModal } from '../lib/hooks/useModal';
// // import { useModal } from '../context/ModalContextttt';


// const BottomSheet = ({ children }) => {
//   const { sheetOpen, closeSheet, loading, selectedProduct } = useModal();
//   const contentRef = useRef(null);

//   useEffect(() => {
//     if (selectedProduct && contentRef.current && !loading) {
//       contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
//     }
//   }, [selectedProduct?.id, loading]);

//   if (!sheetOpen) return null;

//   return (
//     <div className="fixed inset-0 z-[1000]">
//       {/* Backdrop */}
//       <div
//         className={`fixed inset-0 bg-black/60 transition-opacity duration-500 ease-in-out ${
//           sheetOpen ? 'opacity-100' : 'opacity-0'
//         }`}
//         onClick={closeSheet}
//         aria-hidden="true"
//       />

//       {/* Sheet */}
//       <div
//         ref={contentRef}
//         className={`
//           fixed inset-x-0 bottom-0
//           max-h-[90vh] overflow-y-auto
//           bg-white rounded-t-2xl lg:rounded-none 
//           transform transition-transform duration-500 ease-in-out scrollbar-hide

//           ${sheetOpen ? 'translate-y-0' : 'translate-y-[calc(100%+30px)]'}
//         `}
//       >
//         <div className=" min-h-[80vh]" onClick={(e) => e.stopPropagation()}>
//           {/* <div className="mx-auto w-12 h-1.5 bg-gray-300 rounded-full mb-4 lg:hidden" /> */}
//           {loading ? (
//             <div className="min-h-[80vh] flex justify-center items-center">
//               <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
//             </div>
//           ) : selectedProduct ? (
//             <div className="min-h-[80vh]">{children}</div>
//           ) : (
//             <div className="p-4 text-center text-red-500">Error: No product selected</div>
//           )}
//           <div className="h-4" />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BottomSheet;


// src/components/BottomSheet.jsx
import React, { useState, useEffect, useRef } from 'react';
import { useModal } from '../lib/hooks/useModal';

const BottomSheet = ({ children }) => {
  const { sheetOpen, closeSheet, loading, selectedProduct } = useModal();
  const contentRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);

  // Handle open/close animations
  useEffect(() => {
    if (sheetOpen) {
      console.log('BottomSheet: Mounting sheet');
      setIsVisible(true);
      const timer = setTimeout(() => {
        console.log('BottomSheet: Starting open animation');
        setIsAnimatingIn(true);
      }, 10);
      return () => clearTimeout(timer);
    } else {
      console.log('BottomSheet: Starting close animation');
      setIsAnimatingIn(false);
      const timer = setTimeout(() => {
        console.log('BottomSheet: Sheet fully closed');
        setIsVisible(false);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [sheetOpen]);

  // Scroll to top when product changes
  useEffect(() => {
    if (selectedProduct && contentRef.current && !loading) {
      console.log('BottomSheet: Scrolling to top for product:', selectedProduct.id);
      contentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [selectedProduct?.id, loading]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[1000]">
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 transition-opacity duration-500 ease-in-out ${
          isAnimatingIn ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => {
          console.log('BottomSheet: Backdrop clicked, closing sheet');
          closeSheet();
        }}
        aria-hidden="true"
      />

      {/* Sheet */}
      <div
        ref={contentRef}
        className={`
          fixed inset-x-0 bottom-0
          h-[90vh] max-h-[90vh] overflow-y-auto
          bg-white rounded-t-2xl lg:rounded-none
          transform transition-transform duration-500 ease-in-out scrollbar-hide
          ${isAnimatingIn ? 'translate-y-0' : 'translate-y-[calc(100%+30px)]'}
        `}
      >
        <div className="h-full" onClick={(e) => e.stopPropagation()}>
          {/* <div className="mx-auto w-12 h-1.5 bg-gray-300 rounded-full mb-4 lg:hidden" /> */}
          {loading ? (
            <div className="h-full flex justify-center items-center">
              <div className="w-8 h-8 border-4 border-t-transparent border-black rounded-full animate-spin"></div>
            </div>
          ) : selectedProduct ? (
            <div className="h-full">{children}</div>
          ) : (
            <div className="h-full flex justify-center items-center text-red-500">
              Error: No product selected
            </div>
          )}
          <div className="h-4" />
        </div>
      </div>
    </div>
  );
};

export default BottomSheet;
