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
    if (downloading) return;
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

  const alt = image.alt_description || `Photo by ${image.user.name}`;
  const label = failed ? 'Failed, retry' : 'Download';
  const action = failed ? 'Download failed, retry' : 'Download';

  return (
    <div className={`img-card ${loaded ? 'is-loaded' : ''}`} style={{ '--i': index }}>
      <img
        src={image.urls.small}
        loading='lazy'
        alt={alt}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
      />
      <button
        type='button'
        className={`img-scrim ${downloading || failed ? 'is-active' : ''}`}
        onClick={onDownload}
        aria-disabled={downloading}
        aria-label={`${downloading ? 'Saving…' : action}: ${alt}`}
      >
        <span className='img-scrim-label'>
          <Icon name={downloading ? 'spinner' : 'download'} spin={downloading} />
          {downloading ? 'Saving…' : label}
        </span>
      </button>
      <span className='sr-only' role='status'>{failed && 'Download failed'}</span>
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
