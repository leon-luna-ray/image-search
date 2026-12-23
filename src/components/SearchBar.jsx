import React, { useState } from 'react';

const SearchBar = ({ onSubmit, placeholder = 'Search Unsplash…' }) => {
  const [term, setTerm] = useState('');

  const onFormSubmit = (e) => {
    e.preventDefault();
    onSubmit(term);
  };

  return (
    <form className='search' onSubmit={onFormSubmit}>
      <i className='search icon' />
      <input
        className='field'
        type='text'
        placeholder={placeholder}
        value={term}
        onChange={(e) => setTerm(e.target.value)}
      />
    </form>
  );
};

export default SearchBar;
