import React, { useState } from 'react';
import { downloadImage } from '../lib/download';

const ImageCard = ({ image, size, index }) => {
  const [loaded, setLoaded] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const onDownload = async () => {
    setDownloading(true);
    try {
      await downloadImage(image, size);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className={`img-card ${loaded ? 'is-loaded' : ''}`} style={{ '--i': index }}>
      <img
        src={image.urls.small}
        alt={image.alt_description || ''}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        onLoad={() => setLoaded(true)}
      />
      <button
        type='button'
        className={`img-scrim ${downloading ? 'is-active' : ''}`}
        onClick={onDownload}
        disabled={downloading}
        aria-label='Download image'
      >
        <span className='img-scrim-label'>
          <i className={`${downloading ? 'spinner loading' : 'download'} icon`} />
          {downloading ? 'Saving…' : 'Download'}
        </span>
      </button>
      <div className='img-card-overlay'>
        <a className='img-credit' href={image.user.links.html} target='_blank' rel='noreferrer'>
          {image.user.name}
        </a>
      </div>
    </div>
  );
};

export default ImageCard;
