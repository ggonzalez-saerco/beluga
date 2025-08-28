export const environment = {
  production: true,
  baseHost: window["env"]["baseHost"] || 'localhost',
  basePort: window["env"]["basePort"] || 8092,
  trikiHost: window["env"]["trikiHost"] || 'localhost',
  trikiPort: window["env"]["trikiPort"] || 9000,
  airportData: {
    icao: "LEBA",
    coordinates: [37.84329, -4.848],
    runwayHeadins: [29, 209],
    runwayCorners: [
      { lat: 37.834310, lon: -4.854735 },
      { lat: 37.833945, lon: -4.853879 },
      { lat: 37.852388, lon: -4.842139 },
      { lat: 37.852038, lon: -4.841215 },
    ],
  },
};
