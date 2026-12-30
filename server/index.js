import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { getRecipeFromGemini } from './ai.js';

dotenv.config();


const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}))

app.use(express.json());

app.get('/', (req, res) => {
    res.send('ChefClaude API is running!');
})

app.post('/api/recipe', async (req, res) => {
    try {
        const { ingredients } = req.body;

        if (!Array.isArray(ingredients) || ingredients.length === 0) {
            return res.status(400).json({
                error: 'Please provide ingredients'
            });
        }

        const recipe = await getRecipeFromGemini(ingredients);

        res.json({
            recipe: recipe
        });

    } catch (error) {
        console.error('Gemini error:', error);

        res.status(500).json({
            error: 'Failed to generate recipe'
        });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})

