import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { MapPin, Search, Crosshair, Check } from 'lucide-react';
import { toast } from 'sonner';

const MAPTILER_API_KEY = 'HWm8o58Zk7yx5sWSFk8Y';
const WEBHOOK_URL = 'https://n8n-s73k.onrender.com/webhook-test/627cc33d-de66-4ea7-aed2-6fc5e2a27a08';

const Map = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const userMarker = useRef<mapboxgl.Marker | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [userLocation, setUserLocation] = useState<{ lng: number; lat: number; placeName: string } | null>(null);
  const [isLocating, setIsLocating] = useState(false);

  // Example ground locations
  const grounds = [
    { lng: 77.5946, lat: 12.9716, name: 'ArenaX Turf', type: 'Football' },
    { lng: 77.6012, lat: 12.9698, name: 'FitZone Ground', type: 'Cricket' },
    { lng: 77.5890, lat: 12.9750, name: 'PlayHub Sports', type: 'Multi-Sport' },
    { lng: 77.6050, lat: 12.9680, name: 'Victory Arena', type: 'Basketball' },
  ];

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    // Set a placeholder token to prevent Mapbox authentication errors
    // We're using MapTiler, so this token isn't actually used
    mapboxgl.accessToken = 'pk.unused';

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: `https://api.maptiler.com/maps/streets-v2/style.json?key=${MAPTILER_API_KEY}`,
      center: [77.5946, 12.9716], // Bangalore coordinates
      zoom: 12,
      attributionControl: false,
    });

    // Add navigation controls
    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add ground markers
    grounds.forEach(ground => {
      const el = document.createElement('div');
      el.className = 'ground-marker';
      el.style.cssText = `
        background-color: hsl(var(--primary));
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        cursor: pointer;
      `;

      new mapboxgl.Marker({ element: el })
        .setLngLat([ground.lng, ground.lat])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 })
            .setHTML(`<div class="p-2"><strong>${ground.name}</strong><br/><span class="text-sm">${ground.type}</span></div>`)
        )
        .addTo(map.current!);
    });

    // Request user location
    getUserLocation();

    return () => {
      map.current?.remove();
    };
  }, []);

  const getUserLocation = () => {
    setIsLocating(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { longitude, latitude } = position.coords;
          const placeName = await getPlaceName(longitude, latitude);
          
          setUserLocation({ lng: longitude, lat: latitude, placeName });
          
          if (map.current) {
            map.current.flyTo({ center: [longitude, latitude], zoom: 14 });
            addUserMarker(longitude, latitude, true);
          }
          
          setIsLocating(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          toast.error('Could not get your location. Please search for your area.');
          setIsLocating(false);
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      toast.error('Geolocation is not supported by your browser');
      setIsLocating(false);
    }
  };

  const addUserMarker = (lng: number, lat: number, draggable: boolean = true) => {
    if (userMarker.current) {
      userMarker.current.remove();
    }

    const el = document.createElement('div');
    el.className = 'user-marker';
    el.innerHTML = `<svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="hsl(var(--primary))" stroke="white" stroke-width="1"/>
    </svg>`;

    userMarker.current = new mapboxgl.Marker({ element: el, draggable })
      .setLngLat([lng, lat])
      .addTo(map.current!);

    if (draggable) {
      userMarker.current.on('dragend', async () => {
        const lngLat = userMarker.current!.getLngLat();
        const placeName = await getPlaceName(lngLat.lng, lngLat.lat);
        setUserLocation({ lng: lngLat.lng, lat: lngLat.lat, placeName });
        sendLocationToWebhook(lngLat.lng, lngLat.lat, placeName);
      });
    }
  };

  const getPlaceName = async (lng: number, lat: number): Promise<string> => {
    try {
      const response = await fetch(
        `https://api.maptiler.com/geocoding/${lng},${lat}.json?key=${MAPTILER_API_KEY}`
      );
      const data = await response.json();
      return data.features[0]?.place_name || 'Unknown location';
    } catch (error) {
      console.error('Error getting place name:', error);
      return 'Unknown location';
    }
  };

  const searchLocation = async () => {
    if (!searchQuery.trim()) return;

    try {
      const response = await fetch(
        `https://api.maptiler.com/geocoding/${encodeURIComponent(searchQuery)}.json?key=${MAPTILER_API_KEY}`
      );
      const data = await response.json();

      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;
        const placeName = data.features[0].place_name;

        setUserLocation({ lng, lat, placeName });
        
        if (map.current) {
          map.current.flyTo({ center: [lng, lat], zoom: 14 });
          addUserMarker(lng, lat, true);
        }

        toast.success('Location found!');
      } else {
        toast.error('Location not found. Try a different search.');
      }
    } catch (error) {
      console.error('Search error:', error);
      toast.error('Error searching location');
    }
  };

  const sendLocationToWebhook = async (lng: number, lat: number, placeName: string) => {
    try {
      await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        mode: 'no-cors',
        body: JSON.stringify({
          latitude: lat,
          longitude: lng,
          place_name: placeName,
          time: new Date().toISOString(),
        }),
      });
      console.log('Location sent to webhook:', { lat, lng, placeName });
    } catch (error) {
      console.error('Error sending to webhook:', error);
    }
  };

  const confirmLocation = () => {
    if (userLocation) {
      sendLocationToWebhook(userLocation.lng, userLocation.lat, userLocation.placeName);
      toast.success('Location confirmed!');
    }
  };

  return (
    <div className="relative w-full h-full flex flex-col">
      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 z-10 flex gap-2">
        <div className="flex-1 flex gap-2 bg-background rounded-lg shadow-lg p-2">
          <Input
            type="text"
            placeholder="Search for places or grounds..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
            className="border-0 focus-visible:ring-0"
          />
          <Button size="icon" onClick={searchLocation}>
            <Search className="h-4 w-4" />
          </Button>
        </div>
        <Button
          size="icon"
          variant="secondary"
          onClick={getUserLocation}
          disabled={isLocating}
          className="shadow-lg"
        >
          <Crosshair className={`h-4 w-4 ${isLocating ? 'animate-spin' : ''}`} />
        </Button>
      </div>

      {/* Map Container */}
      <div ref={mapContainer} className="flex-1 w-full h-full" />

      {/* Location Info & Confirm Button */}
      {userLocation && (
        <div className="absolute bottom-4 left-4 right-4 z-10 bg-background rounded-lg shadow-lg p-4">
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{userLocation.placeName}</p>
              <p className="text-xs text-muted-foreground">
                {userLocation.lat.toFixed(6)}, {userLocation.lng.toFixed(6)}
              </p>
            </div>
            <Button onClick={confirmLocation} size="sm" className="flex-shrink-0">
              <Check className="h-4 w-4 mr-2" />
              Confirm
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            Drag the pin to adjust your location
          </p>
        </div>
      )}
    </div>
  );
};

export default Map;
