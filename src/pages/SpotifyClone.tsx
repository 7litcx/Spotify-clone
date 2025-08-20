import { Sidebar } from "@/components/Sidebar";
import { MainContent } from "@/components/MainContent";
import { MusicPlayer } from "@/components/MusicPlayer";

export const SpotifyClone = () => {
  return (
    <div className="h-screen bg-spotify-black text-spotify-text flex overflow-hidden">
      <Sidebar />
      <MainContent />
      <MusicPlayer />
    </div>
  );
};