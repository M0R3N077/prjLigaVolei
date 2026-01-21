import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StandingsTable from "@/components/StandingsTable";
import GamesCard from "@/components/GamesCard";
import CategorySelector from "@/components/CategorySelector";
import { useState } from "react";
import { Category, categories, getStandings, getRounds } from "@/data/mockData";

const Tabela = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(
    categories.find(c => c.id === 'infantil-fem') || categories[0]
  );

  const standings = getStandings(selectedCategory.id);
  const rounds = getRounds(selectedCategory.id);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Elementos decorativos nas diagonais */}
      <div className="corner-decoration-bl opacity-30" />
      <div className="corner-decoration-tr opacity-30" />

      <Header />
      <main className="pt-36 pb-16 relative z-10">
        <div className="container mx-auto px-4">
          {/* Category Selector */}
          <div className="mt-20 mb-10" >
            <CategorySelector
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            {/* Decorative line under title */}
            <div className="mt-3 flex gap-1">
              <div className="w-16 h-1.5 bg-primary rounded-full" />
              <div className="w-8 h-1.5 bg-primary/50 rounded-full" />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            {/* Standings Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-lg">
              <StandingsTable standings={standings} />
            </div>

            {/* Games Card */}
            <div className="lg:sticky lg:top-36 h-fit">
              <GamesCard rounds={rounds} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Tabela;
