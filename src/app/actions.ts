"use server";

import { aiTriageChatbot, AITriageChatbotInput } from "@/ai/flows/ai-triage-chatbot";

export async function getAIGuidance(input: AITriageChatbotInput) {
  try {
    const result = await aiTriageChatbot(input);
    return result.guidance;
  } catch (error) {
    console.error("Error in AI Triage Chatbot:", error);
    return "I'm sorry, I encountered an error while processing your request. Please try again later or contact support if the problem persists.";
  }
}
