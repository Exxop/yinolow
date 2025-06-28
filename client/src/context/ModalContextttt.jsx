// import React, { createContext, useState, useCallback } from 'react';

// const ModalContext = createContext();

// export const ModalProvider = ({ children }) => {
//   const [sheetOpen, setSheetOpen] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const openSheet = useCallback((product) => {
//     console.log('ModalContext: openSheet called with product:', product?.id, product?.name, product);
//     if (!product || !product.id) {
//       console.error('ModalContext: Invalid product passed to openSheet:', product);
//       return;
//     }
//     console.log('ModalContext: Setting sheetOpen to true, loading to true');
//     setLoading(true);
//     setSelectedProduct({ ...product });
//     setSheetOpen(true);
//     const timer = setTimeout(() => {
//       console.log('ModalContext: Loading complete for product:', product.id, product.name);
//       setLoading(false);
//     }, 300);
//     return () => clearTimeout(timer);
//   }, []);

//   const closeSheet = useCallback(() => {
//     console.log('ModalContext: Closing sheet');
//     setSheetOpen(false);
//     setLoading(false);
//     setTimeout(() => {
//       console.log('ModalContext: Clearing selectedProduct');
//       setSelectedProduct(null);
//     }, 300);
//   }, []);

//   console.log('ModalContext: Current state:', { sheetOpen, loading, selectedProductId: selectedProduct?.id });

//   return (
//     <ModalContext.Provider value={{ sheetOpen, selectedProduct, openSheet, closeSheet, loading }}>
//       {children}
//     </ModalContext.Provider>
//   );
// };

// // export const useModal = () => {
// //   const context = useContext(ModalContext);
// //   if (!context) throw new Error('useModal must be used within a ModalProvider');
// //   console.log('useModal: Providing context with openSheet:', !!context.openSheet);
// //   return context;
// // };

// export default ModalContext;