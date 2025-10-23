// src/components/LevelSelector.jsx
import React from "react";

const LevelSelector = ({ level, setLevel }) => {
  const levels = [
    {
      value: "college",
      label: "Collège",
      emoji: "🧒",
      color: "from-blue-400 to-blue-600",
      description: "11-15 ans",
    },
    {
      value: "lycee",
      label: "Lycée",
      emoji: "👨‍🎓",
      color: "from-green-400 to-green-600",
      description: "15-18 ans",
    },
    {
      value: "universite",
      label: "Université",
      emoji: "🎓",
      color: "from-purple-400 to-purple-600",
      description: "18+ ans",
    },
  ];

  return (
    <div className="level-selector">
      <label className="block text-lg font-bold mb-4 text-gray-800 text-center">
        🎯 Sélectionne ton niveau d'étude :
      </label>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {levels.map((lvl) => (
          <button
            key={lvl.value}
            onClick={() => setLevel(lvl.value)}
            className={`p-4 rounded-xl border-2 transition-all duration-200 hover-lift text-left ${
              level === lvl.value
                ? `border-transparent bg-gradient-to-r ${lvl.color} text-white shadow-lg`
                : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
            }`}
            type="button"
          >
            <div className="flex items-center space-x-3">
              <div className="text-2xl">{lvl.emoji}</div>
              <div className="flex-1">
                <div className="font-semibold">{lvl.label}</div>
                <div
                  className={`text-xs mt-1 ${
                    level === lvl.value
                      ? "text-white opacity-90"
                      : "text-gray-500"
                  }`}
                >
                  {lvl.description}
                </div>
              </div>
            </div>
            {level === lvl.value && (
              <div className="text-xs opacity-90 mt-2 text-center">
                ✓ Sélectionné
              </div>
            )}
          </button>
        ))}
      </div>
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          Le contenu sera adapté à ton niveau pour un apprentissage optimal
        </p>
      </div>
    </div>
  );
};

export default LevelSelector;
