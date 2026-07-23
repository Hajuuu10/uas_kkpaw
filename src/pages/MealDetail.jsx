import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import mealApi from "../services/mealApi";
import MainLayout from "../layouts/MainLayout";
import Loading from "../components/Loading/Loading";

function MealDetail() {
  const { id } = useParams();

  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getDetail() {
      try {
        const res = await mealApi.get(`/lookup.php?i=${id}`);

        if (res.data.meals) {
          setMeal(res.data.meals[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    getDetail();
  }, [id]);

  if (loading) return <Loading />;

  if (!meal) {
    return (
      <MainLayout>
        <h3 className="text-center mt-5">Data makanan tidak ditemukan.</h3>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="row g-4">
        <div className="col-lg-4">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-lg-8">
          <h2>{meal.strMeal}</h2>

          <hr />

          <p>
            <strong>Category :</strong> {meal.strCategory}
          </p>

          <p>
            <strong>Area :</strong> {meal.strArea}
          </p>

          <p>
            <strong>Tags :</strong> {meal.strTags ? meal.strTags : "-"}
          </p>

          <p>
            <strong>Youtube :</strong>{" "}
            {meal.strYoutube ? (
              <a href={meal.strYoutube} target="_blank" rel="noreferrer">
                Watch Video
              </a>
            ) : (
              "-"
            )}
          </p>

          <h4 className="mt-4">Instructions</h4>

          <p style={{ whiteSpace: "pre-line" }}>{meal.strInstructions}</p>
        </div>
      </div>
    </MainLayout>
  );
}

export default MealDetail;
