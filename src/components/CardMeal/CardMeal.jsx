import { Link } from "react-router-dom";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import "./CardMeal.css";

function CardMeal({ meal }) {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm">
        <img
          src={meal.strMealThumb}
          className="card-img-top"
          alt={meal.strMeal}
        />

        <div className="card-body d-flex flex-column">
          <h5 className="card-title">{meal.strMeal}</h5>

          <p className="text-muted mb-2">{meal.strCategory}</p>

          <div className="mt-auto">
            <Link
              to={`/meal/${meal.idMeal}`}
              className="btn btn-primary w-100 mb-2"
            >
              Detail
            </Link>

            <FavoriteButton meal={meal} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default CardMeal;
