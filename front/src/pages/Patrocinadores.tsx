import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Handshake } from "lucide-react";

const patrocinadores = [
  { nome: "Prefeitura de Sorocaba", categoria: "Ouro" },
  { nome: "Secretaria de Esportes", categoria: "Ouro" },
  { nome: "Empresa Parceira 1", categoria: "Prata" },
  { nome: "Empresa Parceira 2", categoria: "Prata" },
  { nome: "Empresa Parceira 3", categoria: "Bronze" },
  { nome: "Empresa Parceira 4", categoria: "Bronze" },
  { nome: "Empresa Parceira 5", categoria: "Bronze" },
  { nome: "Empresa Parceira 6", categoria: "Apoio" },
];

const Patrocinadores = () => {
  const categorias = ["Ouro", "Prata", "Bronze", "Apoio"];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Elementos decorativos nas diagonais */}
      <div className="corner-decoration-bl opacity-30" />
      <div className="corner-decoration-tr opacity-30" />

      <Header />
      <main className="pt-36 pb-16 relative z-10">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="w-16 h-16 gradient-lvsr rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Handshake className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Nossos <span className="text-gradient-lvsr">Patrocinadores</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Agradecemos a todos os parceiros que tornam possível a realização 
              dos nossos campeonatos e o desenvolvimento do voleibol na região.
            </p>
          </div>

          {categorias.map((categoria) => {
            const patrocinadoresCategoria = patrocinadores.filter(
              (p) => p.categoria === categoria
            );

            if (patrocinadoresCategoria.length === 0) return null;

            return (
              <div key={categoria} className="mb-12">
                <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <span
                    className={`w-4 h-4 rounded-full ${
                      categoria === "Ouro"
                        ? "bg-yellow-500"
                        : categoria === "Prata"
                        ? "bg-gray-400"
                        : categoria === "Bronze"
                        ? "bg-amber-700"
                        : "bg-primary"
                    }`}
                  />
                  Patrocínio {categoria}
                </h2>

                <div
                  className={`grid gap-6 ${
                    categoria === "Ouro"
                      ? "grid-cols-1 md:grid-cols-2"
                      : categoria === "Prata"
                      ? "grid-cols-2 md:grid-cols-3"
                      : "grid-cols-2 md:grid-cols-4"
                  }`}
                >
                  {patrocinadoresCategoria.map((patrocinador, index) => (
                    <div
                      key={index}
                      className={`bg-card border border-border rounded-xl flex items-center justify-center hover:border-primary/50 transition-colors ${
                        categoria === "Ouro"
                          ? "p-12 h-48"
                          : categoria === "Prata"
                          ? "p-8 h-36"
                          : "p-6 h-28"
                      }`}
                    >
                      <p
                        className={`text-foreground font-semibold text-center ${
                          categoria === "Ouro"
                            ? "text-xl"
                            : categoria === "Prata"
                            ? "text-lg"
                            : "text-sm"
                        }`}
                      >
                        {patrocinador.nome}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}

          <div className="mt-16 bg-card border border-border rounded-2xl p-8 md:p-12 text-center">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Quer ser um patrocinador?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Entre em contato conosco e faça parte dessa história. 
              Apoie o esporte e tenha sua marca associada ao voleibol da região.
            </p>
            <a
              href="mailto:contato@lvsr.com.br"
              className="gradient-lvsr text-primary-foreground px-8 py-4 rounded-xl font-semibold inline-block hover:opacity-90 transition-opacity"
            >
              Entre em Contato
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Patrocinadores;
