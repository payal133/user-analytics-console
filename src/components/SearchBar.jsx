import React from 'react';

const SearchBar = ({ value, onChange, placeholder = 'Search...', onEnter }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && onEnter) {
      onEnter();
    }
  };

  return (
    <div className="w-full max-w-md mb-4">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full px-4 py-3 text-base border-2 border-gray-300 rounded-lg transition-all duration-300 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 mt-6"
        aria-label={placeholder}
      />
    </div>
  );
};

export default SearchBar;
