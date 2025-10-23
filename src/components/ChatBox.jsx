// src/components/ChatBox.jsx
import React from "react";
import Message from "./Message";

const ChatBox = ({ messages, isLoading }) => {
  return (
    <div className="space-y-6">
      {!messages || messages.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🎓</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Bienvenue sur <span className="text-blue-600">EduAI</span> !
          </h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Pose ta première question pour commencer la discussion. Je suis ici
            pour t'aider dans tes apprentissages ! 👇
          </p>
        </div>
      ) : (
        <>
          {messages.map((msg) => (
            <Message key={msg.id} message={msg} />
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3 max-w-xs">
                <div className="font-medium flex items-center space-x-2 text-gray-600 mb-1">
                  <span>🤖</span>
                  <span>EduAI réfléchit</span>
                </div>
                <div className="typing-indicator flex space-x-1 justify-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ChatBox;
