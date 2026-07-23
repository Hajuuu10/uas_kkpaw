import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

function MainLayout({ children }) {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="container-fluid flex-grow-1 py-4 px-3 px-md-4">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
