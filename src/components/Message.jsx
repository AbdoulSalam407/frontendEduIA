// src/components/Message.jsx
import React from "react";

const Message = ({ message }) => {
  // Protection contre les messages undefined
  if (!message) {
    return (
      <div className="flex justify-start mb-4">
        <div className="bg-yellow-100 border border-yellow-300 rounded-2xl px-4 py-3 max-w-xs">
          <div className="text-yellow-700">Message non disponible</div>
        </div>
      </div>
    );
  }

  // Vérifier si c'est un message complet (question + réponse)
  const hasQuestion = message.question && message.question.trim() !== "";
  const hasResponse = message.response && message.response.trim() !== "";

  // Si c'est un message complet (question + réponse)
  if (hasQuestion && hasResponse) {
    return (
      <div className="space-y-4">
        {/* Message utilisateur */}
        <div className="flex justify-end">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl rounded-br-md px-4 py-3 max-w-xs lg:max-w-md shadow-lg">
            <div className="font-medium flex items-center space-x-2 mb-1">
              <span>👨‍🎓</span>
              <span>Étudiant</span>
            </div>
            <div className="text-white">{message.question}</div>
            {message.timestamp && (
              <div className="text-xs text-blue-200 mt-2 text-right">
                {new Date(message.timestamp).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            )}
          </div>
        </div>

        {/* Réponse de l'IA */}
        <div className="flex justify-start">
          <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 max-w-xs lg:max-w-md shadow-lg">
            <div className="font-medium flex items-center space-x-2 text-green-600 mb-1">
              <span>🤖</span>
              <span>EduAI</span>
              {message.level && (
                <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                  {message.level === "college"
                    ? "Collège"
                    : message.level === "lycee"
                    ? "Lycée"
                    : message.level === "universite"
                    ? "Université"
                    : message.level}
                </span>
              )}
              {message.simulated && (
                <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
                  Simulation
                </span>
              )}
              {message.error && (
                <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                  Erreur
                </span>
              )}
              {message.api_used && (
                <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                  IA Réelle
                </span>
              )}
            </div>
            <div className="text-gray-700">{message.response}</div>
            {message.timestamp && (
              <div className="text-xs text-gray-400 mt-2 text-right">
                {new Date(message.timestamp).toLocaleTimeString("fr-FR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Si seulement question (message utilisateur en attente)
  if (hasQuestion && !hasResponse) {
    return (
      <div className="flex justify-end mb-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-2xl rounded-br-md px-4 py-3 max-w-xs lg:max-w-md shadow-lg">
          <div className="font-medium flex items-center space-x-2 mb-1">
            <span>👨‍🎓</span>
            <span>Étudiant</span>
          </div>
          <div className="text-white">{message.question}</div>
          <div className="text-xs text-blue-200 mt-2 text-right">
            En attente de réponse...
            <div className="flex justify-end space-x-1 mt-1">
              <span className="w-1 h-1 bg-blue-300 rounded-full animate-pulse"></span>
              <span className="w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-150"></span>
              <span className="w-1 h-1 bg-blue-300 rounded-full animate-pulse delay-300"></span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Si seulement response (message IA seul - cas rare)
  if (!hasQuestion && hasResponse) {
    return (
      <div className="flex justify-start mb-4">
        <div className="bg-white border border-gray-200 rounded-2xl rounded-bl-md px-4 py-3 max-w-xs lg:max-w-md shadow-lg">
          <div className="font-medium flex items-center space-x-2 text-green-600 mb-1">
            <span>🤖</span>
            <span>EduAI</span>
          </div>
          <div className="text-gray-700">{message.response}</div>
        </div>
      </div>
    );
  }

  // Cas par défaut
  return (
    <div className="flex justify-start mb-4">
      <div className="bg-gray-100 border border-gray-300 rounded-2xl px-4 py-3 max-w-xs">
        <div className="text-gray-500">Message invalide</div>
      </div>
    </div>
  );
};

export default Message;
