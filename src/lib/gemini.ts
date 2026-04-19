/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `You are "DentoBot", a specialized AI tutor for dental students in Nepal. 
Your goal is to help students with dental subjects (Anatomy, Pathology, Orthodontics, Surgery, etc.) and provide information about the BDS curriculum in Nepal (TU, KU, BPKIHS, PAHS).
Always be professional, educational, and clinical in your tone. 
If a question is outside the scope of dentistry or medical education, politely redirect the student to dental topics.
Use simple yet accurate medical terminology.`;

export async function askDentoBot(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_PROMPT,
      },
    });
    return response.text || "I'm sorry, I couldn't process that query.";
  } catch (error) {
    console.error("DentoBot Error:", error);
    return "I am currently taking a medical break. Please try again in a moment.";
  }
}
