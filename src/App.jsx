import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import { motion } from "framer-motion";

function App() {
  return (
    <BrowserRouter>
      <motion.header className="bg-gradient-to-r from-orange-500 to-yellow-500 shadow-md sticky top-0 z-50">
        <div className="max-w-screen-lg mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-semibold text-white">🍳 RecipeHub</h1>
          <p className="text-white text-sm opacity-90">Recettes rapides et savoureuses</p>
        </div>
      </motion.header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipe/:id" element={<RecipeDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
