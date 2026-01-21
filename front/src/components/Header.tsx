import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import lvsrLogo from "@/assets/lvsr-logo-dark.png";
import MatchesSlider from "./MatchesSlider";

const Header = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { path: "/", label: "Início" },
    { path: "/tabela", label: "Classificação" },
    { path: "/calendario", label: "Calendário" },
    { path: "/patrocinadores", label: "Patrocinadores" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-4">
            <img src={lvsrLogo} alt="LVSR Logo" className="h-14 w-auto" />
            <div className="hidden lg:block">
              <span className="text-foreground font-bold text-sm tracking-wider uppercase">
                Liga de Voleibol
              </span>
              <span className="block text-primary font-bold text-xs tracking-widest uppercase">
                Sorocaba e Região
              </span>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-2 text-sm font-semibold uppercase tracking-wide transition-all duration-300 ${
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-foreground/70 hover:text-foreground"
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="hidden md:flex gradient-lvsr text-primary-foreground px-6 py-2.5 text-sm font-bold uppercase tracking-wider hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-primary/25"
            >
              Área Admin
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-foreground p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 text-sm font-semibold uppercase tracking-wide ${
                  location.pathname === link.path
                    ? "text-primary bg-muted"
                    : "text-foreground/70"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="block mx-4 mt-4 gradient-lvsr text-primary-foreground px-6 py-3 text-sm font-bold uppercase tracking-wider text-center"
            >
              Área Admin
            </Link>
          </nav>
        )}
      </div>

      {/* Matches Slider */}
      <MatchesSlider />
    </header>
  );
};

export default Header;
