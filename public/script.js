const recipes = [

{
name:"Pasta Alfredo",
ingredients:["pasta","cheese"],
diet:"vegetarian",
cuisine:"italian",
calories:"450 kcal",
protein:"18g",
time:"20 mins"
},

{
name:"Veggie Stir Fry",
ingredients:["carrot","rice","onion"],
diet:"vegan",
cuisine:"chinese",
calories:"320 kcal",
protein:"12g",
time:"25 mins"
},

{
name:"Grilled Chicken Salad",
ingredients:["chicken","lettuce"],
diet:"high-protein",
cuisine:"mexican",
calories:"380 kcal",
protein:"32g",
time:"15 mins"
},

{
name:"Tomato Soup",
ingredients:["tomato","onion"],
diet:"low-calorie",
cuisine:"indian",
calories:"250 kcal",
protein:"8g",
time:"20 mins"
}

];

function findRecipes(){

const ingredientInput =
document.getElementById("ingredientInput")
.value.toLowerCase();

const diet =
document.getElementById("dietFilter").value;

const cuisine =
document.getElementById("cuisineFilter").value;

const ingredients =
ingredientInput.split(",");

let output = "";

recipes.forEach(recipe=>{

const ingredientMatch =
recipe.ingredients.some(i =>
ingredients.includes(i.trim())
);

const dietMatch =
diet==="all" || recipe.diet===diet;

const cuisineMatch =
cuisine==="all" || recipe.cuisine===cuisine;

if(ingredientMatch && dietMatch && cuisineMatch){

output += `
<div class="recipe-card">

<h3>${recipe.name}</h3>

<p>⏱ ${recipe.time}</p>

<p>🔥 ${recipe.calories}</p>

<p>💪 Protein: ${recipe.protein}</p>

<p>🌍 Cuisine: ${recipe.cuisine}</p>

<button onclick="saveFavourite('${recipe.name}')">
❤️ Save
</button>

</div>
`;
}

});

document.getElementById("recipes").innerHTML =
output || "<p>No recipes found. Try different ingredients.</p>";
}

function saveFavourite(recipe){

let favourites =
JSON.parse(localStorage.getItem("favourites")) || [];

if(!favourites.includes(recipe)){
favourites.push(recipe);
}

localStorage.setItem(
"favourites",
JSON.stringify(favourites)
);

showFavourites();
}

function showFavourites(){

let favourites =
JSON.parse(localStorage.getItem("favourites")) || [];

document.getElementById("favouritesList").innerHTML =
favourites.map(
f=>`<p>🍽 ${f}</p>`
).join("");
}

function askAssistant(){

const input =
document.getElementById("chatInput").value;

let response =
"Based on your ingredients and preferences, I recommend Pasta Alfredo or Tomato Soup 🍝";

document.getElementById("chatBox").innerHTML +=
`<p><strong>You:</strong> ${input}</p>`;

document.getElementById("chatBox").innerHTML +=
`<p><strong>AI:</strong> ${response}</p>`;

document.getElementById("chatInput").value="";
}

showFavourites();