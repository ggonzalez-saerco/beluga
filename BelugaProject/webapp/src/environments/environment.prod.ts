export const environment = {
  production: true,
  baseUrl: window["env"]["baseUrl"] || "default",
  trikiURL: 'http://127.0.0.0:9000/',
  airportData: {
    icao: "GCRR",
    coordinates: [28.9455, -13.6053],
    runwayHeadins: [31, 211],
    runwayCorners: [
      { lat: 28.935750, lon: -13.611470 },
      { lat: 28.935463, lon: -13.610470 },
      { lat: 28.954846, lon: -13.599144 },
      { lat: 28.955333, lon: -13.600054 },
    ],
  },
};
