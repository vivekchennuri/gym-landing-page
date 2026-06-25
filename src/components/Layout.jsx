import Navbar from "./Navbar";
import Footer from "./Footer";

function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />

      <main className="grow pt-32">
        {children}
      </main>

      <Footer />
    </div>
  );
}

export default Layout;