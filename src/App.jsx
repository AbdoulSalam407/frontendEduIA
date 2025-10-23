// src/App.jsx
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Barre de navigation */}
        <nav className="bg-white shadow-lg border-b border-blue-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex justify-between items-center py-4">
              {/* Logo et titre */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-md">
                  <span className="text-white font-bold text-sm">AI</span>
                </div>
                <div>
                  <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    EduAI
                  </span>
                  <span className="text-xs text-gray-500 block -mt-1">
                    Tutor
                  </span>
                </div>
              </div>

              {/* Liens de navigation */}
              <div className="flex space-x-8">
                <NavLink
                  to="/"
                  end
                  className={({ isActive }) =>
                    `font-medium flex items-center space-x-2 transition-all duration-200 px-4 py-2 rounded-lg ${
                      isActive
                        ? "text-blue-600 bg-blue-50 border border-blue-200"
                        : "text-gray-700 hover:text-blue-500 hover:bg-gray-50"
                    }`
                  }
                >
                  <span className="text-lg">🏠</span>
                  <span className="font-semibold">Accueil</span>
                </NavLink>

                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `font-medium flex items-center space-x-2 transition-all duration-200 px-4 py-2 rounded-lg ${
                      isActive
                        ? "text-blue-600 bg-blue-50 border border-blue-200"
                        : "text-gray-700 hover:text-blue-500 hover:bg-gray-50"
                    }`
                  }
                >
                  <span className="text-lg">ℹ️</span>
                  <span className="font-semibold">À propos</span>
                </NavLink>
              </div>
            </div>
          </div>
        </nav>

        {/* Contenu principal */}
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>

        {/* Pied de page */}
        <footer className="bg-white border-t border-blue-200 mt-16">
          <div className="max-w-6xl mx-auto px-4 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-2 mb-4 md:mb-0">
                <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">AI</span>
                </div>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  EduAI
                </span>
              </div>

              <div className="text-center md:text-right">
                <p className="text-gray-600 text-sm">
                  © {new Date().getFullYear()} EduAI – Développé par Abdoul
                  Salam DIALLO 💡
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Projet académique - Master 1 Ingénierie des Données et IA
                </p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
