import React, { useEffect, useState } from 'react';
import unsplash from '@/api/unsplash';
import { SIZES } from '@/lib/download';
import useStoredState from '@/lib/useStoredState';
import Icon from '@/components/Icon';
import ImageList from '@/components/ImageList';
import Panel from '@/components/Panel';
import SearchBar from '@/components/SearchBar';

const COUNT = 24;

const ERRORS = {
  403: 'Unsplash rate limit reached, try again later.',
  429: 'Too many requests, try again in a minute.',
};

const ORIENTATIONS = [
  { label: 'Any orientation', value: '' },
  { label: 'Horizontal', value: 'landscape' },
  { label: 'Vertical', value: 'portrait' },
  { label: 'Square', value: 'squarish' },
];

const ImagePanel = () => {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState('');
  const [size, setSize] = useStoredState('images.size', 1280);
  const [orientation, setOrientation] = useStoredState('images.orientation', '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async (request) => {
    setLoading(true);
    setError(null);
    try {
      setImages(await request());
    } catch (err) {
      setError(ERRORS[err.response?.status] || err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchImages = (term, nextOrientation) => {
    setQuery(term);
    const params = { orientation: nextOrientation || undefined };
    load(() =>
      term
        ? unsplash.get('/search/photos', { params: { ...params, query: term, per_page: COUNT } }).then((res) => res.data.results)
        : unsplash.get('/photos/random', { params: { ...params, count: COUNT } }).then((res) => res.data)
    );
  };

  const loadRandom = () => fetchImages('', orientation);

  const onShuffle = () => {
    if (!loading) loadRandom();
  };

  const resultStatus = images.length ? `${images.length} images loaded` : 'No images found';
  const status = loading ? 'Loading images' : resultStatus;

  const search = (term) => fetchImages(term.trim(), orientation);

  const onOrientationChange = (e) => {
    setOrientation(e.target.value);
    fetchImages(query, e.target.value);
  };

  useEffect(loadRandom, []);

  return (
    <Panel
      title={query ? `Images: “${query}”` : 'Images'}
      color='cyan'
      storageKey='images.open'
      badge={images.length || null}
    >
      <div className='controls'>
        <SearchBar onSubmit={search} />
        <select className='field' value={orientation} onChange={onOrientationChange} aria-label='Orientation'>
          {ORIENTATIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <select
          className='field'
          value={size}
          onChange={(e) => setSize(e.target.value === 'full' ? 'full' : Number(e.target.value))}
          aria-label='Download size'
        >
          {SIZES.map((s) => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
        <button type='button' className='btn btn--yellow' onClick={onShuffle} aria-disabled={loading} title='Shuffle'>
          <Icon name={loading ? 'spinner' : 'random'} spin={loading} />
          <span className='btn-label'>Shuffle</span>
        </button>
      </div>
      <span className='sr-only' role='status'>{error ? '' : status}</span>
      {error && <div className='alert' role='alert'>{error}</div>}
      <ImageList images={images} size={size} loading={loading} />
    </Panel>
  );
};

export default ImagePanel;
