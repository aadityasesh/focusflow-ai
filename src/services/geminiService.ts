import { GoogleGenerativeAI } from "@google/generative-ai";
import { ProductivityAction } from "../types";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

export const generateProductivityOutput = async (text: string, action: ProductivityAction) => {
  if (!API_KEY) {
    return { 
      text: "", 
      error: "API Key is missing. Please check your .env file." 
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    
    // 🚀 USING YOUR EXCLUSIVE GEMINI 3 MODEL
    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

    let prompt = "";
    
    switch (action) {
      case ProductivityAction.SUMMARIZE:
        prompt = `Summarize the following text efficiently. Focus on key points:\n\n${text}`;
        break;
      case ProductivityAction.TASKS:
        prompt = `Extract a clear, actionable to-do list from this text:\n\n${text}`;
        break;
      case ProductivityAction.REWRITE:
        prompt = `Rewrite the following text to be more professional, clear, and concise:\n\n${text}`;
        break;
      case ProductivityAction.ACTION_PLAN:
        prompt = `Create a step-by-step action plan based on this input:\n\n${text}`;
        break;
      default:
        prompt = text;
    }

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return { text: response.text(), error: "" };
    
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return { 
      text: "", 
      error: `AI Error: ${error.message || "Failed to generate response."}` 
    };
  }
};