'use client';

import { useState, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { travels, journeys, Travel, Journey } from './data/travels';
import Sidebar from './components/Sidebar';
import DestinationCard from './components/DestinationCard';
import Timeline from './components/Timeline';
import JourneySheet from './components/JourneySheet';
import { Menu } from 'lucide-react';

const Map = dynamic(() => import('./components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-cream">
      <div className="text-royal-blue font-serif text-xl">Loading map...</div>
    </div>
  ),
});

export default function Home() {
  const [selectedTravel, setSelectedTravel] = useState<Travel | null>(null);
  const [selectedJourney, setSelectedJourney] = useState<Journey | null>(null);
  const [selectedYear, setSelectedYear] = useState(1975);
  const [showRoutes, setShowRoutes] = useState(true);
  const [filters, setFilters] = useState({
    diplomatic: true,
    state: true,
    personal: true,
  });

  const years = useMemo(() => {
    const allYears = travels.map(t => new Date(t.startDate).getFullYear());
    return {
      min: Math.min(...allYears),
      max: Math.max(...allYears),
    };
  }, []);

  const filteredTravels = useMemo(() => {
    return travels.filter(travel => filters[travel.category]);
  }, [filters]);

  const handleFilterChange = useCallback((filter: 'diplomatic' | 'state' | 'personal') => {
    setFilters(prev => ({
      ...prev,
      [filter]: !prev[filter],
    }));
  }, []);

  const handleTravelClick = useCallback((travel: Travel) => {
    setSelectedTravel(travel);
  }, []);

  const handleCloseCard = useCallback(() => {
    setSelectedTravel(null);
  }, []);

  const handleYearChange = useCallback((year: number) => {
    setSelectedYear(year);
  }, []);

  const handleToggleRoutes = useCallback(() => {
    setShowRoutes(prev => !prev);
  }, []);

  const handleJourneySelect = useCallback((journey: Journey) => {
    setSelectedJourney(journey);
  }, []);

  const handleCloseJourney = useCallback(() => {
    setSelectedJourney(null);
  }, []);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-cream">
      <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10 bg-white shadow-lg rounded-full px-6 py-3">
        <h1 className="font-serif font-bold text-xl text-royal-blue text-center">
          Mohammad Reza Shah Pahlavi
        </h1>
        <p className="text-xs text-gray-600 text-center mt-1">
          International Travels & Diplomatic Missions
        </p>
      </div>

      <div className="absolute top-4 right-4 z-10">
        <div className="bg-white shadow-lg rounded-lg grid-16">
          <h3 className="font-sans font-semibold text-sm text-gray-700 mb-3">
            Journeys
          </h3>
          <div className="space-y-2">
            {journeys.slice(0, 4).map(journey => (
              <button
                key={journey.id}
                onClick={() => handleJourneySelect(journey)}
                className="w-full text-left px-3 py-2 text-xs bg-cream hover:bg-royal-blue hover:text-white rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue"
              >
                <div className="font-serif font-bold">{journey.name}</div>
                <div className="text-xs opacity-75 mt-1">{journey.year}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <Sidebar
        travels={filteredTravels}
        onTravelSelect={handleTravelClick}
        filters={filters}
        onFilterChange={handleFilterChange}
      />

      <div className="w-full h-full" style={{ paddingBottom: '140px' }}>
        <Map
          travels={filteredTravels}
          selectedTravel={selectedTravel}
          onTravelClick={handleTravelClick}
          selectedYear={selectedYear}
          showRoutes={showRoutes}
        />
      </div>

      <Timeline
        minYear={years.min}
        maxYear={years.max}
        selectedYear={selectedYear}
        onYearChange={handleYearChange}
        showRoutes={showRoutes}
        onToggleRoutes={handleToggleRoutes}
      />

      <DestinationCard travel={selectedTravel} onClose={handleCloseCard} />

      <JourneySheet
        journey={selectedJourney}
        travels={travels}
        onClose={handleCloseJourney}
        onTravelSelect={(travel) => {
          handleTravelClick(travel);
          handleCloseJourney();
        }}
      />
    </main>
  );
}
