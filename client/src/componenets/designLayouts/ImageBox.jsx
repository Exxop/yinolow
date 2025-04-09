import React from "react";

const ImageBox = ({ imgSrc, className }) => {
  return <img className={className} src={imgSrc} alt={imgSrc} />
};

export default ImageBox;