/**
 * Places we've been — drives the homepage map and its text list.
 *
 * To add a place, append an object to `visited`:
 *   { name: 'Lisbon, Portugal', lat: 38.7223, lng: -9.1393, year: 2025, link: '/destinations/lisbon/' }
 * - lat/lng: decimal degrees (right-click the spot in Google Maps to copy them).
 * - link (optional): a site path to a destination or story page. Leave it out until that page exists.
 * - year (optional): the year of the visit.
 * - kind 'home' gets the dark pin; everything else gets the tan pin.
 */
export type VisitedPlace = {
  name: string;
  lat: number;
  lng: number;
  year?: number;
  link?: string;
  kind?: 'home' | 'visit';
};

export const visited: VisitedPlace[] = [
  // Home base, from the site config (Toronto family journal).
  { name: 'Toronto, Canada (home)', lat: 43.6532, lng: -79.3832, kind: 'home' },
  // UNCONFIRMED EXAMPLES: the old WordPress site had destination graphics for these two countries.
  // Confirm with Andrew, then add a year and a link once a story exists. Pinned at country centre.
  { name: 'Egypt', lat: 26.8206, lng: 30.8025 },
  { name: 'Portugal', lat: 39.3999, lng: -8.2245 },

  { name: 'Paris, France', lat: 48.8566, lng: 2.3522, link: '/blog/paris-4-day-itinerary/' },
  { name: 'Florence, Italy', lat: 43.7696, lng: 11.2558, link: '/blog/florence-2-day-itinerary/' },
  { name: 'Sorrento, Italy', lat: 40.6263, lng: 14.3758, link: '/blog/sorrento-amalfi-coast-positano-capri-itinerary/' },
  { name: 'Positano, Italy', lat: 40.6281, lng: 14.4849, link: '/blog/sorrento-amalfi-coast-positano-capri-itinerary/' },
  { name: 'Pompeii, Italy', lat: 40.7498, lng: 14.4869, link: '/blog/pompeii-day-trip-from-sorrento/' },
  { name: 'Capri, Italy', lat: 40.5507, lng: 14.2426, link: '/blog/sorrento-amalfi-coast-positano-capri-itinerary/' },
  { name: 'Rome, Italy', lat: 41.9028, lng: 12.4964, link: '/blog/rome-and-vatican-city-3-day-itinerary/' },
  { name: 'Vatican City', lat: 41.9022, lng: 12.4539, link: '/blog/rome-and-vatican-city-3-day-itinerary/' },
  { name: 'Playa Bávaro, Punta Cana, Dominican Republic', lat: 18.67, lng: -68.43, link: '/blog/punta-cana-bavaro-beach-all-inclusive-week/' },
  { name: 'Miami, Florida', lat: 25.7617, lng: -80.1918, link: '/blog/liberty-of-the-seas-western-caribbean-cruise/' },
  { name: 'Labadee, Haiti', lat: 19.7833, lng: -72.2444, link: '/blog/labadee-haiti-cruise-port-guide/' },
  { name: 'Montego Bay, Jamaica', lat: 18.4762, lng: -77.8939, link: '/blog/montego-bay-jamaica-cruise-port-guide/' },
  { name: 'George Town, Grand Cayman', lat: 19.2869, lng: -81.3674, link: '/blog/grand-cayman-stingray-city-cruise-port-guide/' },
  { name: 'Cozumel, Mexico', lat: 20.4230, lng: -86.9223, link: '/blog/cozumel-mexico-cruise-port-guide/' },
  { name: 'San Juan, Puerto Rico', lat: 18.4655, lng: -66.1057, link: '/blog/carnival-victory-southern-caribbean-cruise/' },
  { name: 'St. Thomas, U.S. Virgin Islands', lat: 18.3419, lng: -64.9307, link: '/blog/st-thomas-magens-bay-cruise-port-guide/' },
  { name: 'Dominica', lat: 15.3092, lng: -61.3794, link: '/blog/dominica-rainforest-waterfall-cruise-port-guide/' },
  { name: 'Barbados', lat: 13.0969, lng: -59.6145, link: '/blog/barbados-island-tour-cruise-port-guide/' },
  { name: 'St. Lucia', lat: 13.9094, lng: -60.9789, link: '/blog/st-lucia-pitons-boat-tour-cruise-port-guide/' },
  { name: 'Antigua', lat: 17.1274, lng: -61.8468, link: '/blog/antigua-devils-bridge-long-bay-cruise-port-guide/' },
  { name: 'St. Kitts', lat: 17.3026, lng: -62.7177, link: '/blog/st-kitts-island-tour-cruise-port-guide/' },
  // Draft sample posts ("Sample Lake", "Sample Park") are not real places, so they are not pinned.
];
