import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRecipeById } from "../services/api";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    async function fetchRecipe() {
      const data = await getRecipeById(id);
      setRecipe(data.meals[0]);
    }
    fetchRecipe();
  }, [id]);

  if (!recipe) return <p>Chargement...</p>;

  return (
    <div className="container mt-4">
      <h2>{recipe.strMeal}</h2>
      <img src={recipe.strMealThumb} alt="" className="img-fluid rounded mb-3" />

      <h4>Ingrédients</h4>
      <ul>
        {Array.from({ length: 20 })
          .map((_, i) => ({
            ingredient: recipe[`strIngredient${i+1}`],
            measure: recipe[`strMeasure${i+1}`]
          }))
          .filter(item => item.ingredient)
          .map((item, i) => (
            <li key={i}>{item.ingredient} - {item.measure}</li>
          ))}
      </ul>

      <h4 className="mt-3">Instructions</h4>
      <p>{recipe.strInstructions}</p>
    </div>
  );
}

export default RecipeDetails;
