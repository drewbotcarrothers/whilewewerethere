/**
 * Stops for the Carnival Victory Southern Caribbean cruise map.
 *
 * The cameras on this trip did not store GPS. Coordinates are the
 * ports and landmarks visible in the photographs, placed in the order
 * we reached them. They are not a home address or a hotel pin.
 */
export type TripStop = {
  name: string;
  date: string;
  lat: number;
  lng: number;
};

export const carnivalVictorySouthernCaribbeanStops: TripStop[] = [
  { name: 'San Juan, Puerto Rico — embarkation', date: 'Day 1', lat: 18.4655, lng: -66.1167 },
  { name: 'St. Thomas — Magens Bay', date: 'First port', lat: 18.3667, lng: -64.9236 },
  { name: 'Dominica — rainforest and waterfall', date: 'Next port', lat: 15.3092, lng: -61.3794 },
  { name: 'Barbados — island tour', date: 'Next port', lat: 13.0969, lng: -59.6145 },
  { name: 'St. Lucia — the Pitons', date: 'Next port', lat: 13.8, lng: -61.0667 },
  { name: "Antigua — Devil's Bridge", date: 'Next port', lat: 17.1436, lng: -61.6753 },
  { name: 'St. Kitts — coastal island tour', date: 'Next port', lat: 17.3026, lng: -62.7177 },
  { name: 'San Juan, Puerto Rico — return', date: 'Day 8', lat: 18.4655, lng: -66.1167 },
];
