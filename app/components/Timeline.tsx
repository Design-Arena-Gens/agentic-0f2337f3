'use client';

import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';

interface TimelineProps {
  minYear: number;
  maxYear: number;
  selectedYear: number;
  onYearChange: (year: number) => void;
  showRoutes: boolean;
  onToggleRoutes: () => void;
}

export default function Timeline({
  minYear,
  maxYear,
  selectedYear,
  onYearChange,
  showRoutes,
  onToggleRoutes
}: TimelineProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      if (selectedYear >= maxYear) {
        setIsPlaying(false);
      } else {
        onYearChange(selectedYear + 1);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, maxYear, onYearChange, selectedYear]);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsPlaying(false);
    onYearChange(parseInt(e.target.value));
  };

  return (
    <div
      className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t border-border-gray z-30"
      role="region"
      aria-label="Timeline controls"
    >
      <div className="max-w-7xl mx-auto grid-24">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-royal-blue" />
            <span className="font-serif font-bold text-2xl text-royal-blue">
              {selectedYear}
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showRoutes}
                onChange={onToggleRoutes}
                className="w-4 h-4 text-royal-blue border-gray-300 rounded focus:ring-royal-blue"
                aria-label="Show travel routes"
              />
              <span className="text-sm font-sans">Show Routes</span>
            </label>

            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 bg-royal-blue text-white rounded-lg hover:bg-blue-900 transition-colors font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-royal-blue focus:ring-offset-2"
              aria-label={isPlaying ? 'Pause timeline animation' : 'Play timeline animation'}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>

            <button
              onClick={() => onYearChange(minYear)}
              className="px-4 py-2 border border-royal-blue text-royal-blue rounded-lg hover:bg-cream transition-colors font-sans text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-royal-blue focus:ring-offset-2"
              aria-label="Reset timeline to beginning"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="relative">
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={selectedYear}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            aria-label={`Select year from ${minYear} to ${maxYear}`}
            aria-valuemin={minYear}
            aria-valuemax={maxYear}
            aria-valuenow={selectedYear}
          />

          <div className="flex justify-between mt-2">
            <span className="text-xs text-gray-600 font-sans">{minYear}</span>
            <span className="text-xs text-gray-600 font-sans">{maxYear}</span>
          </div>

          <style jsx>{`
            .slider::-webkit-slider-thumb {
              appearance: none;
              width: 20px;
              height: 20px;
              border-radius: 50%;
              background: #1E3A8A;
              cursor: pointer;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
              transition: all 0.2s ease;
            }

            .slider::-webkit-slider-thumb:hover {
              transform: scale(1.2);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            }

            .slider::-moz-range-thumb {
              width: 20px;
              height: 20px;
              border-radius: 50%;
              background: #1E3A8A;
              cursor: pointer;
              box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
              border: none;
              transition: all 0.2s ease;
            }

            .slider::-moz-range-thumb:hover {
              transform: scale(1.2);
              box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
            }

            .slider:focus::-webkit-slider-thumb {
              outline: 2px solid #1E3A8A;
              outline-offset: 2px;
            }

            .slider:focus::-moz-range-thumb {
              outline: 2px solid #1E3A8A;
              outline-offset: 2px;
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}
