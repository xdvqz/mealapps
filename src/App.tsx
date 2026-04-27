import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import IngredientsPage from './pages/IngredientsPage';
import IngredientDetailPage from './pages/IngredientDetailPage';
import MealDetailPage from './pages/MealDetailPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-white">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<IngredientsPage />} />
            <Route path="/ingredient/:name" element={<IngredientDetailPage />} />
            <Route path="/meal/:id" element={<MealDetailPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
