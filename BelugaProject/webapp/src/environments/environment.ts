// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// Development only
export const environment = {
  production: false,
  baseUrl: 'TODO',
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


/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
