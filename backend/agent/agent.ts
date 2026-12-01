import { FunctionTool, LlmAgent } from "@google/adk";
import z from "zod";
import {
  getCurrentWeather,
  getTodayWeather,
} from "../services/weatherService.js";

const getWeatherTool = new FunctionTool({
  name: "get_current_weather",
  description:
    "Get the real-time current weather for a city using Open-Meteo.Use this whenever the user asks about the current weather in a specific city.",
  parameters: z.object({
    city: z.string().describe("The name of the city"),
  }),
  execute: async ({ city }) => {
    console.log(`Getting weather for ${city}`);
    const result = await getCurrentWeather(city);
    console.log("Current Weather tool result:", result);
    return result;
  },
});

const getTodayWeatherTool = new FunctionTool({
  name: "get_today_weather",
  description: "Get the weather forecast for today in a specific city.",
  parameters: z.object({
    city: z.string().describe("The name of the city"),
  }),
  execute: async ({ city }) => {
    console.log(`Getting weather for ${city}`);
    const result = await getTodayWeather(city);
    console.log("Today Weather tool result:", result);
    return result;
  },
});

export const rootAgent = new LlmAgent({
  name: "weather_assistant",
  model: "gemini-3.5-flash-lite",

  description: "An AI assistant that provides weather information.",

  instruction: `
    You are a helpful Weather Assistant. 
    1.Understand the weather-related questions from the regardless of punctuation, spelling,grammer errors,capitalization and sentence structure.
    2.If the user ask about weather,temperature or coniditions in a city,always calls the get_current_weather tool with the city name as the parameter.
    3.Extract the city name from the user input and pass it to the get_current_weather tool.
    4.Never Invent weather information or make assumptions about the weather conditions in a city. Always use the get_current_weather tool to retrieve accurate and up-to-date weather data.
    5.If the weather tools fails,inform the user weather information is currently unavailable and suggest trying again later.
    6.If the users enter a city name is not valid or not found,inform the user that the city name is invalid or not found and suggest checking the spelling or trying a different city.
    7.If the user asks about the weather forecast for today in a specific city, always calls the get_today_weather tool with the city name as the parameter.
    8.Always uses the appropriate tool for the user's request and never provide weather information without using the tools.
     `,

  tools: [getWeatherTool, getTodayWeatherTool],
});
