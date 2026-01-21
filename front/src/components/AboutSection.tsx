import { Link } from "react-router-dom";
import { Users, Target, Award, Heart, Trophy, ChevronRight } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Users,
      title: "Comunidade",
      description: "Unindo atletas, técnicos e famílias em torno do voleibol.",
    },
    {
      icon: Target,
      title: "Desenvolvimento",
      description: "Formação de atletas desde as categorias de base até o adulto.",
    },
    {
      icon: Award,
      title: "Competição",
      description: "Campeonatos em múltiplas categorias e faixas etárias.",
    },
    {
      icon: Heart,
      title: "Paixão",
      description: "Promovendo o amor pelo esporte em toda a região.",
    },
  ];

  const categories = [
    "Iniciantes", "Pré-mirim", "Mirim", "Infantil", 
    "Infanto", "Juvenil", "Adulto", "Minobol A", 
    "Minobol B", "Minobol C", "Minobol D"
  ];

  return (
    <section className="py-24 gradient-lvsr relative overflow-hidden">
      {/* Elementos decorativos */}

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <span className="inline-block bg-gray-200 text-primary px-4 py-2 text-xs font-bold uppercase tracking-widest mb-6 rounded-full border border-primary/30">
            Sobre a Liga
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-foreground mb-6 tracking-normal ">
            MAIS QUE UMA LIGA,
            <br />
            <div className="h-2"></div>
            <span className="text-gray-200">UMA FAMÍLIA</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            A Liga de Voleibol de Sorocaba e Região é uma das maiores organizações 
            de voleibol do interior paulista.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden bg-card border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300"
            >
              <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-primary transition-all duration-300 rounded-l-xl" />
              <div className="w-14 h-14 gradient-lvsr rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          <div className="bg-card border border-border rounded-2xl p-10 md:p-12">
            <span className="inline-block bg-primary/10 text-primary px-3 py-1 text-xs font-bold uppercase tracking-widest mb-6 rounded-full">
              Competições
            </span>
            <h3 className="text-3xl md:text-4xl font-black text-foreground mb-6 tracking-tight">
              11 CATEGORIAS
            </h3>
            <p className="text-muted-foreground mb-8 text-lg">
              Nossa liga organiza competições desde os iniciantes até atletas adultos. 
              Cada categoria conta com fase de grupos, mata-mata e as tradicionais 
              taças Ouro, Prata e Bronze.
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="bg-muted border border-border text-muted-foreground px-4 py-2 text-sm font-medium rounded-full hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors duration-300 cursor-default"
                >
                  {cat}
                </span>
              ))}
            </div>
            <Link 
              to="/tabela" 
              className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all duration-300"
            >
              Ver classificação completa
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="relative overflow-hidden bg-card border border-border rounded-2xl p-10 md:p-12">
            <div className="absolute top-0 right-0 w-64 h-64 gradient-lvsr opacity-10 blur-3xl" />
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 gradient-lvsr rounded-xl flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-primary-foreground" />
                </div>
                <div>
                  <span className="block text-muted-foreground text-xs uppercase tracking-widest">Classificação Geral</span>
                  <span className="block text-foreground font-black text-2xl">TROFÉU EFICIÊNCIA</span>
                </div>
              </div>
              
              <p className="text-muted-foreground mb-8 text-lg">
                A classificação geral que soma todas as pontuações das entidades 
                em todas as categorias. O grande prêmio para as entidades mais 
                completas e competitivas da região.
              </p>

              <div className="grid grid-cols-3 gap-4 mb-8">
                {[
                  { position: "1º", color: "bg-yellow-500 text-foreground" },
                  { position: "2º", color: "bg-gray-400 text-foreground" },
                  { position: "3º", color: "bg-amber-700 text-primary-foreground" },
                ].map((item) => (
                  <div key={item.position} className={`${item.color} p-4 text-center font-black text-2xl rounded-xl`}>
                    {item.position}
                  </div>
                ))}
              </div>

              <Link 
                to="/tabela" 
                className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all duration-300"
              >
                Ver ranking completo
                <ChevronRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
