import React from 'react';
import ImageCard from '@/components/ImageCard';
import '@/components/ImageList.css';

const ImageList = ({ images, size, loading }) => (
  <div className={`img-list ${loading ? 'is-loading' : ''}`}>
    {images.map((image, index) => (
      <ImageCard key={image.id} image={image} size={size} index={index} />
    ))}
  </div>
);

export default ImageList;
