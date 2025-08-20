import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PlaylistCardProps {
  title: string;
  description: string;
  imageUrl: string;
  className?: string;
}

export const PlaylistCard = ({ title, description, imageUrl, className }: PlaylistCardProps) => {
  return (
    <div className={cn(
      "group bg-card hover:bg-secondary p-4 rounded-lg transition-smooth cursor-pointer relative",
      className
    )}>
      <div className="relative mb-4">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full aspect-square object-cover rounded-md shadow-lg"
        />
        <Button
          size="sm"
          className="absolute bottom-2 right-2 bg-spotify-green hover:bg-spotify-green-hover text-black rounded-full w-12 h-12 p-0 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
        >
          <Play className="w-5 h-5 ml-0.5" />
        </Button>
      </div>
      
      <h3 className="text-spotify-text font-semibold mb-2 truncate">{title}</h3>
      <p className="text-spotify-text-muted text-sm line-clamp-2">{description}</p>
    </div>
  );
};