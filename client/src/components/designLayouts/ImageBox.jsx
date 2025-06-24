import React from "react";

const ImageBox = ({ 
  imgSrc, 
  className, 
  draggable = true,
  alt = '', 
  width, 
  height, 
  srcSet, 
  sizes,
  onClick,
  onDragStart,
  onMouseEnter,
  onMouseLeave,
}) => {
  return <img className={className} src={imgSrc} alt={imgSrc} draggable={draggable} onClick={onClick} />
 
  // const props = {
  //   className: `lazyload ${className}`,
  //   'data-src': imgSrc,
  //   alt: alt|| 'image',
  //   draggable,
  //   ...(width && { width }),
  //   ...(height && { height }),
  //   onClick,
  //   onDragStart,
  //   onMouseEnter,
  //   onMouseLeave
  // };
  
  // return <img {...props} />;
};

export default ImageBox;