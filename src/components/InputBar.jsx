// src/components/InputBar.jsx
import React from "react";

const InputBar = ({ input, setInput, handleSend, onKeyPress, isLoading }) => {
  return (
    <div className="input-bar flex space-x-3">
      <div className="flex-grow relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={onKeyPress}
          placeholder="Pose ta question ici... (Ex: Explique-moi la photosynthèse)"
          className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all duration-200 pr-20"
          disabled={isLoading}
        />
        {input && (
          <button
            onClick={() => setInput("")}
            className="absolute right-14 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            type="button"
          >
            ✕
          </button>
        )}
      </div>
      <button
        onClick={handleSend}
        disabled={!input.trim() || isLoading}
        className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center space-x-2 shadow-lg hover:shadow-xl"
        type="button"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Envoi...</span>
          </>
        ) : (
          <>
            <span>Envoyer</span>
            <span>🚀</span>
          </>
        )}
      </button>
    </div>
  );
};

export default InputBar;
