'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Travel } from '../data/travels';

interface MapProps {
  travels: Travel[];
  selectedTravel: Travel | null;
  onTravelClick: (travel: Travel) => void;
  selectedYear: number;
  showRoutes: boolean;
}

type MarkerMap = {
  [key: string]: L.Marker;
};

export default function Map({ travels, selectedTravel, onTravelClick, selectedYear, showRoutes }: MapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<MarkerMap>({});
  const routesRef = useRef<L.Polyline[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [30, 20],
      zoom: 2.5,
      minZoom: 2,
      maxZoom: 8,
      zoomControl: true,
      attributionControl: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!mapRef.current) return;

    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};
    routesRef.current.forEach(route => route.remove());
    routesRef.current = [];

    const filteredTravels = travels.filter(travel => {
      const travelYear = new Date(travel.startDate).getFullYear();
      return travelYear <= selectedYear;
    });

    const markerIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div class="pulse-marker" style="
          width: 20px;
          height: 20px;
          background-color: #1E3A8A;
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          cursor: pointer;
        "></div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    filteredTravels.forEach(travel => {
      const marker = L.marker(travel.coordinates, { icon: markerIcon })
        .addTo(mapRef.current!)
        .on('click', () => onTravelClick(travel));

      marker.bindTooltip(travel.destination, {
        permanent: false,
        direction: 'top',
        className: 'custom-tooltip',
      });

      markersRef.current[travel.id] = marker;
    });

    if (showRoutes && filteredTravels.length > 1) {
      const journeyGroups: { [key: string]: Travel[] } = {};

      filteredTravels.forEach(travel => {
        if (travel.journeyId) {
          if (!journeyGroups[travel.journeyId]) {
            journeyGroups[travel.journeyId] = [];
          }
          journeyGroups[travel.journeyId].push(travel);
        }
      });

      Object.values(journeyGroups).forEach(group => {
        if (group.length > 1) {
          const sortedGroup = group.sort((a, b) =>
            new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
          );

          const coordinates = sortedGroup.map(t => t.coordinates);

          const polyline = L.polyline(coordinates, {
            color: '#60A5FA',
            weight: 2,
            opacity: 0.7,
            dashArray: '10, 10',
            className: 'animated-route'
          }).addTo(mapRef.current!);

          routesRef.current.push(polyline);
        }
      });
    }
  }, [travels, selectedYear, showRoutes, onTravelClick]);

  useEffect(() => {
    if (!mapRef.current || !selectedTravel) return;

    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const markerElement = marker.getElement();
      if (markerElement) {
        const innerDiv = markerElement.querySelector('.pulse-marker') as HTMLElement;
        if (id === selectedTravel.id) {
          if (innerDiv) {
            innerDiv.style.backgroundColor = '#FBBF24';
            innerDiv.style.transform = 'scale(1.3)';
          }
        } else {
          if (innerDiv) {
            innerDiv.style.backgroundColor = '#1E3A8A';
            innerDiv.style.transform = 'scale(1)';
          }
        }
      }
    });

    mapRef.current.flyTo(selectedTravel.coordinates, 5, {
      duration: 1.5,
      easeLinearity: 0.5
    });
  }, [selectedTravel]);

  return (
    <div
      ref={mapContainerRef}
      className="w-full h-full"
      role="application"
      aria-label="Interactive map of Mohammad Reza Shah's international travels"
    />
  );
}
