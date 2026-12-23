import React from 'react';
import ImageCard from './ImageCard';
import './ImageList.css';

const ImageList = ({ images, size }) => (
  <div className='img-list'>
    {images.map((image) => (
      <ImageCard key={image.id} image={image} size={size} />
    ))}
  </div>
);

export default ImageList;
