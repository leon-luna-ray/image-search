import React, { useRef, useState } from 'react';
import { downloadVideo, formatDuration, pickFile, posterUrl, previewFile, userUrl } from '../lib/video';

const VideoCard = ({ video, size }) => {
  const videoRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [copied, setCopied] = useState(false);

  const play = () => videoRef.current.play().catch(() => {});

  const pause = () => videoRef.current.pause();

  const onCopy = async () => {
    await navigator.clipboard.writeText(pickFile(video, size).url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const onDownload = async () => {
    setDownloading(true);
    try {
      await downloadVideo(video, size);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className='vid-card' onMouseEnter={play} onMouseLeave={pause}>
      <video
        ref={videoRef}
        src={previewFile(video).url}
        poster={posterUrl(video)}
        style={{ aspectRatio: `${previewFile(video).width} / ${previewFile(video).height}` }}
        muted
        loop
        playsInline
        preload='none'
      />
      <span className='vid-duration'>{formatDuration(video.duration)}</span>
      <div className='vid-bar'>
        <a className='img-credit' href={userUrl(video)} target='_blank' rel='noreferrer'>
          {video.user}
        </a>
        <div className='vid-actions'>
          <button type='button' className='btn btn--icon btn--small' onClick={onCopy} title='Copy video URL'>
            <i className={`${copied ? 'check' : 'linkify'} icon`} />
          </button>
          <button
            type='button'
            className='btn btn--icon btn--small btn--yellow'
            onClick={onDownload}
            disabled={downloading}
            title='Download video'
          >
            <i className={`${downloading ? 'spinner loading' : 'download'} icon`} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;
