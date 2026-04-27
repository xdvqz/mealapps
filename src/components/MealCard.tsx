import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

interface MealCardProps {
  id: string;
  name: string;
  thumbnail: string;
  delay?: number;
}

export default function MealCard({ id, name, thumbnail, delay = 0 }: MealCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
    >
      <Link
        to={`/meal/${id}`}
        className="group block bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-2xl hover:border-blue-500 transition-all duration-300 overflow-hidden h-full"
      >
        <div className="relative aspect-video overflow-hidden">
          <img
            src={thumbnail}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent group-hover:from-black/10 transition-all" />
        </div>
        <div className="p-5">
          <h3 className="text-base font-bold text-gray-800 group-hover:text-blue-600 transition-colors line-clamp-2 leading-snug">
            {name}
          </h3>
          <div className="mt-3 flex items-center text-[10px] uppercase tracking-widest font-bold text-blue-600">
            Lihat Resep
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
