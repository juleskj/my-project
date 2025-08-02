import useSWR from "swr";

const fetcher = (url) => fetch(url).then((res) => res.json());

const Recipes = () => {
  const { data, error, isLoading } = useSWR(
    "https://dummyjson.com/recipes",
    fetcher
  );

  if (error) return <div>Failed to load recipes.</div>;
  if (isLoading) return <div>Loading recipes...</div>;

  const renderStar = (recipeStars) => {
    let stars = [];
    for (let i = 0; i < Math.floor(recipeStars); i++) {
      const HTMLstar = `⭐`;
      stars.push(HTMLstar);
    }
    return stars;
  };

  // The actual recipes are in `data.recipes`
  return (
    <div>
      {data.recipes.map((recipe) => (
        <div key={recipe.id} style={{ marginBottom: "2rem" }}>
          <h2 className="mb-5 text-[2rem]">{recipe.name}</h2>
          <div className="grid grid-cols-2">
            <img
              className="h-auto w-[250px] rounded-md"
              src={recipe.image}
              alt={recipe.name}
              width={200}
            />

            <div className="h-ful">
              <p>
                <strong>Prep time:</strong> {recipe.prepTimeMinutes} min
              </p>
              <p>
                <strong>Cook time:</strong> {recipe.cookTimeMinutes} min
              </p>
              <p>
                <strong>Cuisine:</strong> {recipe.cuisine}
              </p>
              <p>
                <strong>Rating:</strong> {recipe.rating}
                {renderStar(recipe.rating)}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recipes;
