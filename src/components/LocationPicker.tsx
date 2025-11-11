import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { MapPin } from 'lucide-react';

const MAPTILER_API_KEY = 'HWm8o58Zk7yx5sWSFk8Y';

interface LocationPickerProps {
  onLocationChange: (lat: number, lng: number, address?: string) => void;
  defaultLat?: number;
  defaultLng?: number;
}

const LocationPicker = ({ onLocationChange, defaultLat, defaultLng }: LocationPickerProps) => {
  const [showMap, setShowMap] = useState(false);
  const [position, setPosition] = useState({ lat: defaultLat || 0, lng: defaultLng || 0 });
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const marker = useRef<mapboxgl.Marker | null>(null);

  useEffect(() => {
    if (!showMap || !mapContainer.current) return;

    // Initialize map
    mapboxgl.accessToken = 'pk.unused';
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${MAPTILER_API_KEY}`,
      center: [position.lng || 0, position.lat || 0],
      zoom: position.lat !== 0 && position.lng !== 0 ? 13 : 2,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Get user's location if no default
    if (position.lat === 0 && position.lng === 0 && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (geoPosition) => {
          const { latitude, longitude } = geoPosition.coords;
          setPosition({ lat: latitude, lng: longitude });
          onLocationChange(latitude, longitude);
          map.current?.flyTo({ center: [longitude, latitude], zoom: 13 });
          addMarker(longitude, latitude);
        },
        (error) => {
          console.warn('Geolocation error:', error);
          // Default to a location if geolocation fails
          addMarker(0, 20);
        }
      );
    } else if (position.lat !== 0 || position.lng !== 0) {
      addMarker(position.lng, position.lat);
    }

    // Click to add marker
    map.current.on('click', (e) => {
      const { lng, lat } = e.lngLat;
      setPosition({ lat, lng });
      onLocationChange(lat, lng);
      addMarker(lng, lat);
    });

    return () => {
      map.current?.remove();
    };
  }, [showMap]);

  const addMarker = (lng: number, lat: number) => {
    if (marker.current) {
      marker.current.remove();
    }

    const el = document.createElement('div');
    el.innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="hsl(var(--primary))" stroke="white" stroke-width="1"/>
    </svg>`;

    marker.current = new mapboxgl.Marker({ element: el, draggable: true })
      .setLngLat([lng, lat])
      .addTo(map.current!);

    marker.current.on('dragend', () => {
      const lngLat = marker.current!.getLngLat();
      setPosition({ lat: lngLat.lat, lng: lngLat.lng });
      onLocationChange(lngLat.lat, lngLat.lng);
    });
  };

  if (!showMap) {
    return (
      <div className="space-y-2">
        <Label>Location (Optional)</Label>
        <Button
          type="button"
          variant="outline"
          className="w-full justify-start gap-2"
          onClick={() => setShowMap(true)}
        >
          <MapPin className="h-4 w-4" />
          {position.lat !== 0 && position.lng !== 0 
            ? `Location set: ${position.lat.toFixed(4)}, ${position.lng.toFixed(4)}`
            : 'Click to set your location'
          }
        </Button>
        <p className="text-xs text-muted-foreground">
          Adding your location helps find nearby players
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <Label>Location (Click or drag marker on map)</Label>
      <div ref={mapContainer} className="w-full h-[300px] rounded-lg border border-border" />
      <p className="text-xs text-muted-foreground">
        Click anywhere on the map or drag the marker to set your location
      </p>
    </div>
  );
};

export default LocationPicker;
