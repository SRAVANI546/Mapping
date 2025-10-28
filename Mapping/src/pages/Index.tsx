import { useState, useEffect } from 'react';
import VehicleMap from '@/components/VehicleMap';
import ControlPanel from '@/components/ControlPanel';
import InfoDisplay from '@/components/InfoDisplay';
import { Navigation } from 'lucide-react';

interface RoutePoint {
  latitude: number;
  longitude: number;
  timestamp: string;
}

const Index = () => {
  const [routeData, setRouteData] = useState<RoutePoint[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(0);

  useEffect(() => {
    // Fetch dummy route data
    fetch('/dummy-route.json')
      .then((response) => response.json())
      .then((data) => setRouteData(data))
      .catch((error) => console.error('Error loading route data:', error));
  }, []);

  useEffect(() => {
    if (!isPlaying || currentIndex >= routeData.length - 1) {
      if (currentIndex >= routeData.length - 1 && isPlaying) {
        setIsPlaying(false);
      }
      return;
    }

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev < routeData.length - 1) {
          // Calculate speed based on distance and time
          if (prev > 0) {
            const point1 = routeData[prev - 1];
            const point2 = routeData[prev];
            const distance = calculateDistance(
              point1.latitude,
              point1.longitude,
              point2.latitude,
              point2.longitude
            );
            const time1 = new Date(point1.timestamp).getTime();
            const time2 = new Date(point2.timestamp).getTime();
            const timeDiff = (time2 - time1) / 1000 / 3600; // hours
            const calculatedSpeed = distance / timeDiff;
            setSpeed(calculatedSpeed);
          }
          return prev + 1;
        }
        return prev;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [isPlaying, currentIndex, routeData]);

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Earth's radius in km
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
    setSpeed(0);
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3 animate-slide-up">
          <div className="p-3 bg-primary/20 rounded-lg">
            <Navigation className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Vehicle Tracker</h1>
            <p className="text-muted-foreground">Real-time vehicle movement simulation</p>
          </div>
        </div>

        {/* Info Display */}
        <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <InfoDisplay
            currentPoint={routeData[currentIndex] || null}
            speed={speed}
            progress={currentIndex + 1}
            totalPoints={routeData.length}
          />
        </div>

        {/* Map Container */}
        <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="bg-card rounded-lg border border-border overflow-hidden shadow-lg">
            <div className="h-[600px]">
              {routeData.length > 0 ? (
                <VehicleMap
                  routeData={routeData}
                  currentIndex={currentIndex}
                  isPlaying={isPlaying}
                />
              ) : (
                <div className="h-full flex items-center justify-center text-muted-foreground">
                  Loading route data...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Control Panel */}
        <div className="flex justify-center animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <ControlPanel
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onReset={handleReset}
            disabled={routeData.length === 0}
          />
        </div>
      </div>
    </div>
  );
};

export default Index;
