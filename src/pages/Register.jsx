import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";

function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const result = registerUser({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (result.success) {
      Swal.fire({
        icon: "success",
        title: "Register Berhasil",
        text: result.message,
      });

      navigate("/login");
    } else {
      Swal.fire({
        icon: "error",
        title: "Register Gagal",
        text: result.message,
      });
    }
  };

  return (
    <MainLayout>
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Register</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-3">
                <label>Nama</label>

                <input
                  className="form-control"
                  {...register("name", {
                    required: "Nama wajib diisi",
                  })}
                />

                <small className="text-danger">{errors.name?.message}</small>
              </div>

              <div className="mb-3">
                <label>Email</label>

                <input
                  type="email"
                  className="form-control"
                  {...register("email", {
                    required: "Email wajib diisi",
                  })}
                />

                <small className="text-danger">{errors.email?.message}</small>
              </div>

              <div className="mb-3">
                <label>Password</label>

                <input
                  type="password"
                  className="form-control"
                  {...register("password", {
                    required: "Password wajib diisi",
                    minLength: {
                      value: 6,
                      message: "Minimal 6 karakter",
                    },
                  })}
                />

                <small className="text-danger">
                  {errors.password?.message}
                </small>
              </div>

              <div className="mb-3">
                <label>Konfirmasi Password</label>

                <input
                  type="password"
                  className="form-control"
                  {...register("confirmPassword", {
                    required: "Konfirmasi password wajib diisi",
                    validate: (value) =>
                      value === watch("password") || "Password tidak sama",
                  })}
                />

                <small className="text-danger">
                  {errors.confirmPassword?.message}
                </small>
              </div>

              <button className="btn btn-success w-100">Register</button>
            </form>

            <hr />

            <p className="text-center">
              Sudah punya akun?
              <Link to="/login"> Login</Link>
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Register;
