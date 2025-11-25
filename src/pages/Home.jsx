import { useState } from "react";
import { searchRecipes } from "../services/api";
import SearchBar from "../components/SearchBar";
import RecipesCard from "../components/RecipesCard";

function Home() {
  const [recipes, setRecipes] = useState([]);

  const handleSearch = async (query) => {
    const data = await searchRecipes(query);
    setRecipes(data.meals || []);
  };

  return (
    <div className="container mt-4">
      <SearchBar onSearch={handleSearch} />

      <div className="row mt-4">
        {recipes.map((recipe) => (
          <RecipesCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Home;
