export interface Travel {
  id: string;
  destination: string;
  country: string;
  coordinates: [number, number];
  startDate: string;
  endDate: string;
  category: 'diplomatic' | 'state' | 'personal';
  significance: string;
  summary: string;
  images: string[];
  meetings: string[];
  journeyId?: string;
}

export interface Journey {
  id: string;
  name: string;
  description: string;
  year: number;
  destinations: string[];
}

export const travels: Travel[] = [
  {
    id: 't1',
    destination: 'Washington D.C.',
    country: 'United States',
    coordinates: [38.9072, -77.0369],
    startDate: '1949-11-16',
    endDate: '1949-11-30',
    category: 'diplomatic',
    significance: 'First official state visit to the United States, establishing crucial diplomatic and military relations during the early Cold War period.',
    summary: 'Met with President Harry Truman to discuss military aid and economic cooperation. Strengthened Iran-US alliance.',
    images: [
      'https://images.unsplash.com/photo-1601000938259-9e92002320a2?w=800',
      'https://images.unsplash.com/photo-1580281657702-257584239a55?w=800',
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800'
    ],
    meetings: ['President Harry Truman', 'Secretary of State Dean Acheson'],
    journeyId: 'j1'
  },
  {
    id: 't2',
    destination: 'London',
    country: 'United Kingdom',
    coordinates: [51.5074, -0.1278],
    startDate: '1955-06-18',
    endDate: '1955-06-25',
    category: 'state',
    significance: 'State visit focused on strengthening Commonwealth relations and discussing regional security arrangements.',
    summary: 'Official meetings with Queen Elizabeth II and Prime Minister Anthony Eden. Discussed Baghdad Pact and regional stability.',
    images: [
      'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',
      'https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?w=800'
    ],
    meetings: ['Queen Elizabeth II', 'Prime Minister Anthony Eden'],
    journeyId: 'j2'
  },
  {
    id: 't3',
    destination: 'Paris',
    country: 'France',
    coordinates: [48.8566, 2.3522],
    startDate: '1961-05-12',
    endDate: '1961-05-19',
    category: 'diplomatic',
    significance: 'Critical visit during the height of Cold War tensions, discussing Iranian modernization and French technical cooperation.',
    summary: 'Met with President Charles de Gaulle. Negotiated cultural and economic agreements, military equipment purchases.',
    images: [
      'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
      'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800'
    ],
    meetings: ['President Charles de Gaulle', 'Prime Minister Michel Debré'],
    journeyId: 'j2'
  },
  {
    id: 't4',
    destination: 'Moscow',
    country: 'Soviet Union',
    coordinates: [55.7558, 37.6173],
    startDate: '1956-06-28',
    endDate: '1956-07-05',
    category: 'diplomatic',
    significance: 'Landmark visit to improve relations with northern neighbor, reducing Cold War tensions along Iranian border.',
    summary: 'Historic meeting with Premier Nikita Khrushchev. Signed agreements on border disputes and economic cooperation.',
    images: [
      'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=800',
      'https://images.unsplash.com/photo-1523509233011-66a6cbaeff8c?w=800'
    ],
    meetings: ['Premier Nikita Khrushchev', 'Foreign Minister Dmitri Shepilov'],
    journeyId: 'j3'
  },
  {
    id: 't5',
    destination: 'New Delhi',
    country: 'India',
    coordinates: [28.6139, 77.2090],
    startDate: '1959-02-09',
    endDate: '1959-02-15',
    category: 'diplomatic',
    significance: 'Strengthening ties with non-aligned movement and South Asian regional cooperation.',
    summary: 'Discussions with Prime Minister Jawaharlal Nehru on regional security and cultural exchange programs.',
    images: [
      'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800'
    ],
    meetings: ['Prime Minister Jawaharlal Nehru', 'President Rajendra Prasad'],
    journeyId: 'j4'
  },
  {
    id: 't6',
    destination: 'Tokyo',
    country: 'Japan',
    coordinates: [35.6762, 139.6503],
    startDate: '1958-05-04',
    endDate: '1958-05-12',
    category: 'state',
    significance: 'First visit by an Iranian monarch to Japan, establishing foundation for economic cooperation.',
    summary: 'Met with Emperor Hirohito and Prime Minister. Initiated trade agreements and cultural exchange.',
    images: [
      'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800'
    ],
    meetings: ['Emperor Hirohito', 'Prime Minister Nobusuke Kishi'],
    journeyId: 'j4'
  },
  {
    id: 't7',
    destination: 'Rome',
    country: 'Italy',
    coordinates: [41.9028, 12.4964],
    startDate: '1967-04-23',
    endDate: '1967-04-30',
    category: 'state',
    significance: 'Vatican visit and Italian state visit highlighting Iran\'s bridge between East and West.',
    summary: 'Audience with Pope Paul VI and meetings with President Giuseppe Saragat. Cultural heritage discussions.',
    images: [
      'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800',
      'https://images.unsplash.com/photo-1531572753322-ad063cecc140?w=800'
    ],
    meetings: ['Pope Paul VI', 'President Giuseppe Saragat'],
    journeyId: 'j5'
  },
  {
    id: 't8',
    destination: 'Cairo',
    country: 'Egypt',
    coordinates: [30.0444, 31.2357],
    startDate: '1964-03-11',
    endDate: '1964-03-17',
    category: 'diplomatic',
    significance: 'Regional diplomacy aimed at reducing Arab-Iranian tensions and promoting Middle East stability.',
    summary: 'Meetings with President Gamal Abdel Nasser. Discussed regional cooperation and oil politics.',
    images: [
      'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?w=800',
      'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?w=800'
    ],
    meetings: ['President Gamal Abdel Nasser', 'Foreign Minister Mahmoud Fawzi'],
    journeyId: 'j6'
  },
  {
    id: 't9',
    destination: 'Bonn',
    country: 'West Germany',
    coordinates: [50.7374, 7.0982],
    startDate: '1967-05-27',
    endDate: '1967-06-03',
    category: 'diplomatic',
    significance: 'Major economic and industrial cooperation agreements with West Germany.',
    summary: 'Met with Chancellor Kurt Kiesinger. Signed agreements on industrial development and technical training.',
    images: [
      'https://images.unsplash.com/photo-1595867818082-083862f3d630?w=800',
      'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=800'
    ],
    meetings: ['Chancellor Kurt Kiesinger', 'President Heinrich Lübke'],
    journeyId: 'j5'
  },
  {
    id: 't10',
    destination: 'Beijing',
    country: 'China',
    coordinates: [39.9042, 116.4074],
    startDate: '1971-10-13',
    endDate: '1971-10-20',
    category: 'diplomatic',
    significance: 'Historic visit establishing formal relations with People\'s Republic of China.',
    summary: 'Groundbreaking meetings with Premier Zhou Enlai. Discussed bilateral trade and diplomatic recognition.',
    images: [
      'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800',
      'https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800'
    ],
    meetings: ['Premier Zhou Enlai', 'Chairman Mao Zedong'],
    journeyId: 'j7'
  },
  {
    id: 't11',
    destination: 'Vienna',
    country: 'Austria',
    coordinates: [48.2082, 16.3738],
    startDate: '1963-09-08',
    endDate: '1963-09-14',
    category: 'personal',
    significance: 'Cultural visit with focus on arts and music, representing Iran\'s cultural sophistication.',
    summary: 'Attended Vienna Opera performances and met with Austrian cultural leaders. Personal diplomatic engagement.',
    images: [
      'https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=800',
      'https://images.unsplash.com/photo-1609856878074-cf31e21ccb6b?w=800'
    ],
    meetings: ['President Adolf Schärf', 'Chancellor Alfons Gorbach'],
    journeyId: 'j6'
  },
  {
    id: 't12',
    destination: 'Ankara',
    country: 'Turkey',
    coordinates: [39.9334, 32.8597],
    startDate: '1960-07-19',
    endDate: '1960-07-24',
    category: 'diplomatic',
    significance: 'Regional cooperation through CENTO alliance and border security discussions.',
    summary: 'Met with Turkish leadership on regional defense pact and bilateral economic cooperation.',
    images: [
      'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?w=800',
      'https://images.unsplash.com/photo-1555881675-ac0a5de1a6e2?w=800'
    ],
    meetings: ['President Cemal Gürsel', 'Prime Minister İsmet İnönü'],
    journeyId: 'j8'
  }
];

