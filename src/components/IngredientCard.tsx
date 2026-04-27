import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface IngredientCardProps {
  name: string;
  delay?: number;
}

export default function IngredientCard({ name, delay = 0 }: IngredientCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Link
        to={`/ingredient/${name}`}
        className="group block p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-xl hover:border-blue-600 hover:-translate-y-1 transition-all duration-300"
      >
        <div className="aspect-square mb-4 overflow-hidden rounded-xl bg-gray-50 flex items-center justify-center p-4 relative">
          <img
            src={`https://www.themealdb.com/images/ingredients/${name}.png`}
            alt={name}
            className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-500 z-10"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://www.themealdb.com/images/ingredients/Lime.png'; 
            }}
          />
          <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-40 transition-opacity" />
        </div>
        <span className="text-sm font-bold text-gray-800 block text-center truncate group-hover:text-blue-600 transition-colors">
          {name}
        </span>
      </Link>
    </motion.div>
  );
}
