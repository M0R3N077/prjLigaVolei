import { Category, getCategoriesByGender } from "@/data/mockData";
import { ChevronRight, X } from "lucide-react";
import { useState, useRef, useEffect } from "react";

interface CategorySelectorProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const CategorySelector = ({ selectedCategory, onCategoryChange }: CategorySelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const femaleCategories = getCategoriesByGender('feminino');
  const maleCategories = getCategoriesByGender('masculino');

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategorySelect = (category: Category) => {
    onCategoryChange(category);
    setIsOpen(false);
  };

  const displayName = `${selectedCategory.name} ${selectedCategory.gender === 'feminino' ? 'Feminino' : 'Masculino'}`;

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 group"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-primary uppercase font-anton tracking-wide">
          {displayName}
        </h1>
        <ChevronRight 
          className={`w-8 h-8 text-primary transition-transform duration-200 ${
            isOpen ? 'rotate-90' : 'group-hover:translate-x-1'
          }`} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-4 bg-card border border-border rounded-2xl shadow-2xl z-50 min-w-[400px] max-h-[70vh] overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border bg-muted">
            <h3 className="font-bold text-foreground uppercase tracking-wide">
              Selecionar Modalidade
            </h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 hover:bg-background rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="overflow-y-auto max-h-[60vh]">
            {/* Feminino Section */}
            <div className="p-4">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">
                Feminino
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {femaleCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-4 py-3 rounded-xl text-left font-medium transition-all ${
                      selectedCategory.id === cat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-primary/10 text-foreground'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Masculino Section */}
            <div className="p-4 border-t border-border">
              <h4 className="text-sm font-bold text-primary uppercase tracking-wider mb-3">
                Masculino
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {maleCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => handleCategorySelect(cat)}
                    className={`px-4 py-3 rounded-xl text-left font-medium transition-all ${
                      selectedCategory.id === cat.id
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted hover:bg-primary/10 text-foreground'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategorySelector;
