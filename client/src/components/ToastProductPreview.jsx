import React, { useEffect, useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import { FaCheckCircle } from "react-icons/fa";
import { IoIosCheckmarkCircle } from "react-icons/io";

const ToastProductPreview = ({ image, name, size, color, t }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 10); // short delay to trigger entrance
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`
        transition-all duration-500 ease-in-out transform
        ${mounted && t.visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'}
        flex items-center gap-2 py-1.5 md:py-2 pl-1.5 pr-4 bg-white border-1 border-gray-300 shadow-sm w-[325px] md:w-[360px]
      `}
    >
      <img
        src={image}
        alt={name}
        className="h-10 md:w-10 md:h-12 object-center border-2 border-gray-200"
      />
      <div className="flex-1 break-words">
        <h3 className="pt-1 text-[9.5px] md:text-[11px] font-roboto tracking-wide">Added To Bag</h3>
        <p className="text-[9.5px] md:text-[10.5px] mt-1 font-proximanova font-bold capitalize opacity-80">
          {name} - {color} - {size}
        </p>
      </div>
      <div className="w-5">
        <FaCheckCircle  className='w-4.5 h-4 md:w-5 md:h-5'/>
      </div>
    </div>
  );
};

export default ToastProductPreview;


// import React, { useEffect, useState } from 'react';
// import { motion } from 'framer-motion';
// import { FaPlus } from 'react-icons/fa';

// const ToastProductPreview = ({ image, name, size, color }) => {
//   const [visible, setVisible] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => setVisible(false), 2600); // Delay to allow exit animation
//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     visible && (
//       <motion.div
//         initial={{ opacity: 0, y: 50 }}
//         animate={{ opacity: 1, y: 0 }}
//         exit={{ opacity: 0, y: 50 }}
//         transition={{ duration: 0.4, ease: 'easeOut' }}
//         className="flex items-center gap-2 p-2 bg-white border border-gray-200 shadow-md rounded-lg w-[420px]"
//       >
//         <img
//           src={image}
//           alt={name}
//           className="w-14 h-14 object-cover rounded border-2 border-gray-200"
//         />
//         <div className="flex-1 break-words">
//           <h3 className="pt-1 text-[14px]">Added To Bag</h3>
//           <p className="text-sm mt-1 font-semibold text-gray-900 capitalize">
//             {name} - {color} - {size}
//           </p>
//         </div>
//         <div className="w-8">
//           <FaPlus />
//         </div>
//       </motion.div>
//     )
//   );
// };

// export default ToastProductPreview;



