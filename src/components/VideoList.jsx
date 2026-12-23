import React from 'react';
import VideoCard from './VideoCard';
import './VideoList.css';

const VideoList = ({ videos, size }) => (
  <div className='vid-list'>
    {videos.map((video) => (
      <VideoCard key={video.id} video={video} size={size} />
    ))}
  </div>
);

export default VideoList;
