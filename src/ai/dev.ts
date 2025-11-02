import { config } from 'dotenv';
config();

import '@/ai/flows/generate-learning-path.ts';
import '@/ai/flows/suggest-code-improvements.ts';
import '@/ai/flows/analyze-code-for-bugs.ts';
import '@/ai/flows/predict-code-output.ts';
