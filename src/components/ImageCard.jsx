import React, { useRef, useState } from 'react';
import { downloadImage } from '../lib/download';

const ROW = 10;
const GAP_ROWS = 2;

const ImageCard = ({ image, size }) => {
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
    <div ref={cardRef} className='img-card' style={{ gridRowEnd: `span ${spans}` }}>
      <img src={image.urls.small} alt={image.alt_description || ''} onLoad={onLoad} />
      <div className='img-card-overlay'>
        <a className='img-credit' href={image.user.links.html} target='_blank' rel='noreferrer'>
          {image.user.name}
        </a>
        <button
          type='button'
          className='btn btn--icon btn--small btn--yellow'
          onClick={onDownload}
          disabled={downloading}
          title='Download'
        >
          <i className={`${downloading ? 'spinner loading' : 'download'} icon`} />
        </button>
      </div>
    </div>
  );
};

export default ImageCard;
