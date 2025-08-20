import { Play, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";

export const MusicPlayer = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-spotify-gray border-t border-border px-4 py-3 shadow-player">
      <div className="flex items-center justify-between">
        {/* Currently Playing */}
        <div className="flex items-center w-1/4">
          <div className="w-14 h-14 bg-secondary rounded mr-3">
            <div className="w-full h-full bg-gradient-to-br from-spotify-green to-spotify-gray rounded"></div>
          </div>
          <div>
            <p className="text-spotify-text font-medium text-sm">Midnight City</p>
            <p className="text-spotify-text-muted text-xs">M83</p>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="ml-4 text-spotify-text-muted hover:text-spotify-green"
          >
            <Heart className="w-4 h-4" />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex flex-col items-center w-2/4">
          <div className="flex items-center space-x-4 mb-2">
            <Button variant="ghost" size="sm" className="text-spotify-text-muted hover:text-spotify-text">
              <Shuffle className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" className="text-spotify-text hover:text-spotify-text">
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button 
              size="sm" 
              className="bg-spotify-green hover:bg-spotify-green-hover text-black rounded-full w-8 h-8 p-0"
            >
              <Play className="w-4 h-4 ml-0.5" />
            </Button>
            <Button variant="ghost" size="sm" className="text-spotify-text hover:text-spotify-text">
              <SkipForward className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="sm" className="text-spotify-text-muted hover:text-spotify-text">
              <Repeat className="w-4 h-4" />
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="flex items-center w-full max-w-lg space-x-2">
            <span className="text-xs text-spotify-text-muted">1:23</span>
            <Slider
              value={[30]}
              max={100}
              className="flex-1"
            />
            <span className="text-xs text-spotify-text-muted">4:12</span>
          </div>
        </div>

        {/* Volume Controls */}
        <div className="flex items-center w-1/4 justify-end">
          <Volume2 className="w-4 h-4 text-spotify-text-muted mr-2" />
          <Slider
            value={[70]}
            max={100}
            className="w-24"
          />
        </div>
      </div>
    </div>
  );
};