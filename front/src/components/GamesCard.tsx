import { Round } from "@/data/mockData";
import { ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

interface GamesCardProps {
  rounds: Round[];
}

const GamesCard = ({ rounds }: GamesCardProps) => {
  const navigate = useNavigate();
  const [currentRoundIndex, setCurrentRoundIndex] = useState(27); // Start at round 28 (index 27)
  const [showRoundDropdown, setShowRoundDropdown] = useState(false);

  const currentRound = rounds[currentRoundIndex];

  const handlePrevRound = () => {
    setCurrentRoundIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextRound = () => {
    setCurrentRoundIndex((prev) => Math.min(rounds.length - 1, prev + 1));
  };

  const handleMatchClick = (matchId: string) => {
    navigate(`/jogo?id=${matchId}`);
  };

  const handleRoundSelect = (index: number) => {
    setCurrentRoundIndex(index);
    setShowRoundDropdown(false);
  };

  if (!currentRound) return null;

  return (
    <div className="bg-primary rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="p-4 border-b border-primary-foreground/20">
        <h3 className="text-2xl font-bold text-primary-foreground text-center uppercase font-anton tracking-wider">
          Jogos
        </h3>
      </div>

      {/* Round Selector */}
      <div className="px-4 py-3 flex items-center justify-between bg-primary/80">
        <button
          onClick={handlePrevRound}
          disabled={currentRoundIndex === 0}
          className="w-8 h-8 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors disabled:opacity-50"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowRoundDropdown(!showRoundDropdown)}
            className="flex items-center gap-2 px-4 py-2 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
          >
            <span className="font-bold text-primary-foreground uppercase tracking-wide">
              Rodada {currentRound.number}
            </span>
            <ChevronDown className="w-4 h-4 text-primary-foreground" />
          </button>

          {showRoundDropdown && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-card border border-border rounded-lg shadow-xl max-h-60 overflow-y-auto z-50 w-40">
              {rounds.map((round, index) => (
                <button
                  key={round.number}
                  onClick={() => handleRoundSelect(index)}
                  className={`w-full px-4 py-2 text-left hover:bg-muted transition-colors ${
                    index === currentRoundIndex ? 'bg-primary text-primary-foreground' : 'text-foreground'
                  }`}
                >
                  Rodada {round.number}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={handleNextRound}
          disabled={currentRoundIndex === rounds.length - 1}
          className="w-8 h-8 flex items-center justify-center text-primary-foreground hover:bg-primary-foreground/10 rounded transition-colors disabled:opacity-50"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Matches */}
      <div className="divide-y divide-primary-foreground/10">
        {currentRound.matches.map((match) => (
          <div
            key={match.id}
            onClick={() => handleMatchClick(match.id)}
            className="p-4 hover:bg-primary-foreground/5 cursor-pointer transition-colors"
          >
            {/* Teams and Score */}
            <div className="flex items-center justify-center gap-3 mb-2">
              <div className="flex items-center gap-2">
                <span className="font-bold text-primary-foreground uppercase">
                  {match.homeTeam.shortName}
                </span>
                <span className="text-lg">{match.homeTeam.logo}</span>
              </div>

              {match.played ? (
                <div className="flex items-center gap-2 font-bold text-primary-foreground">
                  <span className="text-xl">{match.homeScore}</span>
                  <span className="text-sm">x</span>
                  <span className="text-xl">{match.awayScore}</span>
                </div>
              ) : (
                <span className="text-primary-foreground/70 text-sm font-medium">vs</span>
              )}

              <div className="flex items-center gap-2">
                <span className="text-lg">{match.awayTeam.logo}</span>
                <span className="font-bold text-primary-foreground uppercase">
                  {match.awayTeam.shortName}
                </span>
              </div>
            </div>

            {/* Date, Time and Location */}
            <div className="text-center text-xs text-primary-foreground/70">
              <p>{match.date} - {match.time}</p>
              <p>{match.location}</p>
              <p className="text-primary-foreground mt-1 font-medium uppercase tracking-wide text-[10px]">
                Ver Jogo &gt;
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GamesCard;
