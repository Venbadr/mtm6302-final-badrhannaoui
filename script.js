// Personal Recipe Organizer

// Variables and data
let recipes = [];

const storageKey = "personalRecipeOrganizer";
// Create an array to store all recipes.
// Each recipe will have an ID, name, ingredients and preparation.
// Create a variable for the localStorage key.


// DOM elements
const recipeForm = document.querySelector(".js-recipe-form");

const nameInput = document.querySelector(".js-name-input");
const ingredientsInput = document.querySelector(".js-ingredients-input");
const preparationInput = document.querySelector(".js-preparation-input");

const recipeList = document.querySelector(".js-recipe-list");
const searchInput = document.querySelector(".js-search-input");
const clearBtn = document.querySelector(".js-clear-btn");

const formError = document.querySelector(".js-form-error");
const formSuccess = document.querySelector(".js-form-success");

const emptyState = document.querySelector(".js-empty-state");
const noResults = document.querySelector(".js-no-results");
// Select the recipe form.
// Select the name, ingredients and preparation inputs.
// Select the recipe list.
// Select the search input.
// Select the Clear All Recipes button.
// Select the success and error messages.
// Select the empty state and no results message.


// Startup
// Check if recipes are saved in localStorage.
// If saved recipes exist, load them into the array.
// If no saved data exists, start with an empty array.
recipes = loadRecipes();
// Display the recipes on the page.
// Show the empty state if there are no recipes.
displayRecipes();


// F1 - Add Recipe
recipeForm.addEventListener("submit", addRecipe);
// Add a submit event listener to the form.
// Call the addRecipe function.

// addRecipe function:
function addRecipe(event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const ingredients = ingredientsInput.value.trim();
  const preparation = preparationInput.value.trim();

  // Validate inputs
  if (name === "" || ingredients === "" || preparation === "") {
    formError.hidden = false;
    formSuccess.hidden = true;
    return;
  }

  // Create a recipe object
  const recipe = {
    id: crypto.randomUUID(),
    name: name,
    ingredients: ingredients,
    preparation: preparation
  };

  // Add and save the recipe
  recipes.push(recipe);
  saveRecipes();

  
  // Update the recipe list using the current search
searchRecipes();

  // Reset the form
  recipeForm.reset();

  // Display success message
  formError.hidden = true;
  formSuccess.hidden = false;
}
// Prevent the page from reloading.
// Get the values from the three inputs.
// Remove extra spaces from the values.
// Check if any field is empty.
// If a field is empty, show the error message and stop.
// Create a recipe object with a unique ID.
// Add the recipe to the array.
// Save the recipes in localStorage.
// Update the recipe list using the current search value.
// Clear the form.
// Hide the error message and show the success message.


// F2 - View Recipes

// displayRecipes function:
function displayRecipes(recipeArray = recipes) {
  recipeList.innerHTML = "";

  emptyState.hidden = recipes.length !== 0;

  noResults.hidden = !(recipes.length > 0 && recipeArray.length === 0);

  recipeArray.forEach(function(recipe) {
    const card = document.createElement("li");

    card.className = "recipe-card js-recipe-card";
    card.dataset.id = recipe.id;

    card.innerHTML = `
      <div class="card-top">
        <h3 class="recipe-title"></h3>

        <button type="button" class="btn btn-delete js-delete-btn" data-action="delete">
          Delete
        </button>
      </div>

      <button type="button" class="btn btn-view js-view-btn" data-action="view" aria-expanded="false">
        View Recipe <span class="chevron" aria-hidden="true">▼</span>
      </button>

      <div class="details js-details" hidden>
        <h4>Ingredients:</h4>
        <ul class="ingredients-list"></ul>

        <h4>Preparation:</h4>
        <ol class="preparation-list"></ol>
      </div>
    `;

    card.querySelector(".recipe-title").textContent = recipe.name;

    recipe.ingredients.split("\n").forEach(function(ingredient) {
      const item = document.createElement("li");
      item.textContent = ingredient;
      card.querySelector(".ingredients-list").appendChild(item);
    });

    recipe.preparation.split("\n").forEach(function(step) {
      const item = document.createElement("li");
      item.textContent = step;
      card.querySelector(".preparation-list").appendChild(item);
    });

    recipeList.appendChild(card);
  });
}
// Clear the current recipe list.
// Loop through the recipes.
// Create a recipe card for each recipe.
// Display the recipe name, View Recipe and Delete buttons.
// Keep the ingredients and preparation hidden by default.
// Show the empty state if the recipes array is empty.

