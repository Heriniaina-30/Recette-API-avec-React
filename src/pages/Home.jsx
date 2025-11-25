import { useState } from "react";
import { searchRecipes } from "../services/api";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipesCard";
import { motion } from "framer-motion";

function Home() {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setLoading(true);
    const data = await searchRecipes(query);
    setRecipes(data.meals || []);
    setLoading(false);
  };

  return (
    <div className="max-w-screen-lg mx-auto px-4 py-10">
      <motion.section
        className="mx-auto max-w-2xl bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg -mt-6 p-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 text-center">
          Cherche ta recette préférée
        </h2>
        <p className="text-center text-gray-600 mt-2">Explorez des milliers de recettes du monde entier</p>

        <div className="mt-6">
          <SearchBar onSearch={handleSearch} />
        </div>
      </motion.section>

      {loading && (
        <motion.div
          className="text-center mt-8"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <p className="text-lg text-gray-600">⏳ Chargement des recettes...</p>
        </motion.div>
      )}

      {recipes.length > 0 && (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {recipes.map((recipe, index) => (
            <motion.div
              key={recipe.idMeal}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
            >
              <RecipeCard recipe={recipe} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {!loading && recipes.length === 0 && (
        <motion.div
          className="text-center mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-lg text-gray-500">🔍 Commencez votre recherche</p>
        </motion.div>
      )}
    </div>
  );
}

export default Home;
