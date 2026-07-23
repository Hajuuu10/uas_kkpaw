import { useEffect, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import CardMeal from "../components/CardMeal/CardMeal";
import Loading from "../components/Loading/Loading";
import mealApi from "../services/mealApi";

function Search() {
  const [keyword, setKeyword] = useState("");
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const searchMeals = async () => {
      if (keyword.trim() === "") {
        setMeals([]);
        return;
      }

      setLoading(true);

      try {
        const response = await mealApi.get(`/search.php?s=${keyword}`);
        setMeals(response.data.meals || []);
      } catch (error) {
        console.error(error);
        setMeals([]);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(searchMeals, 500);

    return () => clearTimeout(timer);
  }, [keyword]);

  return (
    <MainLayout>
      <h2 className="mb-4">Search Meals</h2>

      <input
        type="text"
        className="form-control mb-4"
        placeholder="Search meal..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />

      {loading ? (
        <Loading />
      ) : (
        <div className="row">
          {meals.length > 0 ? (
            meals.map((meal) => <CardMeal key={meal.idMeal} meal={meal} />)
          ) : (
            <p className="text-center">No meals found.</p>
          )}
        </div>
      )}
    </MainLayout>
  );
}

export default Search;
