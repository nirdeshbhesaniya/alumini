import React, { useState, useRef, useEffect } from 'react';

// Search Icon SVG
const SearchIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

// Calendar Icon SVG
const CalendarIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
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

// Event Search & Filter Component
const EventSearchFilter = ({ onFilterChange, className = "" }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    dateRange: '',
    eventType: [],
    status: '',
    location: ''
  });

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'quarter', label: 'Next Quarter' },
    { value: 'year', label: 'This Year' }
  ];

  const eventTypeOptions = [
    { value: 'networking', label: 'Networking' },
    { value: 'workshop', label: 'Workshop' },
    { value: 'reunion', label: 'Reunion' },
    { value: 'career', label: 'Career Fair' },
    { value: 'webinar', label: 'Webinar' },
    { value: 'gala', label: 'Gala' },
    { value: 'conference', label: 'Conference' },
    { value: 'sports', label: 'Sports' }
  ];

  const statusOptions = [
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'ongoing', label: 'Ongoing' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  const locationOptions = [
    { value: 'virtual', label: 'Virtual' },
    { value: 'campus', label: 'On Campus' },
    { value: 'local', label: 'Local Area' },
    { value: 'national', label: 'National' },
    { value: 'international', label: 'International' }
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
      dateRange: '',
      eventType: [],
      status: '',
      location: ''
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
          <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
            <CalendarIcon />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Event Search</h3>
            <p className="text-sm text-gray-500">Find events by criteria</p>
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
          placeholder="Search events by title, description, or organizer..."
          value={searchTerm}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-gray-50 focus:bg-white"
        />
      </div>

      {/* Quick Filters */}
      <div className="mb-6">
        <p className="text-sm font-semibold text-gray-700 mb-3">Quick Filters:</p>
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'dateRange', value: 'week', label: 'This Week' },
            { key: 'status', value: 'upcoming', label: 'Upcoming' },
            { key: 'location', value: 'virtual', label: 'Virtual Events' },
            { key: 'eventType', value: ['networking'], label: 'Networking' }
          ].map((quickFilter) => (
            <button
              key={quickFilter.label}
              onClick={() => handleFilterChange(quickFilter.key, quickFilter.value)}
              className="px-4 py-2 bg-gray-100 hover:bg-blue-100 text-sm font-medium text-gray-700 hover:text-blue-700 rounded-lg transition-colors duration-200"
            >
              {quickFilter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Date Range
          </label>
          <Dropdown
            options={dateRangeOptions}
            selected={filters.dateRange}
            onSelect={(value) => handleFilterChange('dateRange', value)}
            placeholder="Select date range"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Status
          </label>
          <Dropdown
            options={statusOptions}
            selected={filters.status}
            onSelect={(value) => handleFilterChange('status', value)}
            placeholder="Select status"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Event Types
          </label>
          <Dropdown
            options={eventTypeOptions}
            selected={filters.eventType}
            onSelect={(value) => handleFilterChange('eventType', value)}
            placeholder="Select event types"
            multiple={true}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Location Type
          </label>
          <Dropdown
            options={locationOptions}
            selected={filters.location}
            onSelect={(value) => handleFilterChange('location', value)}
            placeholder="Select location type"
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
            {filters.dateRange && (
              <span className="inline-flex items-center space-x-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                <span>Date: {dateRangeOptions.find(d => d.value === filters.dateRange)?.label}</span>
                <button onClick={() => handleFilterChange('dateRange', '')}>
                  <XIcon />
                </button>
              </span>
            )}
            {filters.status && (
              <span className="inline-flex items-center space-x-2 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                <span>Status: {statusOptions.find(s => s.value === filters.status)?.label}</span>
                <button onClick={() => handleFilterChange('status', '')}>
                  <XIcon />
                </button>
              </span>
            )}
            {filters.location && (
              <span className="inline-flex items-center space-x-2 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
                <span>Location: {locationOptions.find(l => l.value === filters.location)?.label}</span>
                <button onClick={() => handleFilterChange('location', '')}>
                  <XIcon />
                </button>
              </span>
            )}
            {filters.eventType.map(type => (
              <span key={type} className="inline-flex items-center space-x-2 px-3 py-1 bg-pink-100 text-pink-800 rounded-full text-sm">
                <span>{eventTypeOptions.find(t => t.value === type)?.label}</span>
                <button onClick={() => handleFilterChange('eventType', filters.eventType.filter(t => t !== type))}>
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

export default EventSearchFilter;