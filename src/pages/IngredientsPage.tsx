import { useState, useEffect } from 'react';
import SearchField from '../components/ui/SearchField';
import IngredientCard from '../components/IngredientCard';
import { Ingredient } from '../types';

export default function IngredientsPage() {
  const [ingredients, setIngredients] = useState<Ingredient[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/list.php?i=list')
      .then((res) => res.json())
      .then((data) => {
        setIngredients(data.meals || []);
        setLoading(false);
      });
  }, []);

  const filteredIngredients = ingredients.filter((ing) =>
    ing.strIngredient.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <header className="mb-14 max-w-3xl">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-1 bg-blue-600 rounded-full"></div>
          <span className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] block">Developer Practical Task</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight leading-tight">
          Cari <span className="text-blue-600">Bahan Makanan</span> Untuk Menu Spesial Anda
        </h1>
      </header>

      <div className="mb-16">
        <SearchField 
          value={searchQuery} 
          onChange={setSearchQuery} 
          placeholder="Cari bahan makanan (misal: Chicken, Beef, Garlic)..." 
        />
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="aspect-[4/5] bg-gray-200 animate-pulse rounded-2xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {filteredIngredients.map((ing, index) => (
            <IngredientCard 
              key={ing.idIngredient} 
              name={ing.strIngredient} 
              delay={(index % 12) * 0.03} 
            />
          ))}
        </div>
      )}
      
      {!loading && filteredIngredients.length === 0 && (
        <div className="text-center py-32 bg-white rounded-[2rem] border border-gray-100 shadow-sm">
          <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Bahan tidak ditemukan</p>
          <button 
            onClick={() => setSearchQuery('')}
            className="mt-6 text-sm font-bold text-blue-600 hover:underline"
          >
            Reset Pencarian
          </button>
        </div>
      )}
    </div>
  );
}
