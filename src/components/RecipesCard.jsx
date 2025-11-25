import { Link } from 'react-router-dom';

function RecipesCard({ recipe }) {
    return (
        <div className="col-md-4 mb-3">
            <div className="card h-100">
                <img src={recipe.strMealThumb} className="card-img-top" alt={recipe.strMeal} />
                <div className="card-body">
                    <h5 className="card-title">{recipe.strMeal}</h5>
                    <Link to={`/recipe/${recipe.idMeal}`} className="btn btn-primary">
                        Voir details...
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default RecipesCard;