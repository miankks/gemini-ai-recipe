export async function getRecipeFromGemini(ingredientsArr) {
    const response = await fetch('http://localhost:5000/api/recipe', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            ingredients: ingredientsArr
        })
    });

    if (!response.ok) {
        throw new Error('Failed to generate recipe');
    }

    const data = await response.json();

    return data.recipe;
}