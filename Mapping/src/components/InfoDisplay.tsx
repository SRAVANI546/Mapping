import { MapPin, Clock, Gauge } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface RoutePoint {
  latitude: number;
  longitude: number;
  timestamp: string;
}

interface InfoDisplayProps {
  currentPoint: RoutePoint | null;
  speed: number;
  progress: number;
  totalPoints: number;
}

const InfoDisplay = ({ currentPoint, speed, progress, totalPoints }: InfoDisplayProps) => {
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <MapPin className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-1">Current Position</p>
            {currentPoint ? (
              <div className="space-y-1">
                <p className="text-sm font-mono text-foreground truncate">
                  Lat: {currentPoint.latitude.toFixed(6)}
                </p>
                <p className="text-sm font-mono text-foreground truncate">
                  Lng: {currentPoint.longitude.toFixed(6)}
                </p>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No data</p>
            )}
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-accent/20 rounded-lg">
            <Clock className="h-5 w-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">Timestamp</p>
            {currentPoint ? (
              <p className="text-sm font-mono text-foreground">
                {formatTime(currentPoint.timestamp)}
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">No data</p>
            )}
            <div className="mt-2">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>{progress}/{totalPoints}</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-1.5">
                <div
                  className="bg-primary h-1.5 rounded-full transition-all duration-300"
                  style={{ width: `${(progress / totalPoints) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Card className="p-4 bg-gradient-card backdrop-blur-sm border-border hover:border-primary/50 transition-all duration-300">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-primary/20 rounded-lg">
            <Gauge className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">Estimated Speed</p>
            <p className="text-2xl font-bold text-foreground">
              {speed.toFixed(1)}
              <span className="text-sm text-muted-foreground ml-1">km/h</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              Based on coordinate changes
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default InfoDisplay;
