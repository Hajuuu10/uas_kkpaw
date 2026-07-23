import Swal from "sweetalert2";
import { useFavorite } from "../../context/FavoriteContext";

function FavoriteButton({ meal }) {
  const { favorites, addFavorite, removeFavorite } = useFavorite();

  const isFavorite = favorites.some((item) => item.idMeal === meal.idMeal);

  const handleClick = () => {
    if (isFavorite) {
      removeFavorite(meal.idMeal);

      Swal.fire("Berhasil", "Favorite dihapus", "success");
    } else {
      addFavorite(meal);

      Swal.fire("Berhasil", "Favorite ditambahkan", "success");
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`btn ${isFavorite ? "btn-danger" : "btn-outline-danger"}`}
    >
      {isFavorite ? "♥ Favorite" : "♡ Favorite"}
    </button>
  );
}

export default FavoriteButton;
