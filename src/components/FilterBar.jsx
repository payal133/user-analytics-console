import React from 'react';

const FilterBar = ({ label, options, value, onChange }) => {
  return (
    <div className="flex flex-col mb-4">
      <label className="text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-4 py-3 text-base border-2 border-gray-300 rounded-lg bg-white dark:bg-gray-800 cursor-pointer transition-all duration-300 focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10"
      >
        <option value="">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FilterBar;
