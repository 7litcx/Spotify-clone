import { PlaylistCard } from "./PlaylistCard";
import chillVibesImage from "@/assets/album-chill-vibes.jpg";
import topHitsImage from "@/assets/album-top-hits.jpg";
import rockClassicsImage from "@/assets/album-rock-classics.jpg";
import jazzEssentialsImage from "@/assets/album-jazz-essentials.jpg";

const featuredPlaylists = [
  {
    title: "Chill Vibes",
    description: "Relax and unwind with these smooth tracks",
    imageUrl: chillVibesImage,
  },
  {
    title: "Top Hits 2024",
    description: "The biggest songs right now",
    imageUrl: topHitsImage,
  },
  {
    title: "Rock Classics",
    description: "Timeless rock anthems that never get old",
    imageUrl: rockClassicsImage,
  },
  {
    title: "Jazz Essentials",
    description: "The best of jazz from legends to modern masters",
    imageUrl: jazzEssentialsImage,
  },
];

const recentlyPlayed = [
  {
    title: "Liked Songs",
    description: "654 liked songs",
    imageUrl: chillVibesImage,
  },
  {
    title: "Discover Weekly",
    description: "Your weekly mixtape of fresh music",
    imageUrl: topHitsImage,
  },
  {
    title: "Daily Mix 1",
    description: "Post Malone, The Weeknd, Dua Lipa and more",
    imageUrl: rockClassicsImage,
  },
  {
    title: "Release Radar",
    description: "Catch all the latest music from artists you follow",
    imageUrl: jazzEssentialsImage,
  },
];

export const MainContent = () => {
  const currentHour = new Date().getHours();
  const greeting = currentHour < 12 ? "Good morning" : currentHour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="flex-1 bg-gradient-to-b from-spotify-gray to-spotify-black overflow-y-auto">
      <div className="p-8 pb-32">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-spotify-text mb-6">{greeting}</h1>
          
          {/* Quick Access Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {recentlyPlayed.map((item) => (
              <div 
                key={item.title}
                className="flex items-center bg-secondary hover:bg-spotify-gray-light rounded-md overflow-hidden cursor-pointer group transition-smooth"
              >
                <img 
                  src={item.imageUrl} 
                  alt={item.title}
                  className="w-20 h-20 object-cover"
                />
                <div className="px-4 flex-1">
                  <p className="text-spotify-text font-semibold text-sm">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Featured Playlists */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-spotify-text">Made for you</h2>
            <button className="text-spotify-text-muted hover:text-spotify-text text-sm font-semibold transition-smooth">
              Show all
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {featuredPlaylists.map((playlist) => (
              <PlaylistCard
                key={playlist.title}
                title={playlist.title}
                description={playlist.description}
                imageUrl={playlist.imageUrl}
              />
            ))}
          </div>
        </section>

        {/* Recently Played */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-spotify-text">Recently played</h2>
            <button className="text-spotify-text-muted hover:text-spotify-text text-sm font-semibold transition-smooth">
              Show all
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {recentlyPlayed.map((playlist) => (
              <PlaylistCard
                key={playlist.title}
                title={playlist.title}
                description={playlist.description}
                imageUrl={playlist.imageUrl}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};