import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import SearchField from '../components/ui/SearchField';
import MealCard from '../components/MealCard';
import { Meal } from '../types';

export default function IngredientDetailPage() {
  const { name } = useParams();
  const [meals, setMeals] = useState<Meal[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!name) return;
    
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${name}`)
      .then((res) => res.json())
      .then((data) => {
        setMeals(data.meals || []);
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, [name]);

  const filteredMeals = meals.filter((meal) =>
    meal.strMeal.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <nav className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.2em] font-black text-gray-400 mb-12 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span className="text-gray-300 font-normal">/</span>
        <span className="text-gray-400">Foods</span>
        <span className="text-gray-300 font-normal">/</span>
        <span className="text-blue-600">{name}</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-10">
        <div className="max-w-xl">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-4">Recipes by Ingredient</span>
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight leading-tight">
            Menu <span className="text-blue-600">{name}</span> Pilihan
          </h1>
        </div>

        <div className="w-full md:w-80">
          <SearchField 
            value={searchQuery} 
            onChange={setSearchQuery} 
            placeholder="Cari masakan di sini..." 
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
           {[...Array(8)].map((_, i) => (
            <div key={i} className="aspect-video bg-gray-200 animate-pulse rounded-2xl"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {filteredMeals.map((meal, index) => (
            <MealCard
              key={meal.idMeal}
              id={meal.idMeal}
              name={meal.strMeal}
              thumbnail={meal.strMealThumb}
              delay={(index % 8) * 0.05}
            />
          ))}
        </div>
      )}

      {!loading && filteredMeals.length === 0 && (
        <div className="text-center py-32 bg-white rounded-[2rem] border border-gray-100 shadow-sm">
          <p className="text-xs font-black text-gray-400 uppercase tracking-[0.3em]">Masakan tidak ditemukan</p>
        </div>
      )}
    </div>
  );
}
