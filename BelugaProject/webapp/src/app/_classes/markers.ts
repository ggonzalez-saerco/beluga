import { Globals } from 'src/app/_common/globals';
import { Storage } from 'src/app/_classes/storage';
import { environment } from 'src/environments/environment';
import * as Cesium from 'cesium';

export class Markers {
  /**
   * Funktion liefert zu einer gegebenen category (cat) = "A2" und einem
   * typeDesignator (typ) = "A20N" das richtige shape-Objekt Hinweis zum
   * Vergleich mit Originalversion: typeDescription (bei Feeder nicht
   * vorhanden! -> kommt aus db) ="L2J"
   * @param category                      Kategorie des Flugzeugs
   * @param typeDesignator                Typdesignator des Flugzeugs
   * @returns [string, number]
   */
  
  private static readonly airportData = environment.airportData;

  static getTypeDesignatorAndScale(
    category: string,
    typeDesignator: string
  ): [string, number] {
    if (typeDesignator in Globals.typesMap) {
      let shape = Globals.typesMap[typeDesignator][0];
      let scaling = Globals.typesMap[typeDesignator][1];
      return [shape, scaling];
    }

    if (category in Globals.catMap) {
      return Globals.catMap[category];
    }

    return ['unidentified', 1];
  }

  /**
   * Funktion liefert zu einem gegebenen Shape-Objekt, einer fillColor
   * (Füllfarbe des Icons) ("hsl(55, 100%, 40%)"), strokeColor (Strich-
   * Farbe als "#000000") und strokeWidth (0.7) (Strich-Starke) eine URI
   * zu einer SVG-Datei zum Anzeigen des Icons
   * @param shape             Form des Icons
   * @param fillColor         Füllfarbe des Icons
   * @param strokeColor       Strichfarbe des Icons
   * @param strokeWidth       Strichstaerke des Icons
   * @returns {string}        Uri zu SVG
   */
  static svgShapeToURI(
    shape: any,
    fillColor: any,
    strokeColor: any,
    strokeWidth: any
  ) {
    strokeWidth *= shape.strokeScale ? shape.strokeScale : 1;

    if (!shape.path) {
      //debug only console.log(shape);
      let svg = shape.svg
        .replace('fillColor', fillColor)
        .replace('strokeColor', strokeColor)
        .replace('strokeWidth', strokeWidth);
      return 'data:image/svg+xml;base64,' + btoa(svg);
    }

    let svg =
      '<svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="' +
      shape.viewBox +
      '" ' +
      (shape.noAspect ? 'preserveAspectRatio="none" ' : '') +
      'width="' +
      shape.w +
      '" height="' +
      shape.h +
      '">' +
      '<g' +
      (shape.transform ? ' transform="' + shape.transform + '"' : '') +
      '>';

    let path = shape.path;
    if (!Array.isArray(path)) path = [path];
    for (let i = 0; i < path.length; i++) {
      svg +=
        '<path paint-order="stroke" fill="' +
        fillColor +
        '" stroke="' +
        strokeColor +
        '" stroke-width="' +
        2 * strokeWidth +
        '" ' +
        'd="' +
        path[i] +
        '" style="shape-rendering: \'auto\'"' +
        '/>';
    }

    let accentWidth =
      0.6 * (shape.accentMult ? shape.accentMult * strokeWidth : strokeWidth);
    let accent = shape.accent;
    if (!Array.isArray(accent)) accent = [accent];
    for (let i = 0; i < accent.length; i++) {
      svg +=
        '<path fill="none" stroke="' +
        strokeColor +
        '" stroke-width="' +
        accentWidth +
        '" ' +
        'd="' +
        accent[i] +
        '"/>';
    }

    svg += '</g></svg>';

    return 'data:image/svg+xml;base64,' + btoa(svg);
  }
  
