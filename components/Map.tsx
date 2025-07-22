import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const popupRef = useRef(new maplibregl.Popup({ closeButton: false, closeOnClick: false }));

  useEffect(() => {
    let map: maplibregl.Map;
    let isMounted = true;

    async function initializeMap() {
      // Fetch GeoJSON and crime data in parallel
      const [geoRes, crimeRes] = await Promise.all([
        fetch('/data/cantons.geojson'),
        fetch('/data/crime-per-canton-mock.json')
      ]);
      const geojson = await geoRes.json();
      const crimeData = await crimeRes.json();

      // Merge crime data into GeoJSON features
      if (geojson && Array.isArray(geojson.features)) {
        geojson.features.forEach((f: any) => {
          // Use f.id for canton abbreviation if present, else fallback to properties.id
          const canton_abbreviation = f.id || f.properties?.id;
          f.properties = {
            ...f.properties,
            crime_rate: crimeData[canton_abbreviation] || 0,
          };
        });
      } else {
        console.error('GeoJSON data is invalid:', geojson);
        return;
      }

      if (!isMounted) return;

      map = new maplibregl.Map({
        container: mapContainer.current!,
        style: 'https://demotiles.maplibre.org/style.json',
        center: [8.3, 46.8],
        zoom: 7,
      });

      map.on('load', () => {
        map.addSource('cantons', {
          type: 'geojson',
          data: geojson,
        });

        map.addLayer({
          id: 'cantons-fill',
          type: 'fill',
          source: 'cantons',
          paint: {
            'fill-color': [
              'interpolate',
              ['linear'],
              ['get', 'crime_rate'],
              200, '#cfe8f3',
              400, '#7fcdbb',
              600, '#41b6c4',
              800, '#1d91c0',
              1000, '#0c2c84',
            ],
            'fill-opacity': 0.7,
          },
        });

        map.addLayer({
          id: 'cantons-outline',
          type: 'line',
          source: 'cantons',
          paint: {
            'line-color': '#1e40af',
            'line-width': 1,
          },
        });

        // Hover tooltip
        map.on('mousemove', 'cantons-fill', (e) => {
          map.getCanvas().style.cursor = 'pointer';
          const name = e.features?.[0]?.properties?.name;
          const rate = e.features?.[0]?.properties?.crime_rate;
          popupRef.current
            .setLngLat(e.lngLat)
            .setHTML(`<strong>${name}</strong><br>${rate} per 100k`)
            .addTo(map);
        });

        map.on('mouseleave', 'cantons-fill', () => {
          map.getCanvas().style.cursor = '';
          popupRef.current.remove();
        });
      });
    }

    initializeMap();

    return () => {
      isMounted = false;
      if (map) map.remove();
    };
  }, []);

  return (
    <div className="relative h-[80vh] mx-4">
      {/* Legend Overlay */}
      <div className="absolute top-4 right-4 z-10 bg-white p-2 rounded shadow text-sm">
        <div><span className="inline-block w-4 h-4 bg-blue-300 mr-2"></span>Low Crime</div>
        <div><span className="inline-block w-4 h-4 bg-blue-600 mr-2"></span>High Crime</div>
      </div>
      {/* Map Container */}
      {/* <div ref={mapContainer} className="absolute inset-0 rounded shadow" /> */}
      <div ref={mapContainer} className="h-[80vh] mx-4 rounded shadow" />
    </div>
  );
}