import React, { useRef, useState } from 'react';
import { downloadImage } from '../lib/download';

const ROW = 10;
const GAP_ROWS = 2;

const ImageCard = ({ image, size, index }) => {
  const cardRef = useRef(null);
  const [spans, setSpans] = useState(0);
  const [downloading, setDownloading] = useState(false);

  const onLoad = () => setSpans(Math.ceil(cardRef.current.offsetHeight / ROW) + GAP_ROWS);

  const onDownload = async () => {
    setDownloading(true);
    try {
      await downloadImage(image, size);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div
      ref={cardRef}
      className={`img-card ${spans ? 'is-loaded' : ''}`}
      style={{ gridRowEnd: `span ${spans}`, '--i': index }}
    >
      <img src={image.urls.small} alt={image.alt_description || ''} onLoad={onLoad} />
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
