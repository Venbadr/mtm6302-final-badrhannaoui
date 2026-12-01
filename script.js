// Personal Recipe Organizer

// Variables and data
// Create an array to store all recipes.
// Each recipe will have an ID, name, ingredients and preparation.
// Create a variable for the localStorage key.


// DOM elements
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
// Display the recipes on the page.
// Show the empty state if there are no recipes.


// F1 - Add Recipe
// Add a submit event listener to the form.
// Call the addRecipe function.

// addRecipe function:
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
// Clear the current recipe list.
// Loop through the recipes.
// Create a recipe card for each recipe.
// Display the recipe name, View Recipe and Delete buttons.
// Keep the ingredients and preparation hidden by default.
// Show the empty state if the recipes array is empty.

// Listen for clicks inside the recipe list.
// If the View Recipe button is clicked, call viewRecipe.

// viewRecipe function:
// Find the selected recipe using its ID.
// Show the ingredients and preparation.
// If the details are already open, hide them.
// Update the aria-expanded attribute.


// F4 - Delete Recipe
// If a Delete button is clicked, call deleteRecipe.

// deleteRecipe function:
// Get the ID of the selected recipe.
// Ask the user to confirm the deletion.
// If confirmed, remove the recipe from the array.
// Save the updated array in localStorage.
// Update the recipe list using the current search value.
// If cancelled, do not change anything.


// F4 - Clear All Recipes
// Add a click event listener to the Clear All Recipes button.
// Call the clearRecipes function.

// clearRecipes function:
// Ask the user to confirm.
// If confirmed, empty the recipes array.
// Remove the saved recipes from localStorage.
// Clear the search input.
// Update the recipe list.
// Show the empty state.
// If cancelled, do not change anything.


// F5 - Search Recipes
// Add an input event listener to the search input.
// Call the searchRecipes function.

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


// Local Storage

// saveRecipes function:
// Convert the recipes array to JSON.
// Save it in localStorage.

// loadRecipes function:
// Get the saved recipes from localStorage.
// Convert the saved JSON back into an array.
// Return an empty array if there is no saved data.