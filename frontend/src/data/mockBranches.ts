import type { Branch } from '../types/branch'

export const mockBranches: Branch[] = [
  {
    id: 'mock-1',
    name: 'Zara Alexanderplatz',
    brand: 'Zara',
    category: 'Fashion',
    location: {
      latitude: 52.5219,
      longitude: 13.4132,
    },
    address: 'Alexanderplatz, Berlin',
  },
  {
    id: 'mock-2',
    name: 'Zara Kurfürstendamm',
    brand: 'Zara',
    category: 'Fashion',
    location: {
      latitude: 52.503,
      longitude: 13.332,
    },
    address: 'Kurfürstendamm, Berlin',
  },
  {
    id: 'mock-3',
    name: 'Zara Friedrichstraße',
    brand: 'Zara',
    category: 'Fashion',
    location: {
      latitude: 52.519,
      longitude: 13.388,
    },
    address: 'Friedrichstraße, Berlin',
  },
]
