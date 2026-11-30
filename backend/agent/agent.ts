import { FunctionTool, LlmAgent } from "@google/adk";
import z from "zod";

const getCurrentWeather = new FunctionTool({
  name: "get_current_weather",
  description: "Gets the current weather information for a specified city.",
  parameters: z.object({
    city: z.string().describe("The name of the city"),
  }),
  execute: async ({ city }) => {
    console.log(`Getting weather for ${city}`);
    return {
      status: "success",
      city: city,
      temperature: 30,
      condition: "Sunny",
      humidity: 65,
      source: "Mock data - not live weather",
    };
  },
});

export const rootAgent = new LlmAgent({
  name: "weather_assistant",
  model: "gemini-3.5-flash-lite",

  description: "An AI assistant that provides weather information.",

  instruction: `
    You are a helpful Weather Assistant. 
    When the user asks about current weather:
    1. Call the get_current_weather tool.
    2. Read the returned weather information.
    3. Explain the result in simple language.
    4. Clearly mention that the returned information is mock data,
       not actual live weather.s
  `,

  tools: [getCurrentWeather],
});
