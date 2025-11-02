"use server";

import { analyzeCodeForBugs } from "@/ai/flows/analyze-code-for-bugs";
import { generateLearningPath } from "@/ai/flows/generate-learning-path";
import { suggestCodeImprovements } from "@/ai/flows/suggest-code-improvements";
import { predictCodeOutput } from "@/ai/flows/predict-code-output";

export async function analyzeCode(
  code: string,
  language: string
): Promise<{ result: string } | { error: string }> {
  if (!code.trim()) {
    return { error: "Code cannot be empty." };
  }
  try {
    const { analysis } = await analyzeCodeForBugs({ code, language });
    return { result: analysis };
  } catch (e) {
    console.error(e);
    return { error: "Failed to analyze code. Please try again." };
  }
}

export async function suggestImprovements(
  code: string,
  language: string
): Promise<{ result:string } | { error: string }> {
  if (!code.trim()) {
    return { error: "Code cannot be empty." };
  }
  try {
    const { improvements } = await suggestCodeImprovements({ code, language });
    return { result: improvements };
  } catch (e) {
    console.error(e);
    return { error: "Failed to suggest improvements. Please try again." };
  }
}

export async function createLearningPath(
  code: string,
  language: string
): Promise<{ result: string } | { error: string }> {
  if (!code.trim()) {
    return { error: "Code cannot be empty." };
  }
  try {
    const { learningPath } = await generateLearningPath({ code });
    return { result: learningPath };
  } catch (e) {
    console.error(e);
    return { error: "Failed to create learning path. Please try again." };
  }
}

export async function predictOutput(
  code: string,
  language: string
): Promise<{ result: string } | { error: string }> {
  if (!code.trim()) {
    return { error: "Code cannot be empty." };
  }
  try {
    const { output } = await predictCodeOutput({ code, language });
    return { result: output };
  } catch (e) {
    console.error(e);
    return { error: "Failed to predict output. Please try again." };
  }
}
