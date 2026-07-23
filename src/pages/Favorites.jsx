import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import { useFavorite } from "../context/FavoriteContext";
import Swal from "sweetalert2";

function Favorites() {
  const { favorites, removeFavorite, updateFavorite } = useFavorite();

  const [editingId, setEditingId] = useState(null);
  const [rating, setRating] = useState("");
  const [note, setNote] = useState("");

  const handleEdit = (meal) => {
    setEditingId(meal.idMeal);
    setRating(meal.personalRating || "");
    setNote(meal.note || "");
  };

  const handleSave = () => {
    updateFavorite(editingId, rating, note);

    Swal.fire({
      icon: "success",
      title: "Berhasil",
      text: "Favorite berhasil diperbarui",
      timer: 1500,
      showConfirmButton: false,
    });

    setEditingId(null);
  };

  return (
    <MainLayout>
      <h2 className="mb-4">❤️ Favorite Meals</h2>

      {favorites.length === 0 ? (
        <div className="alert alert-info">Belum ada makanan favorit.</div>
      ) : (
        <div className="row">
          {favorites.map((meal) => (
            <div className="col-lg-4 mb-4" key={meal.idMeal}>
              <div className="card h-100 shadow">
                <img
                  src={meal.strMealThumb}
                  className="card-img-top"
                  alt={meal.strMeal}
                />

                <div className="card-body">
                  <h5>{meal.strMeal}</h5>

                  <p>
                    <strong>Category:</strong> {meal.strCategory}
                  </p>

                  <p>
                    <strong>Area:</strong> {meal.strArea}
                  </p>

                  {editingId === meal.idMeal ? (
                    <>
                      <input
                        className="form-control mb-2"
                        placeholder="Rating (1-5)"
                        value={rating}
                        onChange={(e) => setRating(e.target.value)}
                      />

                      <textarea
                        className="form-control mb-2"
                        rows="3"
                        placeholder="Catatan pribadi..."
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                      />

                      <button
                        className="btn btn-success w-100"
                        onClick={handleSave}
                      >
                        Simpan
                      </button>
                    </>
                  ) : (
                    <>
                      <p>
                        <strong>Rating:</strong> {meal.personalRating || "-"}
                      </p>

                      <p>
                        <strong>Catatan:</strong> {meal.note || "-"}
                      </p>

                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-warning w-100"
                          onClick={() => handleEdit(meal)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-danger w-100"
                          onClick={() => {
                            removeFavorite(meal.idMeal);

                            Swal.fire({
                              icon: "success",
                              title: "Berhasil",
                              text: "Favorite dihapus",
                              timer: 1500,
                              showConfirmButton: false,
                            });
                          }}
                        >
                          Hapus
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </MainLayout>
  );
}

export default Favorites;
