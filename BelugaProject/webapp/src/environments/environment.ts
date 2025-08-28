// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

// Development only
export const environment = {
  production: false,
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


/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.
