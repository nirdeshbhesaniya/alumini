import React, { useState, useRef, useEffect } from 'react';

// Search Icon SVG
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

// Filter Icon SVG
const FilterIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z" />
  </svg>
);

// Chevron Down Icon SVG
const ChevronDownIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

// X Icon SVG
const XIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

// Dropdown Component
const Dropdown = ({ options, selected, onSelect, placeholder = "Select...", multiple = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (value) => {
    if (multiple) {
      const newSelected = selected.includes(value)
        ? selected.filter(item => item !== value)
        : [...selected, value];
      onSelect(newSelected);
    } else {
      onSelect(value);
      setIsOpen(false);
    }
  };

  const displayValue = () => {
    if (multiple) {
      return selected.length > 0 ? `${selected.length} selected` : placeholder;
    }
    return selected ? options.find(opt => opt.value === selected)?.label || placeholder : placeholder;
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-2 text-left bg-white border border-gray-300 rounded-lg hover:border-blue-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 flex items-center justify-between"
      >
        <span className={`text-sm ${!selected || (multiple && selected.length === 0) ? 'text-gray-500' : 'text-gray-900'}`}>
          {displayValue()}
        </span>
        <ChevronDownIcon />
      </button>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
          {options.map((option) => {
            const isSelected = multiple
              ? selected.includes(option.value)
              : selected === option.value;

            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleSelect(option.value)}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-50 flex items-center justify-between ${isSelected ? 'bg-blue-50 text-blue-700' : 'text-gray-900'
                  }`}
              >
                <span>{option.label}</span>
                {multiple && isSelected && (
                  <div className="w-4 h-4 bg-blue-600 text-white rounded-sm flex items-center justify-center">
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

// Alumni Search & Filter Component
const AlumniSearchFilter = ({ onFilterChange, className = "" }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    batch: '',
    company: [],
    location: '',
    industry: []
  });

  const batchOptions = [
    { value: '2020', label: '2020' },
    { value: '2021', label: '2021' },
    { value: '2022', label: '2022' },
    { value: '2023', label: '2023' },
    { value: '2024', label: '2024' }
  ];

  const companyOptions = [
    { value: 'google', label: 'Google' },
    { value: 'microsoft', label: 'Microsoft' },
    { value: 'apple', label: 'Apple' },
    { value: 'amazon', label: 'Amazon' },
    { value: 'meta', label: 'Meta' },
    { value: 'netflix', label: 'Netflix' },
    { value: 'tesla', label: 'Tesla' },
    { value: 'uber', label: 'Uber' }
  ];

  const locationOptions = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'canada', label: 'Canada' },
    { value: 'india', label: 'India' },
    { value: 'germany', label: 'Germany' },
    { value: 'australia', label: 'Australia' }
  ];

  const industryOptions = [
    { value: 'technology', label: 'Technology' },
    { value: 'finance', label: 'Finance' },
    { value: 'healthcare', label: 'Healthcare' },
    { value: 'education', label: 'Education' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'startups', label: 'Startups' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange?.({ searchTerm, ...newFilters });
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    onFilterChange?.({ ...filters, searchTerm: value });
  };

  const clearAllFilters = () => {
    const clearedFilters = {
      batch: '',
      company: [],
      location: '',
      industry: []
    };
    setFilters(clearedFilters);
    setSearchTerm('');
    onFilterChange?.({ searchTerm: '', ...clearedFilters });
  };

  const activeFiltersCount = Object.values(filters).reduce((count, value) => {
    if (Array.isArray(value)) return count + value.length;
    return count + (value ? 1 : 0);
  }, 0);

  return (
    <div className={`bg-white rounded-2xl shadow-lg border border-gray-100 p-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <FilterIcon />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Alumni Search</h3>
            <p className="text-sm text-gray-500">Find alumni by criteria</p>
          </div>
        </div>

        {activeFiltersCount > 0 && (
          <button
            onClick={clearAllFilters}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
          >
            <XIcon />
            <span>Clear ({activeFiltersCount})</span>
          </button>
        )}
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <SearchIcon />
        </div>
        <input
          type="text"
          placeholder="Search alumni by name, skills, or position..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white"
        />
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Graduation Batch
          </label>
          <Dropdown
            options={batchOptions}
            selected={filters.batch}
            onSelect={(value) => handleFilterChange('batch', value)}
            placeholder="Select batch"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Location
          </label>
          <Dropdown
            options={locationOptions}
            selected={filters.location}
            onSelect={(value) => handleFilterChange('location', value)}
            placeholder="Select location"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Companies
          </label>
          <Dropdown
            options={companyOptions}
            selected={filters.company}
            onSelect={(value) => handleFilterChange('company', value)}
            placeholder="Select companies"
            multiple={true}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Industries
          </label>
          <Dropdown
            options={industryOptions}
            selected={filters.industry}
            onSelect={(value) => handleFilterChange('industry', value)}
            placeholder="Select industries"
            multiple={true}
          />
        </div>
      </div>

      {/* Active Filters Display */}
      {(searchTerm || activeFiltersCount > 0) && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-sm font-semibold text-gray-700 mb-3">Active Filters:</p>
          <div className="flex flex-wrap gap-2">
            {searchTerm && (
              <span className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                <span>Search: "{searchTerm}"</span>
                <button onClick={() => handleSearchChange('')}>
                  <XIcon />
                </button>
              </span>
            )}
            {filters.batch && (
              <span className="inline-flex items-center space-x-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                <span>Batch: {filters.batch}</span>
                <button onClick={() => handleFilterChange('batch', '')}>
                  <XIcon />
                </button>
              </span>
            )}
            {filters.location && (
              <span className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                <span>Location: {locationOptions.find(l => l.value === filters.location)?.label}</span>
                <button onClick={() => handleFilterChange('location', '')}>
                  <XIcon />
                </button>
              </span>
            )}
            {filters.company.map(company => (
              <span key={company} className="inline-flex items-center space-x-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                <span>{companyOptions.find(c => c.value === company)?.label}</span>
                <button onClick={() => handleFilterChange('company', filters.company.filter(c => c !== company))}>
                  <XIcon />
                </button>
              </span>
            ))}
            {filters.industry.map(industry => (
              <span key={industry} className="inline-flex items-center space-x-2 px-3 py-1 bg-pink-100 text-pink-800 rounded-full text-sm">
                <span>{industryOptions.find(i => i.value === industry)?.label}</span>
                <button onClick={() => handleFilterChange('industry', filters.industry.filter(i => i !== industry))}>
                  <XIcon />
                </button>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumniSearchFilter;