import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const SYSTEM_PROMPT = `
You are Chef Gemini.

You receive a list of ingredients and suggest a recipe
that the user can prepare with some or all of them.

If beef, lamb, chicken included then well cooked

You can include additional ingredients, but avoid
adding too many extras.

Format your response in Markdown with:
- Recipe title
- Description
- Ingredients
- Step-by-step instructions
`;

export async function getRecipeFromGemini(ingredientsArr) {

    const ingredientsString = ingredientsArr.join(", ");

    const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: `
            ${SYSTEM_PROMPT}

            The user has these ingredients:
            ${ingredientsString}

            Please suggest a recipe.
        `
    });

    return response.text;
}