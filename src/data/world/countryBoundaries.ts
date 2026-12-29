export interface GeoJSONPolygonFeature {
  type: 'Feature';
  properties: {
    id: string;
    name: string;
  };
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

export const BOUNDARY_GEOJSON_DATA: Record<string, GeoJSONPolygonFeature> = {
  // HIGH-RESOLUTION NASHIK DISTRICT BOUNDARY POLYGON
  mh_nashik: {
    type: 'Feature',
    properties: { id: 'mh_nashik', name: 'Nashik District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [73.30, 20.30],
          [73.80, 20.85],
          [74.50, 20.80],
          [74.85, 20.25],
          [74.40, 19.65],
          [73.70, 19.55],
          [73.30, 19.85],
          [73.30, 20.30],
        ],
      ],
    },
  },

  // HIGH-RESOLUTION PUNE DISTRICT BOUNDARY POLYGON
  mh_pune: {
    type: 'Feature',
    properties: { id: 'mh_pune', name: 'Pune District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [73.35, 18.90],
          [73.90, 19.35],
          [74.60, 19.15],
          [75.15, 18.35],
          [74.70, 17.95],
          [73.80, 18.05],
          [73.35, 18.90],
        ],
      ],
    },
  },

  // MUMBAI DISTRICT BOUNDARY POLYGON
  mh_mumbai: {
    type: 'Feature',
    properties: { id: 'mh_mumbai', name: 'Mumbai City & Suburban' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [72.78, 18.88],
          [72.85, 19.28],
          [72.98, 19.25],
          [72.95, 18.90],
          [72.78, 18.88],
        ],
      ],
    },
  },

  // NAGPUR DISTRICT BOUNDARY POLYGON
  mh_nagpur: {
    type: 'Feature',
    properties: { id: 'mh_nagpur', name: 'Nagpur District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [78.25, 21.20],
          [78.90, 21.65],
          [79.65, 21.45],
          [79.55, 20.60],
          [78.75, 20.55],
          [78.25, 21.20],
        ],
      ],
    },
  },

  // AHMEDABAD DISTRICT BOUNDARY POLYGON
  gj_ahmedabad: {
    type: 'Feature',
    properties: { id: 'gj_ahmedabad', name: 'Ahmedabad District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [71.85, 22.80],
          [72.40, 23.45],
          [73.05, 23.15],
          [72.85, 22.05],
          [72.10, 22.15],
          [71.85, 22.80],
        ],
      ],
    },
  },

  // KUTCH DISTRICT BOUNDARY POLYGON
  gj_kutch: {
    type: 'Feature',
    properties: { id: 'gj_kutch', name: 'Kutch District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [68.15, 23.65],
          [68.70, 23.85],
          [70.10, 24.60],
          [71.25, 24.20],
          [70.80, 23.00],
          [69.70, 22.90],
          [68.80, 23.50],
          [68.15, 23.65],
        ],
      ],
    },
  },

  // BENGALURU URBAN DISTRICT POLYGON
  ka_bengaluru: {
    type: 'Feature',
    properties: { id: 'ka_bengaluru', name: 'Bengaluru Urban' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [77.35, 13.15],
          [77.75, 13.15],
          [77.75, 12.75],
          [77.35, 12.75],
          [77.35, 13.15],
        ],
      ],
    },
  },

  // MYSURU DISTRICT POLYGON
  ka_mysuru: {
    type: 'Feature',
    properties: { id: 'ka_mysuru', name: 'Mysuru District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [75.95, 12.50],
          [76.90, 12.65],
          [77.15, 11.95],
          [76.30, 11.75],
          [75.95, 12.50],
        ],
      ],
    },
  },

  // VARANASI DISTRICT POLYGON
  up_varanasi: {
    type: 'Feature',
    properties: { id: 'up_varanasi', name: 'Varanasi District' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [82.65, 25.45],
          [83.25, 25.55],
          [83.20, 25.15],
          [82.70, 25.15],
          [82.65, 25.45],
        ],
      ],
    },
  },

  // MAHARASHTRA REAL STATE POLYGON
  MH: {
    type: 'Feature',
    properties: { id: 'MH', name: 'Maharashtra' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [72.82, 20.15],
          [72.95, 20.32],
          [73.30, 20.40],
          [73.75, 20.80],
          [74.30, 21.95],
          [75.10, 21.40],
          [76.20, 21.30],
          [77.40, 21.60],
          [78.50, 21.55],
          [79.80, 21.70],
          [80.90, 21.20],
          [80.50, 20.10],
          [80.30, 18.75],
          [79.10, 18.80],
          [78.00, 18.60],
          [77.20, 18.20],
          [76.00, 17.80],
          [75.20, 17.10],
          [74.20, 15.80],
          [73.70, 15.65],
          [73.50, 16.20],
          [73.15, 17.00],
          [72.85, 18.50],
          [72.80, 19.30],
          [72.82, 20.15],
        ],
      ],
    },
  },

  // GUJARAT REAL STATE POLYGON
  GJ: {
    type: 'Feature',
    properties: { id: 'GJ', name: 'Gujarat' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [68.15, 23.65],
          [68.70, 23.85],
          [70.10, 24.60],
          [71.50, 24.70],
          [72.90, 24.30],
          [74.05, 22.80],
          [73.90, 21.80],
          [73.25, 20.30],
          [72.80, 20.90],
          [72.60, 21.80],
          [72.00, 22.20],
          [71.00, 20.75],
          [69.50, 21.00],
          [68.90, 22.40],
          [69.70, 22.90],
          [68.80, 23.50],
          [68.15, 23.65],
        ],
      ],
    },
  },

  // KARNATAKA REAL STATE POLYGON
  KA: {
    type: 'Feature',
    properties: { id: 'KA', name: 'Karnataka' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [74.08, 15.80],
          [75.20, 17.10],
          [76.00, 17.80],
          [77.20, 18.20],
          [77.70, 17.20],
          [78.40, 15.20],
          [78.20, 13.80],
          [77.50, 12.70],
          [77.00, 11.60],
          [76.20, 11.80],
          [75.50, 12.20],
          [74.70, 13.30],
          [74.20, 14.80],
          [74.08, 15.80],
        ],
      ],
    },
  },

  // TAMIL NADU REAL STATE POLYGON
  TN: {
    type: 'Feature',
    properties: { id: 'TN', name: 'Tamil Nadu' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [77.00, 11.60],
          [77.50, 12.70],
          [78.40, 13.50],
          [80.30, 13.50],
          [79.80, 11.90],
          [79.80, 10.30],
          [79.30, 9.20],
          [77.55, 8.08],
          [76.80, 8.80],
          [76.20, 10.20],
          [77.00, 11.60],
        ],
      ],
    },
  },

  // UTTAR PRADESH REAL STATE POLYGON
  UP: {
    type: 'Feature',
    properties: { id: 'UP', name: 'Uttar Pradesh' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [77.10, 28.80],
          [77.50, 29.80],
          [78.20, 30.30],
          [79.50, 29.20],
          [81.00, 28.50],
          [83.20, 27.50],
          [84.60, 27.20],
          [84.20, 25.50],
          [83.00, 24.50],
          [81.50, 24.00],
          [79.80, 24.20],
          [78.20, 24.20],
          [77.20, 27.50],
          [77.10, 28.80],
        ],
      ],
    },
  },

  // RAJASTHAN REAL STATE POLYGON
  RJ: {
    type: 'Feature',
    properties: { id: 'RJ', name: 'Rajasthan' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [69.50, 26.50],
          [70.50, 28.00],
          [73.50, 30.20],
          [75.20, 28.80],
          [77.20, 27.50],
          [78.20, 26.80],
          [76.50, 24.60],
          [74.50, 23.30],
          [73.50, 24.50],
          [71.50, 24.70],
          [69.50, 26.50],
        ],
      ],
    },
  },

  // INDIA COUNTRY POLYGON
  IND: {
    type: 'Feature',
    properties: { id: 'IND', name: 'India' },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [77.0, 35.5],
          [78.5, 35.5],
          [80.0, 34.5],
          [81.0, 30.5],
          [88.0, 27.5],
          [92.0, 28.0],
          [97.0, 28.2],
          [95.5, 24.5],
          [92.5, 24.0],
          [89.0, 22.0],
          [87.0, 21.5],
          [83.0, 18.0],
          [80.0, 13.0],
          [77.5, 8.08],
          [76.0, 10.0],
          [73.5, 15.0],
          [72.8, 19.5],
          [68.2, 23.8],
          [71.0, 28.0],
          [74.0, 32.5],
          [77.0, 35.5],
        ],
      ],
    },
  },
};
