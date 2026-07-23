import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import Swal from "sweetalert2";
import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const result = login(data.email, data.password);

    if (result.success) {
      Swal.fire({
        icon: "success",
        title: "Login Berhasil",
        text: result.message,
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/");
    } else {
      Swal.fire({
        icon: "error",
        title: "Login Gagal",
        text: result.message,
      });
    }
  };

  return (
    <MainLayout>
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">Login</h2>

            <form onSubmit={handleSubmit(onSubmit)}>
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

              <button className="btn btn-success w-100">Login</button>
            </form>

            <hr />

            <p className="text-center">
              Belum punya akun?
              <Link to="/register"> Register</Link>
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Login;
