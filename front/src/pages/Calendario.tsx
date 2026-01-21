import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { useState } from "react";

const meses = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

const categorias = [
  "Todas",
  "Iniciantes",
  "Pré-mirim",
  "Mirim",
  "Infantil",
  "Infanto",
  "Juvenil",
  "Adulto",
  "Minobol A",
  "Minobol B",
  "Minobol C",
  "Minobol D",
];

const Calendario = () => {
  const [mesIndex, setMesIndex] = useState(new Date().getMonth());
  const [ano, setAno] = useState(new Date().getFullYear());
  const [categoriaFiltro, setCategoriaFiltro] = useState("Todas");
  const [eixoFiltro, setEixoFiltro] = useState<"todos" | "feminino" | "masculino">("todos");

  const nextMes = () => {
    if (mesIndex === 11) {
      setMesIndex(0);
      setAno((prev) => prev + 1);
    } else {
      setMesIndex((prev) => prev + 1);
    }
  };

  const prevMes = () => {
    if (mesIndex === 0) {
      setMesIndex(11);
      setAno((prev) => prev - 1);
    } else {
      setMesIndex((prev) => prev - 1);
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Elementos decorativos nas diagonais */}
      <div className="corner-decoration-bl opacity-30" />
      <div className="corner-decoration-tr opacity-30" />

      <Header />
      <main className="pt-36 pb-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8">
            <div className="w-16 h-16 gradient-lvsr rounded-2xl flex items-center justify-center mx-auto mb-6">
              <CalendarIcon className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              <span className="text-gradient-lvsr">Calendário</span>
            </h1>
            <p className="text-muted-foreground">
              Acompanhe todos os jogos e eventos da liga
            </p>
          </div>

          {/* Filtros */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-primary" />
              <h3 className="font-semibold text-foreground">Filtros</h3>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Filtro Eixo */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Eixo</label>
                <div className="flex bg-muted rounded-lg p-1">
                  {["todos", "feminino", "masculino"].map((e) => (
                    <button
                      key={e}
                      onClick={() => setEixoFiltro(e as typeof eixoFiltro)}
                      className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        eixoFiltro === e
                          ? "gradient-lvsr text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {e.charAt(0).toUpperCase() + e.slice(1)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtro Categoria */}
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Categoria</label>
                <select
                  value={categoriaFiltro}
                  onChange={(e) => setCategoriaFiltro(e.target.value)}
                  className="w-full bg-muted border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Navegação do Mês */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={prevMes}
              className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="bg-card border border-border rounded-xl px-8 py-3 min-w-[200px] text-center">
              <span className="text-lg font-semibold text-foreground">
                {meses[mesIndex]} {ano}
              </span>
            </div>
            <button
              onClick={nextMes}
              className="w-10 h-10 bg-card border border-border rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Área do Calendário - Placeholder */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-8">
            <h3 className="text-xl font-bold text-foreground mb-4">Calendário</h3>
            <div className="bg-muted/50 rounded-xl p-16 flex items-center justify-center border-2 border-dashed border-border">
              <p className="text-muted-foreground text-center">
                Área reservada para o calendário de jogos
                <br />
                <span className="text-sm">(Design em desenvolvimento)</span>
              </p>
            </div>
          </div>

          {/* Lista de Próximos Jogos - Placeholder */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="text-xl font-bold text-foreground mb-4">Próximos Jogos</h3>
            <div className="bg-muted/50 rounded-xl p-12 flex items-center justify-center border-2 border-dashed border-border">
              <p className="text-muted-foreground text-center">
                Área reservada para a lista de próximos jogos
                <br />
                <span className="text-sm">(Design em desenvolvimento)</span>
              </p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Calendario;
