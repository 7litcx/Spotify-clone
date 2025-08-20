import { Home, Search, Library, Plus, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { icon: Home, label: "Home", active: true },
  { icon: Search, label: "Search", active: false },
  { icon: Library, label: "Your Library", active: false },
];

const libraryItems = [
  { icon: Plus, label: "Create Playlist" },
  { icon: Heart, label: "Liked Songs" },
];

const playlists = [
  "Chill Vibes",
  "Top Hits 2024",
  "Rock Classics",
  "Jazz Essentials",
  "Workout Mix",
  "Study Focus",
  "Late Night Drives",
];

export const Sidebar = () => {
  return (
    <div className="w-64 bg-spotify-black h-full flex flex-col border-r border-border">
      {/* Main Navigation */}
      <div className="p-6">
        <div className="flex items-center mb-8">
          <div className="w-8 h-8 bg-spotify-green rounded-full flex items-center justify-center mr-3">
            <span className="text-black font-bold text-lg">♪</span>
          </div>
          <span className="text-spotify-text font-bold text-xl">Spotify</span>
        </div>
        
        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <button
              key={item.label}
              className={cn(
                "flex items-center w-full p-3 rounded-md text-left transition-smooth hover:bg-secondary",
                item.active 
                  ? "text-spotify-text bg-secondary" 
                  : "text-spotify-text-muted hover:text-spotify-text"
              )}
            >
              <item.icon className="w-6 h-6 mr-4" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Library Section */}
      <div className="px-6 flex-1">
        <div className="space-y-2 mb-6">
          {libraryItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center w-full p-2 text-spotify-text-muted hover:text-spotify-text transition-smooth"
            >
              <item.icon className="w-5 h-5 mr-4" />
              <span className="text-sm">{item.label}</span>
            </button>
          ))}
        </div>

        {/* Playlist List */}
        <div className="border-t border-border pt-4">
          <div className="space-y-1 max-h-60 overflow-y-auto">
            {playlists.map((playlist) => (
              <button
                key={playlist}
                className="block w-full text-left p-2 text-spotify-text-muted hover:text-spotify-text transition-smooth text-sm"
              >
                {playlist}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};