export const journeys: Journey[] = [
  {
    id: 'j1',
    name: 'First American Journey',
    description: 'Initial diplomatic outreach to the United States during the post-WWII era',
    year: 1949,
    destinations: ['t1']
  },
  {
    id: 'j2',
    name: 'European Tour 1955-1961',
    description: 'Comprehensive diplomatic tour of Western Europe to strengthen Cold War alliances',
    year: 1955,
    destinations: ['t2', 't3']
  },
  {
    id: 'j3',
    name: 'Soviet Rapprochement',
    description: 'Historic visit to Moscow to reduce regional tensions',
    year: 1956,
    destinations: ['t4']
  },
  {
    id: 'j4',
    name: 'Asian Relations Initiative',
    description: 'Building ties with major Asian powers',
    year: 1958,
    destinations: ['t6', 't5']
  },
  {
    id: 'j5',
    name: 'European Summit Tour',
    description: 'High-level meetings across Europe during the White Revolution period',
    year: 1967,
    destinations: ['t7', 't9']
  },
  {
    id: 'j6',
    name: 'Middle East & Regional Tour',
    description: 'Diplomatic efforts in the Middle East and Europe',
    year: 1963,
    destinations: ['t8', 't11']
  },
  {
    id: 'j7',
    name: 'China Opening',
    description: 'Historic establishment of relations with People\'s Republic of China',
    year: 1971,
    destinations: ['t10']
  },
  {
    id: 'j8',
    name: 'Regional Security Mission',
    description: 'CENTO alliance cooperation with neighboring Turkey',
    year: 1960,
    destinations: ['t12']
  }
];
