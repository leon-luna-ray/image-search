import React, { useState } from 'react';
import Icon from '@/components/Icon';

const SearchBar = ({ onSubmit }) => {
  const [term, setTerm] = useState('');

  const onFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(term);
  };

  return (
    <form className='search' role='search' onSubmit={onFormSubmit}>
      <Icon name='search' />
      <input
        className='field'
        type='search'
        aria-label='Search Unsplash'
        placeholder='Search Unsplash…'
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
    </form>
  );
};

export default SearchBar;
