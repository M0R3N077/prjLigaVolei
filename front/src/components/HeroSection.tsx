import { Link } from "react-router-dom";
import { Calendar, Trophy, ChevronDown } from "lucide-react";
import lvsrLogo from "@/assets/lvsr-logo-dark.png";

const HeroSection = () => {
  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background mt-44 pb-20">
      {/* Elementos decorativos nas diagonais */}
      <div className="corner-decoration-bl" />
      <div className="corner-decoration-tr" />
      

      <div className="container mx-auto px-4 relative z-10 text-center">
        {/* Logo */}
        <div className="mb-2 animate-fade-in">
          <img src={lvsrLogo} alt="LVSR Logo" className="h-32 md:h-40 w-auto mx-auto" />
        </div>

        <div className="inline-block mb-6 animate-fade-in">
          <span className="bg-primary/10 text-primary px-4 py-2 text-xs font-bold uppercase tracking-widest border border-primary/30 rounded-full">
            Temporada 2026
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-foreground mb-4 animate-fade-in tracking-normal">
          LIGA DE VOLEIBOL
        </h1>
        
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-8 animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <span className="text-gradient-lvsr">SOROCABA E REGIÃO</span>
        </h2>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 animate-fade-in font-light" style={{ animationDelay: "0.3s" }}>
          Promovendo o esporte e formando atletas há mais de uma década. 
          Acompanhe jogos, tabelas e resultados de todas as categorias.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.45s" }}>
          <Link
            to="/tabela"
            className="group gradient-lvsr text-primary-foreground px-10 py-4 font-bold flex items-center gap-3 hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 w-full sm:w-auto justify-center uppercase tracking-wide rounded-lg"
          >
            Classificação
          </Link>

          <Link
            to="/calendario"
            className="group bg-foreground/5 border-2 border-foreground/20 text-foreground px-10 py-4 font-bold flex items-center gap-3 hover:bg-foreground/10 hover:border-foreground/30 transition-all duration-300 w-full sm:w-auto justify-center uppercase tracking-wide rounded-lg"
          >
            Calendário
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-10 animate-fade-in" style={{ animationDelay: "0.6s" }}>
          {[
            { value: "11", label: "Categorias" },
            { value: "2", label: "Eixos" },
            { value: "30+", label: "Entidades" },
            { value: "200+", label: "Jogos/Ano" },
          ].map((stat) => (
            <div 
              key={stat.label}
              className="relative group"
            >
              <div className="absolute inset-0 gradient-lvsr opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
              <div className="relative bg-card border border-border p-6 md:p-8 group-hover:border-primary/50 transition-all duration-300 rounded-xl">
                <p className="text-4xl md:text-5xl font-black text-primary mb-1">{stat.value}</p>
                <p className="text-muted-foreground text-sm uppercase tracking-wider font-medium group-hover:text-primary-foreground transition-colors">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button 
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </button>
    </section>
  );
};

export default HeroSection;
