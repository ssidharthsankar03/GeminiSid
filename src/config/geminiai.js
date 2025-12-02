
/*
 * Install the Generative AI SDK
 * $ npm install @google/generative-ai
 *
 * Run this file
 * $ node test-gemini.js
 */

import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
}  from "@google/generative-ai";

// You can change this to "gemini-1.5-flash" for a faster/newer model
const MODEL_NAME = "gemini-2.5-flash";
const API_KEY = "AIzaSyA8f4iJWFbWowt0jCJjpeYHjAlqEsJfr28"; // PASTE YOUR KEY HERE

async function runChat(prompt) {
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: MODEL_NAME });

  // 1. Configuration (Temperature controls creativity)
  const generationConfig = {
    temperature: 0.9,
    topK: 1,
    topP: 1,
    maxOutputTokens: 2048,
  };

  // 2. Safety Settings (The code you were looking for)
  const safetySettings = [
    {
      category: HarmCategory.HARM_CATEGORY_HARASSMENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
    {
      category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
    },
  ];

  // 3. Start the Chat
  const chat = model.startChat({
    generationConfig,
    safetySettings,
    history: [
        // You can pre-load history here if you want
    ],
  });

  // 4. Send a test message
  console.log("Sending message to Gemini...");
  const result = await chat.sendMessage(prompt);
  
  const response = result.response;
  console.log(response.text());
  return response.text();
}

export default runChat;