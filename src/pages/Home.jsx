import { useEffect, useMemo, useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Loading from "../components/Loading/Loading";
import CardMeal from "../components/CardMeal/CardMeal";
import SearchBar from "../components/SearchBar/SearchBar";
import Filter from "../components/Filter/Filter";
import Pagination from "../components/Pagination/Pagination";
import mealApi from "../services/mealApi";

function Home() {
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [sort, setSort] = useState("");

  const [page, setPage] = useState(1);

  const perPage = 8;

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const mealRes = await mealApi.get("/search.php?s=");
        const categoryRes = await mealApi.get("/categories.php");

        setMeals(mealRes.data.meals || []);
        setCategories(categoryRes.data.categories || []);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredMeals = useMemo(() => {
    let data = [...meals];

    // Search
    if (search !== "") {
      data = data.filter((meal) =>
        meal.strMeal.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // Filter Category
    if (selectedCategory !== "") {
      data = data.filter((meal) => meal.strCategory === selectedCategory);
    }

    // Sorting
    if (sort === "az") {
      data.sort((a, b) => a.strMeal.localeCompare(b.strMeal));
    }

    if (sort === "za") {
      data.sort((a, b) => b.strMeal.localeCompare(a.strMeal));
    }

    return data;
  }, [meals, search, selectedCategory, sort]);

  useEffect(() => {
    setPage(1);
  }, [search, selectedCategory, sort]);

  const total = filteredMeals.length;

  const lastIndex = page * perPage;
  const firstIndex = lastIndex - perPage;

  const currentMeals = filteredMeals.slice(firstIndex, lastIndex);

  return (
    <MainLayout>
      <div className="container py-4">
        <div className="text-center mb-5">
          <h1 className="display-5 fw-bold">🍽 Meal Explorer</h1>

          <p className="text-muted fs-5">
            Jelajahi berbagai makanan dari seluruh dunia
          </p>
        </div>

        <div className="row mb-4 g-3">
          <div className="col-md-4">
            <SearchBar onSearch={setSearch} />
          </div>

          <div className="col-md-4">
            <Filter
              categories={categories}
              selected={selectedCategory}
              setSelected={setSelectedCategory}
            />
          </div>

          <div className="col-md-4">
            <select
              className="form-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Default Sorting</option>

              <option value="az">Nama A-Z</option>

              <option value="za">Nama Z-A</option>
            </select>
          </div>
        </div>

        {loading ? (
          <Loading />
        ) : currentMeals.length === 0 ? (
          <div className="alert alert-warning text-center">
            Tidak ada makanan ditemukan.
          </div>
        ) : (
          <>
            <div className="row">
              {currentMeals.map((meal) => (
                <CardMeal key={meal.idMeal} meal={meal} />
              ))}
            </div>

            <Pagination
              page={page}
              setPage={setPage}
              total={total}
              perPage={perPage}
            />
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default Home;
