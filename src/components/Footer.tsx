import { ChefHat } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-10 mt-auto shadow-sm">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-4 mb-4 md:mb-0">
            <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-white text-[10px] font-bold">M</div>
            <span className="text-sm font-semibold tracking-tight text-gray-900">mealapp</span>
          </div>
          <p className="text-gray-400 text-xs font-medium">
            © {new Date().getFullYear()} CMLabs Meal Explorer.
          </p>
          <div className="mt-4 md:mt-0 flex space-x-6 text-[10px] uppercase tracking-widest font-bold text-gray-400">
            <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
