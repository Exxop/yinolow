// import React, { useEffect } from 'react';
// // import ProductDetail from '../../pages/ProductDetail';

// import ModalPortal from '../ModalPortal';


// const ModalOverlay = ({ onClose, children }) => {

//     // Lock background scroll
//     useEffect(() => {
//         const originalOverflow = document.body.style.overflow;
//         document.body.style.overflow = 'hidden';

//         const handleEsc = (e) => {
//             if (e.key === 'Escape') {
//                 onClose();
//             }
//         };

//         window.addEventListener('keydown', handleEsc);

//         return () => {
//             document.body.style.overflow = originalOverflow;
//             window.removeEventListener('keydown', handleEsc);
//         };
//     }, [onClose]);

//   return (
//     <ModalPortal>
//         <div
//             className="fixed inset-0 bg-opacity-1 z-900 w-full overflow-hidden"
//             style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
//             onClick={onClose}
//             role="button"
//             aria-label="Close product detail overlay"
//             tabIndex={0}
//             onKeyDown={(e) => {
//                 if (e.key === 'Enter' || e.key === ' ') {
//                 // handleCloseModal();
//                 onClose();
//                 }
//             }}
//             >
            
//             {/* Content inside the modal */}
//             <div 
//             className='relative mt-16 !rounded-t-[22px] w-full lg:rounded-none overflow-y-auto max-h-[90vh]'
//             onClick={(e) => e.stopPropagation()}
//             >
//                 {children}
//                 <div className='pb-3 h-4'></div>
//             </div>
//         </div>
//     </ ModalPortal >
//   );
// };

// export default ModalOverlay;