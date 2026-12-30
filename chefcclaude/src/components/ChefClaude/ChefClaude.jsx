import { useState } from "react"
import Recipe from "./Recipe"
import IngredientsList from "./IngredientsList"
import { getRecipeFromGemini } from "../../ai.js";
import './ChefClaude.css'

const ChefClaude = () => {
    const [ingredients, setIngredients] = useState([])
    // const [ingredients, setIngredients] = useState(['all the main spices', 'pasta', 'ground beef', 'tomato paste'])
    const [recipeShown, setRecipeShown] = useState(false)
    const [generatedRecipe, setGeneratedRecipe] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
 
    
    const addIngredient = (formData) => {
        const newIngredient = formData.get('ingredient')
        setIngredients((prevIngredient) => [
            ...prevIngredient, newIngredient
        ])
    }

    const toggleRecipeShown = () => {
        setRecipeShown(prevShown => !prevShown)
    }

    const getRecipe = async () => {
        setLoading(true)
        setError("")

        try {
            const recipe = await getRecipeFromGemini(ingredients)
            setGeneratedRecipe(recipe)
            setRecipeShown(true)
        } catch (err) {
            console.error(err)
            setError("Something went wrong while generating your recipe.")
        } finally {
            setLoading(false)
        }
    }
    
    const getToNewRecipe = () => {
        setIngredients([])
        setGeneratedRecipe("")
        setRecipeShown(false)
    }
    

  return (
    <main className="container">
        <form action={addIngredient} className="add-ingredient-form">
            <input 
                type="text" 
                placeholder="e.g oregano"
                aria-label="Add ingredient"
                name="ingredient"
            />
            <button >Add ingredient</button>
        </form>
        {recipeShown && 
            <div className="btn-container">
                <button onClick={getToNewRecipe} className="new-recipe-btn">Want new recipe?</button>
            </div>
        }
        {error && <p className="error-message">{error}</p>}
        {ingredients.length > 0 ? 
        <IngredientsList 
            toggleRecipeShown = {toggleRecipeShown}
            ingredients= {ingredients}
            getRecipe={getRecipe}
            generatedRecipe={generatedRecipe}
            /> : 'Please add ingredients'}
        {loading ? (
            <div className="loading-container">
                <div className="spinner"></div>
                    <p>Chef Gemini is preparing your recipe...</p>
                </div>
            ) : (
                recipeShown && <Recipe recipe={generatedRecipe} />
            )}
    </main>
  )
}

export default ChefClaude