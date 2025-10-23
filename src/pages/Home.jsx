// src/pages/Home.jsx
import React, { useState, useEffect, useRef } from "react";
import ChatBox from "../components/ChatBox";
import InputBar from "../components/InputBar";
import LevelSelector from "../components/LevelSelector";
import { getMessages, addMessage } from "../api/aiApi";
import { findBestMatch } from "../utils/similarity";

const Home = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [level, setLevel] = useState("college");
  const [isLoading, setIsLoading] = useState(false);
  const chatBoxRef = useRef(null);

  // Charger les messages sauvegardés
  useEffect(() => {
    const loadMessages = async () => {
      try {
        console.log("🔄 Chargement des messages...");
        const savedMessages = await getMessages();
        setMessages(savedMessages);
        console.log("✅ Messages chargés:", savedMessages);
      } catch (error) {
        console.error("❌ Erreur chargement messages:", error);
        setMessages([
          {
            id: 1,
            question: "Bonjour EduAI !",
            response:
              "Bonjour ! 👋 Je suis votre tuteur virtuel intelligent. Posez-moi vos questions éducatives et je vous aiderai à apprendre et comprendre ! 📚✨",
            level: "college",
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    };
    loadMessages();
  }, []);

  // Scroll vers le bas quand de nouveaux messages arrivent
  useEffect(() => {
    if (chatBoxRef.current) {
      chatBoxRef.current.scrollTop = chatBoxRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessageId = Date.now();

    // Message temporaire utilisateur
    const tempUserMessage = {
      id: userMessageId,
      question: input.trim(),
      level: level,
      timestamp: new Date().toISOString(),
    };

    console.log("🔼 Envoi du message temporaire:", tempUserMessage);

    // Ajouter le message temporaire
    setMessages((prev) => [...prev, tempUserMessage]);
    setInput("");
    setIsLoading(true);

    try {
      let aiResponse;

      // Recherche locale
      const localResponse = findBestMatch(input, messages);

      if (localResponse) {
        console.log("✅ Utilisation de la réponse locale");
        aiResponse = localResponse;
      } else {
        console.log("🔄 Appel à l'API serveur...");
        const serverResponse = await addMessage({
          question: input.trim(),
          level: level,
        });
        aiResponse = serverResponse.response;
      }

      // Message complet avec réponse
      const completeMessage = {
        id: userMessageId,
        question: input.trim(),
        response: aiResponse,
        level: level,
        timestamp: new Date().toISOString(),
      };

      console.log("✅ Message complet créé:", completeMessage);

      // Remplacer le message temporaire
      setMessages((prev) =>
        prev.map((msg) => (msg.id === userMessageId ? completeMessage : msg))
      );
    } catch (error) {
      console.error("❌ Erreur lors de l'envoi:", error);
      const errorMessage = {
        id: userMessageId,
        question: input.trim(),
        response:
          "Désolé, je rencontre des difficultés techniques. Pouvez-vous réessayer ? 🔧",
        level: level,
        timestamp: new Date().toISOString(),
        error: true,
      };
      setMessages((prev) =>
        prev.map((msg) => (msg.id === userMessageId ? errorMessage : msg))
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-container max-w-4xl mx-auto">
      {/* En-tête amélioré */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <span className="text-white text-xl">🤖</span>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            EduAI Tutor
          </h1>
        </div>
        <p className="text-gray-600 text-lg">
          Votre assistant pédagogique intelligent pour tous les niveaux d'étude
        </p>
      </div>

      {/* Sélecteur de niveau */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <LevelSelector level={level} setLevel={setLevel} />
      </div>

      {/* Zone de chat */}
      <div
        ref={chatBoxRef}
        className="bg-white rounded-xl shadow-lg p-6 mb-6 max-h-[60vh] overflow-y-auto"
      >
        <ChatBox messages={messages} isLoading={isLoading} />
      </div>

      {/* Barre de saisie */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <InputBar
          input={input}
          setInput={setInput}
          handleSend={handleSend}
          onKeyPress={handleKeyPress}
          isLoading={isLoading}
        />
        <p className="text-xs text-gray-500 text-center mt-3">
          Appuyez sur Entrée pour envoyer • Shift + Entrée pour une nouvelle
          ligne
        </p>
      </div>
    </div>
  );
};

export default Home;
