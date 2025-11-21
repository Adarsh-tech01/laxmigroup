import { useState } from "react";
import HomePage from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Footer from "./pages/Footer";
import { Menu, X } from "lucide-react";

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderComponent = () => {
    switch (activePage) {
      case "home":
        return <HomePage />;
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "contact":
        return <Contact />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-100">

      {/* NAVBAR */}
      <nav className="bg-purple-600 shadow-lg fixed top-0 left-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-4">

          {/* NAVBAR WRAPPER */}
          <div className="flex justify-between items-center h-16">

            {/* LOGO */}
            <div className="text-2xl font-bold text-white">
              Laxmi Group
            </div>

            {/* DESKTOP NAV */}
            <div className="hidden md:flex space-x-4">

              <button
                onClick={() => setActivePage("home")}
                className={`px-4 py-2 rounded-lg transition ${
                  activePage === "home"
                    ? "bg-blue-500 text-white"
                    : "text-white hover:bg-purple-500"
                }`}
              >
                Home
              </button>

              <button
                onClick={() => setActivePage("about")}
                className={`px-4 py-2 rounded-lg transition ${
                  activePage === "about"
                    ? "bg-pink-500 text-white"
                    : "text-white hover:bg-purple-500"
                }`}
              >
                About
              </button>

              <button
                onClick={() => setActivePage("services")}
                className={`px-4 py-2 rounded-lg transition ${
                  activePage === "services"
                    ? "bg-green-500 text-white"
                    : "text-white hover:bg-purple-500"
                }`}
              >
                Services
              </button>

              <button
                onClick={() => setActivePage("contact")}
                className={`px-4 py-2 rounded-lg transition ${
                  activePage === "contact"
                    ? "bg-orange-500 text-white"
                    : "text-white hover:bg-purple-500"
                }`}
              >
                Contact
              </button>

            </div>

            {/* MOBILE MENU BUTTON */}
            <button
              className="text-white md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

          </div>
        </div>

        {/* MOBILE NAV MENU */}
        <div
          className={`md:hidden bg-purple-700 overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? "max-h-64" : "max-h-0"
          }`}
        >
          <div className="flex flex-col px-4 py-4 space-y-3 text-white">

            <button
              onClick={() => {
                setActivePage("home");
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded ${
                activePage === "home" ? "bg-blue-500" : "bg-purple-600"
              }`}
            >
              Home
            </button>

            <button
              onClick={() => {
                setActivePage("about");
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded ${
                activePage === "about" ? "bg-pink-500" : "bg-purple-600"
              }`}
            >
              About
            </button>

            <button
              onClick={() => {
                setActivePage("services");
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded ${
                activePage === "services" ? "bg-green-500" : "bg-purple-600"
              }`}
            >
              Services
            </button>

            <button
              onClick={() => {
                setActivePage("contact");
                setMobileMenuOpen(false);
              }}
              className={`py-2 rounded ${
                activePage === "contact" ? "bg-orange-500" : "bg-purple-600"
              }`}
            >
              Contact
            </button>

          </div>
        </div>
      </nav>

      {/* PAGE CONTENT */}
      <main className="flex-grow mt-20 px-4">
        {renderComponent()}
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
