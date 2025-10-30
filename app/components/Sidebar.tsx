'use client';

import { useState } from 'react';
import { Search, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Travel } from '../data/travels';

interface SidebarProps {
  travels: Travel[];
  onTravelSelect: (travel: Travel) => void;
  filters: {
    diplomatic: boolean;
    state: boolean;
    personal: boolean;
  };
  onFilterChange: (filter: 'diplomatic' | 'state' | 'personal') => void;
}

export default function Sidebar({ travels, onTravelSelect, filters, onFilterChange }: SidebarProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTravels = travels.filter(travel => {
    const matchesSearch = travel.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         travel.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filters[travel.category];
    return matchesSearch && matchesFilter;
  });

  const sortedTravels = [...filteredTravels].sort((a, b) =>
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );

  return (
    <>
      <div
        className={`fixed left-0 top-0 h-full bg-white shadow-xl transition-transform duration-300 ease-in-out z-20 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: '320px' }}
        role="complementary"
        aria-label="Sidebar navigation"
      >
        <div className="flex flex-col h-full">
          <div className="grid-24 border-b border-border-gray">
            <h2 className="font-serif font-bold text-2xl text-royal-blue mb-2">
              Historical Travels
            </h2>
            <p className="text-sm text-gray-600">
              Mohammad Reza Shah Pahlavi
            </p>
          </div>

          <div className="grid-16 border-b border-border-gray">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border border-border-gray rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue text-sm"
                aria-label="Search destinations"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid-16 border-b border-border-gray">
            <h3 className="font-sans font-semibold text-sm text-gray-700 mb-3">
              Filter by Type
            </h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.diplomatic}
                  onChange={() => onFilterChange('diplomatic')}
                  className="w-4 h-4 text-royal-blue border-gray-300 rounded focus:ring-royal-blue"
                  aria-label="Show diplomatic visits"
                />
                <span className="text-sm">Diplomatic Visits</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.state}
                  onChange={() => onFilterChange('state')}
                  className="w-4 h-4 text-royal-blue border-gray-300 rounded focus:ring-royal-blue"
                  aria-label="Show state functions"
                />
                <span className="text-sm">State Functions</span>
              </label>
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={filters.personal}
                  onChange={() => onFilterChange('personal')}
                  className="w-4 h-4 text-royal-blue border-gray-300 rounded focus:ring-royal-blue"
                  aria-label="Show personal travels"
                />
                <span className="text-sm">Personal Travels</span>
              </label>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="grid-16">
              <h3 className="font-sans font-semibold text-sm text-gray-700 mb-3">
                Destinations ({sortedTravels.length})
              </h3>
              <div className="space-y-2">
                {sortedTravels.map(travel => (
                  <button
                    key={travel.id}
                    onClick={() => onTravelSelect(travel)}
                    className="w-full text-left p-3 rounded-lg hover:bg-gray-50 transition-colors border border-transparent hover:border-border-gray focus:outline-none focus:ring-2 focus:ring-royal-blue"
                    aria-label={`View details for ${travel.destination}, ${travel.country}`}
                  >
                    <div className="font-serif font-bold text-sm text-royal-blue">
                      {travel.destination}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      {travel.country}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {new Date(travel.startDate).toLocaleDateString('en-US', {
                        month: 'short',
                        year: 'numeric'
                      })}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed top-1/2 transform -translate-y-1/2 z-30 bg-white shadow-lg rounded-r-lg p-2 transition-all duration-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-royal-blue ${
          isOpen ? 'left-[320px]' : 'left-0'
        }`}
        aria-label={isOpen ? 'Close sidebar' : 'Open sidebar'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <ChevronLeft className="w-5 h-5 text-royal-blue" />
        ) : (
          <ChevronRight className="w-5 h-5 text-royal-blue" />
        )}
      </button>
    </>
  );
}
