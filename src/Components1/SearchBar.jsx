import React from 'react';
import './SearchBar.css';

function SearchBar({ onSearch }) {
  const handleInputChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search jobs by title or company..."
        onChange={handleInputChange}
      />
    </div>
  );
}

export default SearchBar;
