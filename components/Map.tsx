import { useEffect, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const map = new maplibregl.Map({
      container: mapContainer.current!,
      style: 'https://demotiles.maplibre.org/style.json',
      center: [8.3, 46.8], // Center on Switzerland
      zoom: 7,
    });

    return () => map.remove();
  }, []);

  return <div ref={mapContainer} className="h-[80vh] mx-4 rounded shadow" />;
}