  private static isPointInsidePolygon(point: { lat: number; lon: number }): boolean {
      let inside = false;

      const n = this.airportData.runwayCorners.length;
      for (let i = 0, j = n - 1; i < n; j = i++) {
          const xi = this.airportData.runwayCorners[i].lon, yi = this.airportData.runwayCorners[i].lat;
          const xj = this.airportData.runwayCorners[j].lon, yj = this.airportData.runwayCorners[j].lat;
  
          const intersect = ((yi > point.lat) !== (yj > point.lat)) &&
              (point.lon < (xj - xi) * (point.lat - yi) / (yj - yi) + xi);
          if (intersect) inside = !inside;
      }
      return inside;
  }
  
  private static haversineDistance(coord1: number[], coord2: number[]): number {
      const toRad = (deg: number) => (deg * Math.PI) / 180;
      const R = 6371e3; // Earth radius in meters

      const [lat1, lon1] = coord1;
      const [lat2, lon2] = coord2;

      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);

      const a =
          Math.sin(dLat / 2) * Math.sin(dLat / 2) +
          Math.cos(toRad(lat1)) *
              Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) *
              Math.sin(dLon / 2);

      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      return R * c;
  }

  private static eleccion_color(
    latitude: number,
    longitude: number,
    altitude: number,
    verticalRate: number,
    track: number,
    speed: number,
  ) {
    const altitudeThreshold = 2000; // Altitud para considerar sobrevuelo
    const proximityThreshold = 5000; // Distancia en metros para considerar aproximamiento al aeropuerto
    const onRunwayThreshold = 1300; // Distancia en metros para considerar si está en pista o casi en pista
    const headingDiffThreshold = 15;
    const altLandingThreshold = 200;

    const distanceToRunway = this.haversineDistance([latitude, longitude], this.airportData.coordinates);
    const headingDiffA = Math.abs(this.airportData.runwayHeadins[0] - track);
    const headingDiffB = Math.abs(this.airportData.runwayHeadins[1] - track);
    
    const isInRunway = this.isPointInsidePolygon({lat: latitude, lon: longitude});
    
    verticalRate = verticalRate ?? 0; // Si es undefined o null se setea a 0


    if (altitude > altitudeThreshold) {
      // Sobrevolando el aeropuerto [Morado] (tienen mucha altura o no están alineados)
      return [50, 0, 100];
    }
    
    if (isInRunway === true) {
      // Está en pista [Rojo]
      return [100, 0, 0];
    }

    if (headingDiffA < headingDiffThreshold || headingDiffB < headingDiffThreshold) {
      // está en pista o casi en pista
      if (distanceToRunway < onRunwayThreshold) {
          if (altitude <= 0) {
            // en calle moviendose [azul] (no tiene porqué estar alineado a pista)
            return [0, 75, 100];
          }
      } // está llegando a pista desde lejos
      if(distanceToRunway < proximityThreshold) {
        if (verticalRate < 0 && altitude < altitudeThreshold) {
          // Llegando al aeropuerto [Amarillo]
          return [100, 100, 0];
        } else if(verticalRate >= 0 && altitude > 200 && speed > 0) {
          // Saliendo del aeropuerto [Verde]
          return [0, 100, 0];
        }
      }
      
    }

    if (altitude <= 0 && distanceToRunway < 1500) {
      // en calle moviendose [azul] (no tiene porqué estar alineado a pista)
      return [0, 75, 100];
    }
    
    return [100, 100, 0];
  }

  /**
   * Funktion liefert die passende Farbe zu einer Hoehe in ft
   * @param altitude              Hoehe in ft
   * @param onGround              Boolean, ob Flugzeug on ground ist
   * @param asHex                 Boolean, ob hex code zurückgegeben werden soll
   * @param isMarked              Boolean, ob Flugzeug markiert ist
   * @param isCesium              Boolean, ob return-Wert für Cesium ist
   * @param isReentered           Boolean, ob Flugzeug reentered ist
   * @returns {string | []}       hex code oder rgb-Array
   */
  static getColorFromAltitude(
    altitude: number,
    onGround: boolean,
    asHex: boolean,
    isMarked: boolean,
    isCesium: boolean,
    isReentered: boolean,
    latitude: number,
    longitude: number,
    verticalRate: number,
    track: number,
    speed: number,
    typeDesignator ?: string,
  ): any {
    let rgb: number[];
    let color_mode = Storage.getPropertyFromLocalStorage('aircraftColors', true)

    if (isReentered || altitude == null) {
      rgb = [0, 0, 0];
    }

    if(color_mode === true){
      rgb = this.eleccion_color(latitude, longitude, altitude, verticalRate, track, speed);
    } else if (altitude <= 0 || onGround === true) {
      rgb = [50, 50, 50];
    } else if (altitude > 0 && altitude <= 1000) {
      rgb = [100, 50, 0];
    } else if (altitude > 1000 && altitude <= 5000) {
      rgb = [100, 100, 0];
    } else if (altitude > 5000 && altitude <= 10000) {
      rgb = [0, 100, 0];
    } else if (altitude > 10000 && altitude <= 20000) {
      rgb = [0, 75, 100];
    } else if (altitude > 20000 && altitude <= 30000) {
      rgb = [0, 50, 100];
    } else if (altitude > 30000 && altitude <= 40000) {
      rgb = [50, 0, 100];
    } else if (altitude > 40000 && altitude <= 1000000) {
      rgb = [100, 0, 0];
    } else if (altitude > 1000000) {
      rgb = [100, 100, 100];
    } else {
      rgb = [25, 25, 25];
    }

    if (isCesium) {
      let colorAsHex = Markers.rgbToHex(rgb[0], rgb[1], rgb[2]);
      let rgba = Cesium.Color.fromCssColorString(colorAsHex).withAlpha(1.0);
      return rgba;
    }

    if (typeDesignator && 
      (typeDesignator.toLowerCase() == 'per' || typeDesignator.toLowerCase() == 'anm' || typeDesignator.toLowerCase() == 'veh')) {
      // Rojo
      rgb = [255, 0, 0];
    }

    if (isMarked) {
      // Erhöhe Helligkeit. Wenn Werte "0" sind, setze diese,
      // damit sich die Farben Rot, Grün, Blau auch in der Helligkeit ändern
      rgb = [
        Math.min(100, rgb[0] === 0 ? 25 * 1.5 : rgb[0] * 1.25),
        Math.min(100, rgb[1] === 0 ? 25 * 1.5 : rgb[1] * 1.25),
        Math.min(100, rgb[2] === 0 ? 25 * 1.5 : rgb[2] * 1.25),
      ];
    }

    if (asHex) {
      // Gebe Hex-String zurück
      return Markers.rgbToHex(rgb[0], rgb[1], rgb[2]);
    }

    // Rechne RGB-Werte für Wertebereich 0-255 um
    return [rgb[0] * 2.55, rgb[1] * 2.55, rgb[2] * 2.55];
  }

  /**
   * Wandelt eine RGB-Farbe in den entsprechenden Hex-Code als String um
   * @param r number
   * @param g number
   * @param b number
   * @returns string
   */
  static rgbToHex(r: number, g: number, b: number): string {
    r = r * 2.55;
    g = g * 2.55;
    b = b * 2.55;
    return (
      '#' +
      ((1 << 24) + (r << 16) + (g << 8) + b)
        .toString(16)
        .slice(1)
        .substring(0, 6)
    );
  }

  /**
   * Berechnet und gibt den Wert für cx und dx des glMarkers zurück
   * @param pngId
   * @returns number
   */
  static getSpriteX(pngId) {
    return pngId % Globals.glImapWidth;
  }

  /**
   * Berechnet und gibt den Wert für cy und dy des glMarkers zurück
   * @param pngId
   * @returns number
   */
  static getSpriteY(pngId) {
    return Math.floor(pngId / Globals.glImapWidth);
  }
}
