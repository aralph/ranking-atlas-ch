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
      map.addSource('cantons', {
        type: 'geojson',
        data: '/data/cantons.geojson',
      });

      map.addLayer({
        id: 'cantons-fill',
        type: 'fill',
        source: 'cantons',
        paint: {
          'fill-color': '#3b82f6',
          'fill-opacity': 0.4,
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

      map.on('mousemove', 'cantons-fill', (e) => {
        map.getCanvas().style.cursor = 'pointer';
        const name = e.features?.[0]?.properties?.name;
        if (name) {
          popupRef.current
            .setLngLat(e.lngLat)
            .setHTML(`<strong>${name}</strong>`)
            .addTo(map);
        }
      });

      map.on('mouseleave', 'cantons-fill', () => {
        map.getCanvas().style.cursor = '';
        popupRef.current.remove();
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