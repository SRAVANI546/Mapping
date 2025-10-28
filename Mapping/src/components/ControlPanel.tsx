import { Play, Pause, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ControlPanelProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onReset: () => void;
  disabled: boolean;
}

const ControlPanel = ({ isPlaying, onPlayPause, onReset, disabled }: ControlPanelProps) => {
  return (
    <div className="flex items-center gap-3">
      <Button
        onClick={onPlayPause}
        disabled={disabled}
        size="lg"
        className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow transition-all duration-300"
      >
        {isPlaying ? (
          <>
            <Pause className="mr-2 h-5 w-5" />
            Pause
          </>
        ) : (
          <>
            <Play className="mr-2 h-5 w-5" />
            Play
          </>
        )}
      </Button>
      <Button
        onClick={onReset}
        disabled={disabled}
        variant="secondary"
        size="lg"
        className="transition-all duration-300"
      >
        <RotateCcw className="mr-2 h-5 w-5" />
        Reset
      </Button>
    </div>
  );
};

export default ControlPanel;
