const BaseUrl = 'https://www.themealdb.com/api/json/v1/1';

export async function searchRecipes(query = '') {
    const q = encodeURIComponent(query || '');
    const res = await fetch(`${BaseUrl}/search.php?s=${q}`);
    return res.json();
}

export async function getRecipeById(id) {
    const res = await fetch(`${BaseUrl}/lookup.php?i=${encodeURIComponent(id)}`);
    return res.json();
}