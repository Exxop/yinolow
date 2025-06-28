import { useContext } from 'react';
import { ModalContext } from '../../context/ModalContext';



export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error('useModal must be used within a ModalProvider');
  console.log('useModal: Providing context with openSheet:', !!context.openSheet);
  return context;
};