// Listen for clicks inside the recipe list.
// If the View Recipe button is clicked, call viewRecipe.
// Listen for View Recipe and Delete button clicks.
recipeList.addEventListener("click", function(event) {
  const viewBtn = event.target.closest(".js-view-btn");
  const deleteBtn = event.target.closest(".js-delete-btn");

  if (viewBtn) {
    viewRecipe(viewBtn);
  }

  if (deleteBtn) {
    deleteRecipe(deleteBtn);
  }
});

// viewRecipe function:
// Find the selected recipe using its ID.
// Show the ingredients and preparation.
// If the details are already open, hide them.
// Update the aria-expanded attribute.
function viewRecipe(button) {
  const card = button.closest(".js-recipe-card");
  const details = card.querySelector(".js-details");

  details.hidden = !details.hidden;

  button.setAttribute("aria-expanded", String(!details.hidden));

  if (details.hidden) {
    button.querySelector(".chevron").textContent = "▼";
  } else {
    button.querySelector(".chevron").textContent = "▲";
  }
}


// F4 - Delete Recipe
// If a Delete button is clicked, call deleteRecipe.

// deleteRecipe function:
// Get the ID of the selected recipe.
// Ask the user to confirm the deletion.
// If confirmed, remove the recipe from the array.
// Save the updated array in localStorage.
// Update the recipe list using the current search value.
// If cancelled, do not change anything.
function deleteRecipe(button) {
  const card = button.closest(".js-recipe-card");
  const id = card.dataset.id;

  const confirmed = confirm("Are you sure you want to delete this recipe?");

  if (confirmed) {
    recipes = recipes.filter(function(recipe) {
      return recipe.id !== id;
    });

    saveRecipes();
    searchRecipes();
  }
}


// F4 - Clear All Recipes
// Add a click event listener to the Clear All Recipes button.
// Call the clearRecipes function.
clearBtn.addEventListener("click", clearRecipes);

// clearRecipes function:
// Ask the user to confirm.
// If confirmed, empty the recipes array.
// Remove the saved recipes from localStorage.
// Clear the search input.
// Update the recipe list.
// Show the empty state.
// If cancelled, do not change anything.
function clearRecipes() {
  const confirmed = confirm("Are you sure you want to clear all recipes?");

  if (confirmed) {
    recipes = [];

    localStorage.removeItem(storageKey);

    searchInput.value = "";

    displayRecipes();

    formSuccess.hidden = true;
    formError.hidden = true;
  }
}


// F5 - Search Recipes
// Add an input event listener to the search input.
// Call the searchRecipes function.
searchInput.addEventListener("input", searchRecipes);

// searchRecipes function:
// Get the search input value.
// Remove extra spaces and convert it to lowercase.
// Compare the search value with each recipe name.
// Display the matching recipes.
// If the search input is empty, display all recipes.
// If recipes exist but none match, show No Recipe Found.
// If the recipes array is empty, show No Recipe Yet.
// Hide messages that are not needed.
// Do not change the saved recipes.
function searchRecipes() {
  const searchValue = searchInput.value.trim().toLowerCase();

  const matchingRecipes = recipes.filter(function(recipe) {
    return recipe.name.toLowerCase().includes(searchValue);
  });

  displayRecipes(matchingRecipes);
}



// Local Storage

// saveRecipes function:
// Convert the recipes array to JSON.
// Save it in localStorage.
function saveRecipes() {
  localStorage.setItem(storageKey, JSON.stringify(recipes));
}

// loadRecipes function:
// Get the saved recipes from localStorage.
// Convert the saved JSON back into an array.
// Return an empty array if there is no saved data.
function loadRecipes() {
  const savedRecipes = localStorage.getItem(storageKey);

  if (savedRecipes) {
    return JSON.parse(savedRecipes);
  }

  return [];
}