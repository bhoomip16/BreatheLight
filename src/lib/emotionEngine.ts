export interface EmotionScores {
  sadness: number;
  anxiety: number;
  anger: number;
  loneliness: number;
  hope: number;
}

export interface SupportMessage {
  message: string;
  tone: "gentle" | "encouraging" | "grounding";
}

export interface EmotionState {
  scores: EmotionScores;
  sentiment: "positive" | "neutral" | "negative";
  riskLevel: "low" | "medium" | "high";
  confidence: number;
  keywords: string[];
  insight: string;
  depressionIndicator: boolean;
  supportMessage: SupportMessage;
}

export const defaultEmotionState: EmotionState = {
  scores: { sadness: 0.1, anxiety: 0.1, anger: 0.05, loneliness: 0.1, hope: 0.6 },
  sentiment: "neutral",
  riskLevel: "low",
  confidence: 0,
  keywords: [],
  insight: "",
  depressionIndicator: false,
  supportMessage: { message: "Begin by sharing your thoughts to receive insights.", tone: "gentle" },
};

const emotionKeywords: Record<keyof EmotionScores, string[]> = {
  sadness: ["sad", "cry", "tears", "loss", "grief", "miss", "empty", "numb", "pain", "hurt", "broken", "depressed", "down", "blue", "unhappy", "miserable", "despair", "sorrow", "heartbreak", "mourn"],
  anxiety: ["worry", "anxious", "nervous", "panic", "fear", "stress", "overwhelm", "dread", "tense", "restless", "uneasy", "scared", "terrified", "racing", "can't breathe", "overthink", "spiral"],
  anger: ["angry", "furious", "rage", "hate", "frustrat", "annoy", "irritat", "resent", "bitter", "hostile", "mad", "infuriat", "outrage"],
  loneliness: ["alone", "lonely", "isolat", "abandon", "neglect", "invisible", "disconnected", "excluded", "forgotten", "nobody", "no one", "left out", "unwanted"],
  hope: ["hope", "better", "improve", "grateful", "happy", "joy", "love", "peace", "calm", "bright", "optimis", "faith", "believe", "strength", "courage", "heal", "grow", "forward", "progress", "light"],
};

function countMatches(text: string, keywords: string[]): number {
  const lower = text.toLowerCase();
  return keywords.reduce((count, kw) => count + (lower.includes(kw) ? 1 : 0), 0);
}

export function analyzeText(text: string, moodScore: number): EmotionState {
  const words = text.split(/\s+/).length;
  const rawScores: Record<keyof EmotionScores, number> = {
    sadness: countMatches(text, emotionKeywords.sadness),
    anxiety: countMatches(text, emotionKeywords.anxiety),
    anger: countMatches(text, emotionKeywords.anger),
    loneliness: countMatches(text, emotionKeywords.loneliness),
    hope: countMatches(text, emotionKeywords.hope),
  };

  // Mood bias
  const moodNorm = moodScore / 10;
  rawScores.hope += moodNorm * 2;
  rawScores.sadness += (1 - moodNorm) * 1.5;
  rawScores.anxiety += (1 - moodNorm) * 0.8;

  const total = Object.values(rawScores).reduce((a, b) => a + b, 0) || 1;
  const scores: EmotionScores = {
    sadness: Math.min(rawScores.sadness / total, 1),
    anxiety: Math.min(rawScores.anxiety / total, 1),
    anger: Math.min(rawScores.anger / total, 1),
    loneliness: Math.min(rawScores.loneliness / total, 1),
    hope: Math.min(rawScores.hope / total, 1),
  };

  const negativeSum = scores.sadness + scores.anxiety + scores.anger + scores.loneliness;
  const sentiment = scores.hope > negativeSum ? "positive" : negativeSum > 0.6 ? "negative" : "neutral";
  const riskLevel = negativeSum > 0.7 ? "high" : negativeSum > 0.4 ? "medium" : "low";
  const depressionIndicator = scores.sadness > 0.35 && scores.hope < 0.2;

  const allKeywords = Object.entries(emotionKeywords).flatMap(([emotion, kws]) =>
    kws.filter((kw) => text.toLowerCase().includes(kw)).map((kw) => kw)
  );
  const keywords = [...new Set(allKeywords)].slice(0, 8);

  const confidence = Math.min(30 + words * 3 + keywords.length * 8, 98);

  const insights = [
    negativeSum > 0.5 ? "We notice patterns suggesting emotional weight. This is valid." : null,
    scores.hope > 0.4 ? "There's a strong thread of hope in your words — hold on to that." : null,
    scores.anxiety > 0.3 ? "Your words suggest some anxiety. Grounding exercises may help." : null,
    scores.loneliness > 0.25 ? "Feelings of isolation are present. Connection can be healing." : null,
    scores.sadness > 0.3 ? "Sadness is a natural response. Allow yourself to feel." : null,
    "Your emotional landscape has been mapped. Patterns become clearer over time.",
  ];
  const insight = insights.filter(Boolean)[0] || insights[insights.length - 1]!;

  const supportMessages: SupportMessage[] = [
    { message: "You're not alone. This is a step toward awareness.", tone: "gentle" },
    { message: "Every feeling you experience is valid and worth understanding.", tone: "encouraging" },
    { message: "Take a breath. You're doing something meaningful right now.", tone: "grounding" },
  ];
  const supportMessage = riskLevel === "high" ? supportMessages[0] : riskLevel === "medium" ? supportMessages[2] : supportMessages[1];

  return { scores, sentiment, riskLevel, confidence, keywords, insight, depressionIndicator, supportMessage };
}

export function analyzeMoodOnly(moodScore: number): EmotionState {
  const moodNorm = moodScore / 10;
  return {
    scores: {
      sadness: Math.max(0.05, (1 - moodNorm) * 0.4),
      anxiety: Math.max(0.05, (1 - moodNorm) * 0.25),
      anger: 0.05,
      loneliness: Math.max(0.05, (1 - moodNorm) * 0.15),
      hope: Math.max(0.1, moodNorm * 0.6),
    },
    sentiment: moodNorm > 0.6 ? "positive" : moodNorm < 0.4 ? "negative" : "neutral",
    riskLevel: moodNorm < 0.3 ? "medium" : "low",
    confidence: 25,
    keywords: [],
    insight: "Mood-based preview. Share your thoughts for deeper analysis.",
    depressionIndicator: false,
    supportMessage: { message: "Begin writing to unlock full emotional analysis.", tone: "gentle" },
  };
}
