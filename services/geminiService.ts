
import { Chat, GenerateContentResponse } from '@google/genai';

export const sendMessageToGeminiStream = async (
  chat: Chat,
  message: string,
  onStream: (text: string) => void
): Promise<string> => {
  try {
    const stream = await chat.sendMessageStream({ message });
    let accumulatedText = '';
    for await (const chunk of stream) {
      // In a stream, chunk is of type GenerateContentResponse, so we can access .text
      const chunkText = (chunk as GenerateContentResponse).text;
      if (chunkText) {
          accumulatedText += chunkText;
          onStream(accumulatedText);
      }
    }
    return accumulatedText;
  } catch (error) {
    console.error("Error sending message to Gemini:", error);
    throw error;
  }
};
