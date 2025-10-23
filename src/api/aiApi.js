// src/api/aiApi.js
const API_BASE_URL = "https://backend-eduia.onrender.com/api";

export async function askEduAI(question, level = "college") {
  try {
    console.log("🔄 Envoi de la question:", { question, level });

    const response = await fetch(`${API_BASE_URL}/ask`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question, level }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.warn(
        "⚠️ Réponse d'erreur du serveur, utilisation du mode simulation"
      );
      if (data.response) {
        return data;
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    console.log("✅ Réponse reçue:", data);
    return data;
  } catch (error) {
    console.error("❌ Erreur API EduAI:", error);
    return generateFallbackResponse(question, level);
  }
}

export async function getMessages() {
  try {
    console.log("🔄 Récupération des messages...");
    const response = await fetch(`${API_BASE_URL}/messages`);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const messages = await response.json();
    console.log("✅ Messages reçus:", messages);
    return messages;
  } catch (error) {
    console.error("❌ Erreur lors de la récupération des messages:", error);
    return getDefaultMessages();
  }
}

export async function addMessage(message) {
  try {
    console.log("🔄 Ajout du message:", message);

    const aiResponse = await askEduAI(message.question, message.level);

    const completeMessage = {
      id: Date.now(),
      question: message.question,
      response:
        aiResponse.response ||
        generateFallbackResponse(message.question, message.level).response,
      level: message.level,
      timestamp: new Date().toISOString(),
      api_used: aiResponse.api_used || false,
      model: aiResponse.model || null,
      simulated: aiResponse.simulated || false,
    };

    console.log("✅ Message complet créé:", completeMessage);
    return completeMessage;
  } catch (error) {
    console.error("❌ Erreur lors de l'ajout du message:", error);
    return generateFallbackResponse(message.question, message.level);
  }
}

// Génération de réponses de secours améliorée
function generateFallbackResponse(question, level = "college") {
  const responses = {
    college: [
      "En tant qu'assistant pour collégiens, je te conseille de bien revoir les bases de ton cours et de pratiquer avec des exercices.",
      "Au collège, la régularité est essentielle. N'hésite pas à demander de l'aide à ton professeur si besoin !",
      "Pour progresser au collège, je te suggère de créer des fiches de révision et de t'entraîner régulièrement.",
      "Au collège, comprends bien les concepts de base avant de passer aux exercices complexes.",
    ],
    lycee: [
      "Au lycée, la méthodologie devient cruciale. As-tu essayé de faire un plan détaillé pour organiser tes idées ?",
      "Je te recommande de consulter les annales du baccalauréat pour mieux comprendre ce type de questions.",
      "Au niveau lycée, il est important de développer ton esprit critique et ta capacité d'analyse.",
      "Pour le lycée, travaille régulièrement et anticipe tes révisions pour le baccalauréat.",
    ],
    universite: [
      "À l'université, l'autonomie dans la recherche est primordiale. As-tu exploré la bibliographie recommandée ?",
      "Pour ce niveau universitaire, je te conseille de consulter des articles scientifiques récents sur le sujet.",
      "La recherche documentaire et la synthèse sont des compétences essentielles à l'université.",
      "À l'université, participe activement aux travaux dirigés et aux séminaires pour approfondir tes connaissances.",
    ],
  };

  const levelResponses = responses[level] || responses.college;
  const randomResponse =
    levelResponses[Math.floor(Math.random() * levelResponses.length)];

  return {
    response: randomResponse,
    question: question,
    level: level,
    timestamp: new Date().toISOString(),
    fallback: true,
    simulated: true,
  };
}

// Messages par défaut
function getDefaultMessages() {
  return [
    {
      id: 1,
      question: "Bonjour EduAI !",
      response:
        "Bonjour ! 👋 Je suis votre tuteur virtuel intelligent. Posez-moi vos questions éducatives et je vous aiderai à apprendre et comprendre ! 📚✨",
      level: "college",
      timestamp: new Date().toISOString(),
    },
  ];
}

export default {
  askEduAI,
  getMessages,
  addMessage,
};
