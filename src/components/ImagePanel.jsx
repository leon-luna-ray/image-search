import React, { useEffect, useState } from 'react';
import unsplash from '../api/unsplash';
import { SIZES } from '../lib/download';
import useStoredState from '../lib/useStoredState';
import ImageList from './ImageList';
import SearchBar from './SearchBar';

const COUNT = 24;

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
      setError(err.response?.status === 403 ? 'Unsplash rate limit reached, try again later.' : err.message);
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

  const search = (term) => fetchImages(term.trim(), orientation);

  const onOrientationChange = (e) => {
    setOrientation(e.target.value);
    fetchImages(query, e.target.value);
  };

  useEffect(loadRandom, []);

  return (
    <section className='panel'>
      <header className='panel-header panel-header--cyan'>
        <h2 className='panel-title'>{query ? `Images: “${query}”` : 'Random Images'}</h2>
        {images.length > 0 && <span className='badge'>{images.length}</span>}
      </header>
      <div className='panel-body'>
        <div className='controls'>
          <SearchBar onSubmit={search} />
          <select className='field' value={orientation} onChange={onOrientationChange}>
            {ORIENTATIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <select className='field' value={size} onChange={(e) => setSize(e.target.value === 'full' ? 'full' : Number(e.target.value))}>
            {SIZES.map((s) => (
              <option key={s.value} value={s.value}>{s.label}</option>
            ))}
          </select>
          <button type='button' className='btn btn--yellow' onClick={loadRandom} disabled={loading}>
            <i className={`${loading ? 'spinner loading' : 'random'} icon`} />
            Shuffle
          </button>
        </div>
        {error && <div className='alert'>{error}</div>}
        <ImageList images={images} size={size} />
      </div>
    </section>
  );
};

export default ImagePanel;
