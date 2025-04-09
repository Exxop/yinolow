import React from "react";

const ImageBox = ({ imgSrc, className, draggable = true }) => {
  return <img className={className} src={imgSrc} alt={imgSrc} draggable={draggable} />
};

export default ImageBox;