const UGANDA_LOCATIONS = [
  { name: 'Kampala Central', district: 'Kampala', lat: 0.3476, lng: 32.5825 },
  { name: 'Nakawa', district: 'Kampala', lat: 0.3301, lng: 32.6158 },
  { name: 'Kololo', district: 'Kampala', lat: 0.3315, lng: 32.5970 },
  { name: 'Makindye', district: 'Kampala', lat: 0.2947, lng: 32.5838 },
  { name: 'Rubaga', district: 'Kampala', lat: 0.2995, lng: 32.5533 },
  { name: 'Kawempe', district: 'Kampala', lat: 0.3822, lng: 32.5550 },
  { name: 'Ntinda', district: 'Kampala', lat: 0.3606, lng: 32.6285 },
  { name: 'Bugolobi', district: 'Kampala', lat: 0.3183, lng: 32.6072 },
  { name: 'Kabalagala', district: 'Kampala', lat: 0.2939, lng: 32.5968 },
  { name: 'Najjera', district: 'Wakiso', lat: 0.3680, lng: 32.6450 },
  { name: 'Kira', district: 'Wakiso', lat: 0.3833, lng: 32.6333 },
  { name: 'Nansana', district: 'Wakiso', lat: 0.3667, lng: 32.5167 },
  { name: 'Entebbe', district: 'Wakiso', lat: 0.0635, lng: 32.4795 },
  { name: 'Mukono', district: 'Mukono', lat: 0.3536, lng: 32.7555 },
  { name: 'Jinja', district: 'Jinja', lat: 0.4244, lng: 33.2040 },
  { name: 'Mbarara', district: 'Mbarara', lat: -0.6167, lng: 30.6500 },
  { name: 'Gulu', district: 'Gulu', lat: 2.7742, lng: 32.3030 },
  { name: 'Lira', district: 'Lira', lat: 2.2397, lng: 32.8994 },
  { name: 'Mbale', district: 'Mbale', lat: 1.0820, lng: 34.1753 },
  { name: 'Masaka', district: 'Masaka', lat: -0.3376, lng: 31.7336 },
  { name: 'Fort Portal', district: 'Kabarole', lat: 0.6667, lng: 30.2667 },
  { name: 'Hoima', district: 'Hoima', lat: 1.4333, lng: 31.3500 },
  { name: 'Kabale', district: 'Kabale', lat: -1.2489, lng: 29.9894 },
  { name: 'Kasese', district: 'Kasese', lat: 0.1833, lng: 30.0833 },
  { name: 'Soroti', district: 'Soroti', lat: 1.7150, lng: 33.6111 }
];

export function searchLocations(query) {
  if (!query || query.length < 2) {
    return [];
  }

  const lowerQuery = query.toLowerCase();
  return UGANDA_LOCATIONS
    .filter(loc =>
      loc.name.toLowerCase().includes(lowerQuery) ||
      loc.district.toLowerCase().includes(lowerQuery)
    )
    .slice(0, 8)
    .map(loc => ({
      display: `${loc.name}, ${loc.district}`,
      name: loc.name,
      district: loc.district,
      lat: loc.lat,
      lng: loc.lng
    }));
}

export async function geocodeAddress(address) {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?` +
      `q=${encodeURIComponent(address + ', Uganda')}` +
      `&format=json&limit=1&countrycodes=ug`,
      {
        headers: {
          'User-Agent': 'ElegantCommerce/1.0'
        }
      }
    );

    if (!response.ok) {
      throw new Error('Geocoding failed');
    }

    const data = await response.json();

    if (data && data.length > 0) {
      return {
        lat: parseFloat(data[0].lat),
        lng: parseFloat(data[0].lon),
        display_name: data[0].display_name
      };
    }

    return null;
  } catch (error) {
    console.error('Geocoding error:', error);
    return null;
  }
}
