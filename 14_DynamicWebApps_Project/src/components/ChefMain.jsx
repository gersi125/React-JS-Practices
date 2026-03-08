export default function Main() {
    
    const ingredients = ["Chicken", "Oregano", "Tomatoes"]
    const mapedIngredients = ingredients.map((ingredient) => (<li key={ingredient}>{ingredient}</li>))
    
    function onSubmitHandler(event) {
        event.preventDefault()

        console.log("you submitted the ingredients")
        
        const formData = new FormData(event.currentTarget)
        const newIngredient = formData.get("ingredient")
        ingredients.unshift(newIngredient)
        console.log(ingredients)
    }

    return (
        <main>
            <form onSubmit = {onSubmitHandler} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder= "e.g. oregano" 
                    aria-label="Add ingredient"
                    name= "ingredient"/>
                <button>Add Ingredient</button>
            </form>
            <form>
                <ul>
                    {mapedIngredients}
                </ul>
            </form>
        </main>
    )
}