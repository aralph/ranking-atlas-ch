import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const popupRef = useRef(new maplibregl.Popup({ closeButton: false, closeOnClick: false }));

  useEffect(() => {
    const map = new maplibregl.Map({
      container: mapContainer.current!,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [8.3, 46.8], // Center on Switzerland
      zoom: 7,
    });

    map.on('load', () => {
      // 🔹 Add source for canton shapes
      map.addSource('cantons', {
        type: 'geojson',
        data: '/data/cantons.geojson',
      });

      // 🔹 Load crime data JSON and use it to color cantons
      fetch('/data/crime-per-canton-mock.json')
        .then((res) => res.json())
        .then((crimeData) => {
          const source = map.getSource('cantons') as maplibregl.GeoJSONSource;
          const data = (source as any)._data as GeoJSON.FeatureCollection;

          console.log('Logging data:', data);
          console.log('Logging data.features:', data.features);

          if (data && Array.isArray(data.features)) {
            data.features.forEach((f) => {
              // GeoJSON stores canton abbreviation in 'id'
              // Example: "properties":{"name":"Thurgau"},"id":"TG"
              const canton_abbreviation = f.properties?.['id']; 
              f.properties = {
                ...f.properties,
                crime_rate: crimeData[canton_abbreviation] || 0,
              };
            });
          } else {
            console.error('GeoJSON data is invalid:', data);
          }


          source.setData(data);

          // 🔹 Fill layer based on crime_rate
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

          // 🔹 Hover tooltip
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
    });

    return () => map.remove();
  }, []);

  return (
    <div className="relative h-[80vh] mx-4">
      {/* Legend Overlay */}
      <div className="absolute top-4 right-4 z-10 bg-white p-2 rounded shadow text-sm">
        <div><span className="inline-block w-4 h-4 bg-blue-300 mr-2"></span>Low Crime</div>
        <div><span className="inline-block w-4 h-4 bg-blue-600 mr-2"></span>High Crime</div>
      </div>

      {/* Map Container */}
      <div ref={mapContainer} className="h-[80vh] mx-4 rounded shadow" />
    </div>
  );
}