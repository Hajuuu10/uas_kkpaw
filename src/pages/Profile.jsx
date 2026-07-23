import MainLayout from "../layouts/MainLayout";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <MainLayout>
      <div className="card shadow p-5">
        <h2 className="mb-4">👤 Profile</h2>

        <table className="table">
          <tbody>
            <tr>
              <th>Nama</th>
              <td>{user?.name}</td>
            </tr>

            <tr>
              <th>Email</th>
              <td>{user?.email}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}

export default Profile;
