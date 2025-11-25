import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getRecipeById } from "../services/api";
import { motion } from "framer-motion";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRecipe() {
      const data = await getRecipeById(id);
      setRecipe(data.meals?.[0] || null);
      setLoading(false);
    }
    fetchRecipe();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-screen-lg mx-auto px-4 py-12 text-center">
        <p className="text-xl text-gray-600">⏳ Chargement de la recette...</p>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="max-w-screen-lg mx-auto px-4 py-12 text-center">
        <p className="text-xl text-red-600 mb-4">❌ Recette non trouvée</p>
        <Link to="/" className="btn-primary">Retour à l'accueil</Link>
      </div>
    );
  }

  const ingredients = Array.from({ length: 20 })
    .map((_, i) => ({
      ingredient: recipe[`strIngredient${i + 1}`],
      measure: recipe[`strMeasure${i + 1}`],
    }))
    .filter((item) => item.ingredient);

  return (
    <motion.div
      className="max-w-screen-lg mx-auto px-4 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Link to="/" className="text-orange-500 hover:text-orange-600 font-semibold mb-4 inline-flex items-center gap-2">
        ← Retour
      </Link>

      <motion.div
        className="bg-white rounded-2xl overflow-hidden shadow-xl"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-96 object-cover"
        />

        <div className="p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-6">
            {recipe.strMeal}
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                🥘 Ingrédients
              </h2>
              <ul className="space-y-2">
                {ingredients.map((item, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg hover:bg-orange-100 transition"
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    <span className="text-orange-500 font-bold">•</span>
                    <div>
                      <p className="font-semibold text-gray-800">{item.ingredient}</p>
                      <p className="text-sm text-gray-600">{item.measure}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                📝 Instructions
              </h2>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap bg-yellow-50 p-4 rounded-lg">
                {recipe.strInstructions}
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default RecipeDetails;
