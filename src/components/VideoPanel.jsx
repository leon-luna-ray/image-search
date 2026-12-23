import React, { useEffect, useState } from 'react';
import pixabay, { hasPixabayKey } from '../api/pixabay';
import useStoredState from '../lib/useStoredState';
import { VIDEO_SIZES } from '../lib/video';
import Panel from './Panel';
import SearchBar from './SearchBar';
import VideoList from './VideoList';

const COUNT = 12;
// Pixabay's video API has no orientation filter, so fetch extra and filter here
const FETCH_COUNT = 60;

const ORIENTATIONS = [
  { label: 'Any orientation', value: '' },
  { label: 'Horizontal', value: 'landscape' },
  { label: 'Vertical', value: 'portrait' },
];

const matchesOrientation = (orientation) => (video) => {
  const { width, height } = video.videos.tiny;
  if (orientation === 'landscape') return width > height;
  if (orientation === 'portrait') return height > width;
  return true;
};

const errorMessage = (err) => {
  if (err.response?.status === 429) return 'Pixabay rate limit reached, try again in a minute.';
  if (err.response?.status === 400) return 'Pixabay rejected the request. Check VITE_APP_PIXABAY_API_KEY in .env.';
  return err.message;
};

const VideoPanel = () => {
  const [videos, setVideos] = useState([]);
  const [query, setQuery] = useState('');
  const [size, setSize] = useStoredState('videos.size', 'medium');
  const [orientation, setOrientation] = useStoredState('videos.orientation', '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(hasPixabayKey ? null : 'Add VITE_APP_PIXABAY_API_KEY to .env to load videos.');

  const fetchVideos = async (term, nextOrientation) => {
    if (!hasPixabayKey) return;
    setQuery(term);
    setLoading(true);
    setError(null);
    try {
      const params = {
        q: term || undefined,
        page: term ? 1 : Math.ceil(Math.random() * 8),
        per_page: FETCH_COUNT,
        safesearch: true,
      };
      const res = await pixabay.get('/videos/', { params });
      setVideos(res.data.hits.filter(matchesOrientation(nextOrientation)).slice(0, COUNT));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const loadRandom = () => {
    fetchVideos('', orientation);
  };

  const search = (term) => fetchVideos(term.trim(), orientation);

  const onOrientationChange = (e) => {
    setOrientation(e.target.value);
    fetchVideos(query, e.target.value);
  };

  useEffect(loadRandom, []);

  return (
    <Panel
      title={query ? `Videos: “${query}”` : 'Videos'}
      color='lilac'
      storageKey='videos.open'
      badge={videos.length || null}
    >
      <div className='controls'>
        <SearchBar onSubmit={search} placeholder='Search Pixabay…' />
        <select className='field' value={orientation} onChange={onOrientationChange}>
          {ORIENTATIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select className='field' value={size} onChange={(e) => setSize(e.target.value)}>
          {VIDEO_SIZES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <button type='button' className='btn btn--yellow' onClick={loadRandom} disabled={loading || !hasPixabayKey}>
          <i className={`${loading ? 'spinner loading' : 'random'} icon`} />
          Shuffle
        </button>
      </div>
      {error && <div className='alert'>{error}</div>}
      <VideoList videos={videos} size={size} />
      <p className='panel-note'>
        Videos provided by{' '}
        <a href='https://pixabay.com' target='_blank' rel='noreferrer'>
          Pixabay
        </a>
      </p>
    </Panel>
  );
};

export default VideoPanel;
