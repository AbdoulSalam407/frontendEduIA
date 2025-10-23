// src/pages/About.jsx
import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* En-tête */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white text-2xl">🤖</span>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                À propos d'EduAI
              </h1>
            </div>
            <p className="text-gray-600 text-lg">
              Découvrez le projet innovant qui révolutionne l'apprentissage
              grâce à l'IA
            </p>
          </div>

          {/* Contenu principal */}
          <div className="space-y-8">
            {/* Section Présentation */}
            <section className="bg-blue-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-blue-800 mb-4">
                🎯 Présentation du Projet
              </h2>
              <p className="text-gray-700 mb-4">
                <strong>EduAI</strong> est un tuteur virtuel intelligent
                développé par <strong>Abdoul Salam DIALLO</strong>, étudiant en
                Master 1 en Ingénierie des Données et Intelligence Artificielle
                à l'Université Iba Der Thiam de Thiès.
              </p>
              <p className="text-gray-700">
                Ce projet s'inscrit dans le cadre du{" "}
                <strong>Bootcamp IA – Transform Africa Summit 2025</strong>,
                visant à promouvoir l'innovation technologique en Afrique.
              </p>
            </section>

            {/* Section Objectifs */}
            <section className="bg-green-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-green-800 mb-4">
                🚀 Objectifs du Projet
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="font-semibold text-green-700 mb-2">
                    🎓 Accessibilité Éducative
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Fournir un apprentissage personnalisé et accessible à tous
                    les étudiants africains
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="font-semibold text-green-700 mb-2">
                    🤖 Innovation IA
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Promouvoir l'utilisation de l'intelligence artificielle dans
                    l'éducation francophone
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="font-semibold text-green-700 mb-2">
                    🌍 Impact Social
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Contribuer au développement éducatif du continent africain
                    grâce à la technologie
                  </p>
                </div>
                <div className="bg-white rounded-lg p-4 shadow-sm">
                  <h3 className="font-semibold text-green-700 mb-2">
                    💡 Base Future
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Offrir une base pour des projets futurs intégrant le NLP et
                    le machine learning
                  </p>
                </div>
              </div>
            </section>

            {/* Section Technologies */}
            <section className="bg-purple-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-purple-800 mb-4">
                🛠 Technologies Utilisées
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-2xl mb-2">⚛️</div>
                  <div className="font-semibold text-purple-700">ReactJS</div>
                  <div className="text-xs text-gray-500">
                    Interface utilisateur
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-2xl mb-2">🔗</div>
                  <div className="font-semibold text-purple-700">
                    Express.js
                  </div>
                  <div className="text-xs text-gray-500">Backend API</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-2xl mb-2">🤗</div>
                  <div className="font-semibold text-purple-700">
                    Hugging Face
                  </div>
                  <div className="text-xs text-gray-500">API IA</div>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="text-2xl mb-2">🎨</div>
                  <div className="font-semibold text-purple-700">
                    Tailwind CSS
                  </div>
                  <div className="text-xs text-gray-500">Styling</div>
                </div>
              </div>
            </section>

            {/* Section Fonctionnalités */}
            <section className="bg-orange-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-orange-800 mb-4">
                ✨ Fonctionnalités Principales
              </h2>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-700">
                    <strong>Chat interactif</strong> avec réponses en temps réel
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-700">
                    <strong>Adaptation au niveau</strong> (Collège, Lycée,
                    Université)
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-700">
                    <strong>Réponses contextuelles</strong> basées sur l'IA
                    Hugging Face
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-700">
                    <strong>Mode dégradé</strong> avec réponses simulées
                    intelligentes
                  </span>
                </li>
                <li className="flex items-center space-x-3">
                  <span className="w-6 h-6 bg-orange-500 text-white rounded-full flex items-center justify-center text-sm">
                    ✓
                  </span>
                  <span className="text-gray-700">
                    <strong>Interface responsive</strong> et moderne
                  </span>
                </li>
              </ul>
            </section>

            {/* Section Auteur */}
            <section className="bg-gray-50 rounded-xl p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                👨‍💻 Auteur du Projet
              </h2>
              <div className="flex items-center space-x-4 bg-white rounded-lg p-4 shadow-sm">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  AS
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">
                    Abdoul Salam DIALLO
                  </h3>
                  <p className="text-gray-600 text-sm">
                    Master 1 - Ingénierie des Données et IA
                  </p>
                  <p className="text-gray-500 text-sm">
                    Université Iba Der Thiam de Thiès
                  </p>
                  <p className="text-blue-600 text-sm">
                    Bootcamp IA - Transform Africa Summit 2025
                  </p>
                </div>
              </div>
            </section>

            {/* Pied de page */}
            <footer className="text-center pt-8 border-t border-gray-200">
              <p className="text-gray-600">
                © {new Date().getFullYear()} <strong>EduAI</strong> – Développé
                avec 💡 par <strong>Abdoul Salam DIALLO</strong>
              </p>
              <p className="text-gray-500 text-sm mt-2">
                Projet académique dans le cadre du programme{" "}
                <strong>FORCE-N</strong>
              </p>
            </footer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
