import { PromptTemplate } from "@langchain/core/prompts";



const prompt = PromptTemplate.fromTemplate(
  "Tell me about {language}."
);


export const formattedPrompt = await prompt.invoke({
  language: "JavaScript",
});