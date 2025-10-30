'use client';

import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, MapPin, Users } from 'lucide-react';
import { Travel } from '../data/travels';
import { motion, AnimatePresence } from 'framer-motion';

interface DestinationCardProps {
  travel: Travel | null;
  onClose: () => void;
}

export default function DestinationCard({ travel, onClose }: DestinationCardProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!travel) return null;

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === travel.images.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? travel.images.length - 1 : prev - 1
    );
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="destination-title"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative">
            <div className="relative h-64 bg-gray-200 rounded-t-2xl overflow-hidden">
              <img
                src={travel.images[currentImageIndex]}
                alt={`${travel.destination} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />

              {travel.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-royal-blue"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-5 h-5 text-royal-blue" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-royal-blue"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-5 h-5 text-royal-blue" />
                  </button>

                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {travel.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all focus:outline-none ${
                          index === currentImageIndex
                            ? 'bg-white w-6'
                            : 'bg-white bg-opacity-50 hover:bg-opacity-75'
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full p-2 shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-royal-blue"
              aria-label="Close destination details"
            >
              <X className="w-5 h-5 text-royal-blue" />
            </button>
          </div>

          <div className="grid-32">
            <div className="mb-6">
              <h2
                id="destination-title"
                className="font-serif font-bold text-3xl text-royal-blue mb-2"
              >
                {travel.destination}
              </h2>
              <div className="flex items-center text-gray-600 text-sm">
                <MapPin className="w-4 h-4 mr-1" />
                {travel.country}
              </div>
            </div>

            <div className="flex items-start space-x-2 mb-6 bg-cream rounded-lg grid-16">
              <Calendar className="w-5 h-5 text-royal-blue mt-1 flex-shrink-0" />
              <div>
                <div className="font-sans font-semibold text-sm text-gray-700 mb-1">
                  Visit Duration
                </div>
                <div className="text-sm text-gray-600">
                  {formatDate(travel.startDate)} - {formatDate(travel.endDate)}
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-sans font-semibold text-lg text-gray-900 mb-3">
                Summary
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {travel.summary}
              </p>
            </div>

            <div className="mb-6">
              <h3 className="font-sans font-semibold text-lg text-gray-900 mb-3">
                Historical Significance
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {travel.significance}
              </p>
            </div>

            {travel.meetings.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center mb-3">
                  <Users className="w-5 h-5 text-royal-blue mr-2" />
                  <h3 className="font-sans font-semibold text-lg text-gray-900">
                    Key Meetings
                  </h3>
                </div>
                <ul className="space-y-2">
                  {travel.meetings.map((meeting, index) => (
                    <li
                      key={index}
                      className="flex items-start space-x-2 text-gray-700"
                    >
                      <span className="text-royal-blue mt-1">•</span>
                      <span>{meeting}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="inline-block bg-royal-blue text-white px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wide">
              {travel.category.replace('_', ' ')}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
