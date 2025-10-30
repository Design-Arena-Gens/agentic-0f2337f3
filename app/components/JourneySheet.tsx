'use client';

import { X, MapPin, Calendar } from 'lucide-react';
import { Journey, Travel } from '../data/travels';
import { motion, AnimatePresence } from 'framer-motion';

interface JourneySheetProps {
  journey: Journey | null;
  travels: Travel[];
  onClose: () => void;
  onTravelSelect: (travel: Travel) => void;
}

export default function JourneySheet({ journey, travels, onClose, onTravelSelect }: JourneySheetProps) {
  if (!journey) return null;

  const journeyTravels = travels
    .filter(t => journey.destinations.includes(t.id))
    .sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-end"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="journey-title"
      >
        <motion.div
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="bg-white rounded-t-3xl shadow-2xl w-full max-h-[70vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 bg-white border-b border-border-gray z-10 rounded-t-3xl">
            <div className="grid-24 flex items-center justify-between">
              <div className="flex-1">
                <h2
                  id="journey-title"
                  className="font-serif font-bold text-2xl text-royal-blue mb-1"
                >
                  {journey.name}
                </h2>
                <div className="flex items-center text-gray-600 text-sm">
                  <Calendar className="w-4 h-4 mr-1" />
                  {journey.year}
                </div>
              </div>
              <button
                onClick={onClose}
                className="bg-gray-100 hover:bg-gray-200 rounded-full p-2 transition-colors focus:outline-none focus:ring-2 focus:ring-royal-blue"
                aria-label="Close journey details"
              >
                <X className="w-5 h-5 text-royal-blue" />
              </button>
            </div>
          </div>

          <div className="grid-24">
            <p className="text-gray-700 leading-relaxed mb-8">
              {journey.description}
            </p>

            <h3 className="font-sans font-semibold text-lg text-gray-900 mb-4">
              Journey Route ({journeyTravels.length} destinations)
            </h3>

            <div className="space-y-4">
              {journeyTravels.map((travel, index) => (
                <button
                  key={travel.id}
                  onClick={() => {
                    onTravelSelect(travel);
                    onClose();
                  }}
                  className="w-full text-left bg-cream hover:bg-gray-100 rounded-xl grid-16 transition-all border border-transparent hover:border-royal-blue focus:outline-none focus:ring-2 focus:ring-royal-blue"
                >
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-royal-blue text-white rounded-full flex items-center justify-center font-serif font-bold">
                        {index + 1}
                      </div>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-serif font-bold text-lg text-royal-blue">
                            {travel.destination}
                          </h4>
                          <div className="flex items-center text-gray-600 text-sm mt-1">
                            <MapPin className="w-3 h-3 mr-1" />
                            {travel.country}
                          </div>
                        </div>

                        <div className="text-xs text-gray-500 text-right ml-2">
                          {new Date(travel.startDate).toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </div>
                      </div>

                      <p className="text-sm text-gray-700 line-clamp-2">
                        {travel.summary}
                      </p>

                      <div className="mt-2">
                        <span className="inline-block bg-royal-blue bg-opacity-10 text-royal-blue px-3 py-1 rounded-full text-xs font-semibold">
                          {travel.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {index < journeyTravels.length - 1 && (
                    <div className="ml-5 mt-4 border-l-2 border-dashed border-royal-blue-light h-6"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
