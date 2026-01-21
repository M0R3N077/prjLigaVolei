import { Standing } from "@/data/mockData";
import { useNavigate } from "react-router-dom";

interface StandingsTableProps {
  standings: Standing[];
}

const StandingsTable = ({ standings }: StandingsTableProps) => {
  const navigate = useNavigate();

  const handleRowClick = (teamId: string) => {
    navigate(`/time?id=${teamId}`);
  };

  return (
    <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-primary/50 scrollbar-track-transparent">
      {/* Table Container with minimum width for horizontal scroll on mobile */}
      <div className="min-w-[600px]">
        {/* Table Header - Sticky for mobile scroll */}
        <div className="grid grid-cols-[40px_minmax(120px,1fr)_50px_36px_36px_36px_36px_36px_36px] gap-1 px-4 py-3 text-xs md:text-sm font-bold uppercase tracking-wider border-b-2 border-primary/30 bg-card sticky top-0 z-10">
          <span className="text-center text-foreground/70">Pos</span>
          <span className="text-foreground/70">Classificação</span>
          <span className="text-center text-foreground/70">PTS</span>
          <span className="text-center text-foreground/70">J</span>
          <span className="text-center text-foreground/70">V</span>
          <span className="text-center text-foreground/70">D</span>
          <span className="text-center text-foreground/70">SG</span>
          <span className="text-center text-foreground/70">SP</span>
          <span className="text-center text-foreground/70">SS</span>
        </div>

        {/* Table Body - No max-height on desktop, allows natural height */}
        <div className="max-h-[60vh] md:max-h-none overflow-y-auto md:overflow-y-visible">
          {standings.map((standing, index) => (
            <div
              key={standing.team.id}
              onClick={() => handleRowClick(standing.team.id)}
              className={`grid grid-cols-[40px_minmax(120px,1fr)_50px_36px_36px_36px_36px_36px_36px] gap-1 px-4 py-3 cursor-pointer transition-all hover:brightness-110 ${
                index % 2 === 0 ? 'bg-primary' : 'bg-primary/90'
              }`}
            >
              <span className="text-center font-bold text-primary-foreground text-base md:text-lg">
                {standing.position}
              </span>
              <div className="flex items-center gap-2 md:gap-3 min-w-0">
                <span className="text-lg md:text-xl flex-shrink-0">{standing.team.logo}</span>
                <span className="font-semibold text-primary-foreground text-sm md:text-base truncate">
                  {standing.team.name}
                </span>
              </div>
              <span className="text-center font-bold text-primary-foreground text-base md:text-lg">
                {standing.pts}
              </span>
              <span className="text-center text-primary-foreground text-sm md:text-base">{standing.j}</span>
              <span className="text-center text-primary-foreground text-sm md:text-base">{standing.v}</span>
              <span className="text-center text-primary-foreground text-sm md:text-base">{standing.d}</span>
              <span className="text-center text-primary-foreground text-sm md:text-base">{standing.sg}</span>
              <span className="text-center text-primary-foreground text-sm md:text-base">{standing.sp}</span>
              <span className="text-center text-primary-foreground text-sm md:text-base">{standing.ss}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StandingsTable;
