import React from "react";

const ImageBox = ({ imgSrc, className, draggable = true ,alt = '', width, height, srcSet, sizes}) => {
  // return <img className={className} src={imgSrc} alt={imgSrc} draggable={draggable} />
 
  const props = {
    className: `lazyload ${className}`,
    'data-src': imgSrc,
    alt: alt || 'image',
    draggable,
    ...(width && { width }),
    ...(height && { height })
  };
  
  return <img {...props} />;
};

export default ImageBox;