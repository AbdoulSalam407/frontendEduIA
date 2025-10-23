// src/utils/similarity.js
export function findBestMatch(userQuestion, messages) {
  if (!messages || messages.length === 0) {
    return null;
  }

  userQuestion = userQuestion.toLowerCase().trim();
  let bestMatch = { score: 0, response: null };

  messages.forEach((item) => {
    if (item.question && item.response) {
      const score = textSimilarity(userQuestion, item.question.toLowerCase());
      if (score > bestMatch.score && score > 0.4) {
        bestMatch = { score, response: item.response };
      }
    }
  });

  return bestMatch.response;
}

function textSimilarity(a, b) {
  // Nettoyer les textes
  const cleanA = a.replace(/[^\w\s]/g, "").toLowerCase();
  const cleanB = b.replace(/[^\w\s]/g, "").toLowerCase();

  const wordsA = new Set(cleanA.split(/\s+/).filter((word) => word.length > 2));
  const wordsB = new Set(cleanB.split(/\s+/).filter((word) => word.length > 2));

  if (wordsA.size === 0 || wordsB.size === 0) return 0;

  const intersection = [...wordsA].filter((word) => wordsB.has(word));
  return intersection.length / Math.sqrt(wordsA.size * wordsB.size);
}
