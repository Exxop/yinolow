// 


// toastHelpers.js
import toast from 'react-hot-toast';
import ToastProductPreview from '../../componenets/ToastProductPreview';

export const showProductAddedToast = ({ image, name, size, color }) => {
  toast.custom((t) => (
    <ToastProductPreview
      image={image}
      name={name}
      size={size}
      color={color}
      t={t}
    />
  ), {
    position: 'bottom-center',
    duration: 2000,
  });
};
