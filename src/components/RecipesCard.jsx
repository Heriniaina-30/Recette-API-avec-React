import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function RecipeCard({ recipe }) {
  return (
    <motion.div
      className="card-recipe group p-0"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
    >
      <div className="relative overflow-hidden h-56 bg-gray-100">
        <img
          src={recipe.strMealThumb}
          alt={recipe.strMeal}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>

      <div className="p-4 bg-white">
        <h3 className="text-md font-semibold text-gray-800 line-clamp-2 mb-3">
          {recipe.strMeal}
        </h3>

        <Link
          to={`/recipe/${recipe.idMeal}`}
          className="inline-block mt-1 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg text-sm w-full text-center"
        >
          Voir détails →
        </Link>
      </div>
    </motion.div>
  );
}

export default RecipeCard;
