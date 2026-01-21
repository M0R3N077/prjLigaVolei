import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin } from "lucide-react";
import lvsrLogo from "@/assets/lvsr-logo-dark.png";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4">
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-1">
              <img src={lvsrLogo} alt="LVSR Logo" className="h-20 w-auto mb-6" />
              <p className="text-muted-foreground text-sm leading-relaxed">
                A maior liga de voleibol do interior paulista, promovendo o esporte e formando atletas desde as categorias de base.
              </p>
            </div>

            <div>
              <h4 className="text-primary font-bold text-sm uppercase tracking-wider mb-6">Navegação</h4>
              <nav className="flex flex-col gap-3">
                {[
                  { path: "/", label: "Início" },
                  { path: "/tabela", label: "Classificação" },
                  { path: "/calendario", label: "Calendário" },
                  { path: "/patrocinadores", label: "Patrocinadores" },
                ].map((link) => (
                  <Link 
                    key={link.path}
                    to={link.path} 
                    className="text-muted-foreground hover:text-primary text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div>
              <h4 className="text-primary font-bold text-sm uppercase tracking-wider mb-6">Categorias</h4>
              <div className="flex flex-col gap-2">
                {["Iniciantes", "Pré-mirim", "Mirim", "Infantil", "Infanto", "Juvenil", "Adulto", "Minobol"].map((cat) => (
                  <span key={cat} className="text-muted-foreground text-sm">{cat}</span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-primary font-bold text-sm uppercase tracking-wider mb-6">Contato</h4>
              <div className="flex flex-col gap-4">
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-primary text-sm transition-colors duration-300">
                  <MapPin className="w-4 h-4 text-primary" />
                  Sorocaba e Região - SP
                </a>
                <a href="mailto:contato@lvsr.com.br" className="flex items-center gap-3 text-muted-foreground hover:text-primary text-sm transition-colors duration-300">
                  <Mail className="w-4 h-4 text-primary" />
                  contato@lvsr.com.br
                </a>
                <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-primary text-sm transition-colors duration-300">
                  <Instagram className="w-4 h-4 text-primary" />
                  @lvsr_oficial
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {new Date().getFullYear()} Liga de Voleibol de Sorocaba e Região. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link to="/login" className="text-muted-foreground hover:text-primary text-sm transition-colors duration-300">
                Área Administrativa
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;