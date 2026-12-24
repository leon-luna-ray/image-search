import React, { useState } from 'react';
import { downloadImage } from '@/lib/download';
import Icon from '@/components/Icon';

// Unsplash API guidelines require these tags on attribution links
const REFERRAL = '?utm_source=placeholdr&utm_medium=referral';

const ImageCard = ({ image, size, index }) => {
  const [loaded, setLoaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [failed, setFailed] = useState(false);

  const onDownload = async () => {
    setDownloading(true);
    setFailed(false);
    try {
      await downloadImage(image, size);
    } catch {
      setFailed(true);
    } finally {
      setDownloading(false);
    }
  };

  const label = failed ? 'Failed, retry' : 'Download';

  return (
    <div className={`img-card ${loaded ? 'is-loaded' : ''}`} style={{ '--i': index }}>
      <img
        src={image.urls.small}
        loading='lazy'
        alt={image.alt_description || ''}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        onLoad={() => setLoaded(true)}
      />
      <button
        type='button'
        className={`img-scrim ${downloading || failed ? 'is-active' : ''}`}
        onClick={onDownload}
        disabled={downloading}
        aria-label={failed ? 'Download failed, retry' : 'Download image'}
      >
        <span className='img-scrim-label'>
          <Icon name={downloading ? 'spinner' : 'download'} spin={downloading} />
          {downloading ? 'Saving…' : label}
        </span>
      </button>
      <div className='img-card-overlay'>
        <a className='img-credit' href={`${image.user.links.html}${REFERRAL}`} target='_blank' rel='noreferrer'>
          {image.user.name}
        </a>
        <a className='img-credit img-credit--source' href={`https://unsplash.com/${REFERRAL}`} target='_blank' rel='noreferrer'>
          Unsplash
        </a>
      </div>
    </div>
  );
};

export default ImageCard;
