import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Youtube, Utensils, Globe, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { MealDetail } from '../types';

export default function MealDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [meal, setMeal] = useState<MealDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    
    setLoading(true);
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.meals && data.meals.length > 0) {
          setMeal(data.meals[0]);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-500"></div>
      </div>
    );
  }

  if (!meal) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center gap-4">
        <p className="text-xl text-gray-500">Meal not found.</p>
        <Link to="/" className="text-red-500 hover:underline">Go back home</Link>
      </div>
    );
  }

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-16">
      <nav className="flex items-center space-x-3 text-[10px] uppercase tracking-[0.2em] font-black text-gray-400 mb-12 overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/" className="hover:text-blue-600 transition-colors">Home</Link>
        <span className="text-gray-300 font-normal">/</span>
        <button onClick={() => navigate(-1)} className="hover:text-blue-600 transition-colors uppercase">Foods</button>
        <span className="text-gray-300 font-normal">/</span>
        <span className="text-blue-600 truncate">{meal.strMeal}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
        {/* Left Column: Image and Specs */}
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="lg:col-span-5 space-y-6"
        >
          <div className="p-4 bg-white border border-gray-200 rounded-3xl shadow-sm">
             <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-gray-100 ring-1 ring-gray-100">
                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  className="w-full h-full object-cover"
                />
             </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 flex flex-col items-center text-center">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Kategori</span>
                <span className="text-lg font-semibold text-gray-900 tracking-tight">{meal.strCategory}</span>
             </div>
             <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 flex flex-col items-center text-center">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-1">Asal</span>
                <span className="text-lg font-semibold text-gray-900 tracking-tight">{meal.strArea}</span>
             </div>
          </div>
        </motion.div>

        {/* Right Column: Details */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-7 space-y-12"
        >
          <header>
            <span className="text-sm font-bold text-blue-600 uppercase tracking-widest block mb-4">Detail Masakan</span>
            <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 tracking-tight leading-tight mb-8">
              {meal.strMeal}
            </h1>
          </header>

          <section>
             <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Instruksi Memasak</h2>
             <div className="text-lg text-gray-600 leading-relaxed max-w-none whitespace-pre-line font-medium">
               {meal.strInstructions}
             </div>
          </section>

          <section>
             <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 border-b border-gray-100 pb-2">Resep & Takaran</h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {ingredients.map((item, idx) => (
                <div key={idx} className="flex items-center p-4 bg-white border border-gray-200 rounded-xl hover:border-blue-300 hover:bg-blue-50/30 transition-colors shadow-sm group">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-4 group-hover:scale-125 transition-transform"></div>
                  <span className="text-sm font-bold text-gray-900 mr-2 tracking-tight">{item.measure}</span>
                  <span className="text-sm text-gray-500 font-medium">{item.ingredient}</span>
                </div>
              ))}
             </div>
          </section>
        </motion.div>
      </div>

      {/* Video Section */}
      {meal.strYoutube && (
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 pt-16 border-t border-gray-200 pb-16"
        >
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest block mb-2">Media Pembelajaran</span>
              <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Tutorial Video</h2>
            </div>
            <a 
              href={meal.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-6 py-3 border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50 transition-all flex items-center gap-2"
            >
              <Youtube className="w-4 h-4 text-red-600" /> Buka di YouTube
            </a>
          </div>
          
          <div className="bg-white p-4 border border-gray-200 rounded-3xl shadow-xl max-w-5xl mx-auto">
             <div className="relative aspect-video rounded-2xl overflow-hidden bg-black ring-1 ring-gray-100">
                <iframe
                    title={`${meal.strMeal} Tutorial`}
                    src={meal.strYoutube.replace('watch?v=', 'embed/')}
                    className="absolute inset-0 w-full h-full"
                    allowFullScreen
                />
             </div>
          </div>
        </motion.section>
      )}

      {/* Floating Status Indicator like in theme */}
      <div className="fixed bottom-8 right-8 z-50">
        <div className="bg-white px-4 py-2 rounded-full border border-gray-200 shadow-xl flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse-soft"></div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">Sistem Terkoneksi</span>
        </div>
      </div>
    </div>
  );
}
