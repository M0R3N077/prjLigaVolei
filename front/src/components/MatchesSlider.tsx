import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface Match {
  id: number;
  date: string;
  time: string;
  homeTeam: string;
  awayTeam: string;
  homeScore?: number;
  awayScore?: number;
  isPlayed: boolean;
}

const matches: Match[] = [
  { id: 1, date: "18 Jan", time: "19:00", homeTeam: "Sorocaba FC", awayTeam: "Votorantim", homeScore: 3, awayScore: 1, isPlayed: true },
  { id: 2, date: "19 Jan", time: "15:30", homeTeam: "Araçoiaba", awayTeam: "Itu Volei", homeScore: 2, awayScore: 2, isPlayed: true },
  { id: 3, date: "20 Jan", time: "17:00", homeTeam: "Mairinque", awayTeam: "Salto", isPlayed: false },
  { id: 4, date: "20 Jan", time: "19:00", homeTeam: "Piedade", awayTeam: "Tapiraí", isPlayed: false },
  { id: 5, date: "21 Jan", time: "20:00", homeTeam: "São Roque", awayTeam: "Alumínio", isPlayed: false },
  { id: 6, date: "22 Jan", time: "18:00", homeTeam: "Ibiúna", awayTeam: "Capela", isPlayed: false },
  { id: 7, date: "23 Jan", time: "19:30", homeTeam: "Boituva", awayTeam: "Porto Feliz", isPlayed: false },
  { id: 8, date: "24 Jan", time: "17:00", homeTeam: "Cerquilho", awayTeam: "Tatuí", isPlayed: false },
];

const MatchesSlider = () => {
  return (
    <div className="w-full bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-3">
        <Carousel
          opts={{
            align: "start",
            loop: false,
          }}
          className="w-full"
        >
          <div className="flex items-center gap-2">
            <CarouselPrevious className="relative left-0 top-0 translate-y-0 h-8 w-8 border-border bg-background hover:bg-muted" />
            
            <CarouselContent className="-ml-2 flex-1">
              {matches.map((match) => (
                <CarouselItem key={match.id} className="pl-2 basis-auto">
                  <div className={`min-w-[160px] px-4 py-2 rounded-lg border transition-all cursor-pointer hover:border-primary/50 ${
                    match.isPlayed 
                      ? "bg-background border-border" 
                      : "bg-background border-primary/20"
                  }`}>
                    <p className="text-xs text-muted-foreground font-medium mb-1">
                      {match.date}, {match.time}
                    </p>
                    <div className="space-y-0.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-foreground truncate max-w-[100px]">
                          {match.homeTeam}
                        </span>
                        {match.isPlayed && (
                          <span className="text-xs font-bold text-primary">{match.homeScore}</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs font-semibold text-foreground truncate max-w-[100px]">
                          {match.awayTeam}
                        </span>
                        {match.isPlayed && (
                          <span className="text-xs font-bold text-primary">{match.awayScore}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselNext className="relative right-0 top-0 translate-y-0 h-8 w-8 border-border bg-background hover:bg-muted" />
          </div>
        </Carousel>
      </div>
    </div>
  );
};

export default MatchesSlider;
