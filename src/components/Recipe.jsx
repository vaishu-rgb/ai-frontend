import { useState } from "react";

function Recipe() {
    const [ingredients, setIngredients] = useState("");
    const [recipe, setRecipe] = useState("");
    const [loading, setLoading] = useState(false);

    const generateRecipe = async () => {
        if (!ingredients.trim()) {
            alert("Please enter ingredients");
            return;
        }

        setLoading(true);

        try {
            const response = await fetch(
                `http://localhost:8080/recipe/generate?ingredients=${encodeURIComponent(
                    ingredients
                )}`
            );
            const data = await response.json();
            setRecipe(data.response);
        } catch {
            setRecipe("Error connecting to backend");
        }

        setLoading(false);
    };

    return (
        <div>
            <h2>Recipe Generator</h2>
            <input
                value={ingredients}
                onChange={(e) => setIngredients(e.target.value)}
                placeholder="rice, tomato, onion"
            />
            <button onClick={generateRecipe} disabled={loading}>
                {loading ? "Generating..." : "Generate"}
            </button>
            <div style={{ whiteSpace: "pre-line" }}>{recipe}</div>
        </div>
    );
}

export default Recipe;