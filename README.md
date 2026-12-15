# mtm6302-final-badrhannaoui

# Personal Recipe Organizer

## Developer
Badr Hannaoui

## Project Description
A simple and responsive web application that allows users to add, view, search, and clear all saved recipes.

## Milestone 2 – Project Planning

- [Original Client Brief](docs/client-brief.pdf)
- [Application Plan](docs/application-plan.pdf)
- [CommunicationLog](docs/communicationlog.pdf)
- [Mobile Wireframes](docs/mobile-wireframes-Figma.pdf)
- [Desktop Wireframes](docs/desktop-wireframes-Figma.pdf)

## Milestone 3 – Prototype Development

- [Website](https://venbadr.github.io/mtm6302-final-badrhannaoui/)
- [Progress Note](docs/progress-note.md)


## Milestone 4 – Final Application

Personal Recipe Organizer

Features

F1 – Add recipes with a name, ingredients and preparation instructions.

F2 – View and hide recipe details.

F4 – Delete individual recipes or clear all recipes with confirmation.

F5 – Search recipes by name.

Automatically save and load recipes using Local Storage.

Display success, error, empty state and no results messages.

Responsive layout for mobile and desktop devices.


Setup Instructions:

Clone or download the repository.

Open the project folder in Visual Studio Code.

Launch index.html using Live Server.


Usage Instructions:

Complete the Add Recipe form.

Click Add Recipe to save the recipe.

Click View Recipe to display its details.

Use the search bar to find recipes by name.

Click Delete to remove a recipe.

Click Clear All Recipes to remove all saved recipes.


Data Sources

All recipe information is entered by the user. No external APIs or databases are used.

Local Storage Behaviour

Recipes are automatically saved in Local Storage using the key personalRecipeOrganizer. Recipes remain available after refreshing or reopening the application in the same browser. Deleting a recipe updates the saved data, while clearing all recipes removes the application's saved data.

Credits

Developer: Badr Hannaoui

Client: Maya Taylor

Technologies: HTML, CSS and JavaScript

Design and wireframes: Figma

Search is limited to recipe names.

Clearing browser storage removes saved recipes.

### Technical Summary

The application was developed using vanilla JavaScript. All JavaScript functionality is implemented in `script.js`.

JavaScript Concept 

Variables and constants :
Store recipes, the storage key and DOM elements using `let` and `const`. 

 Arrays and objects : 
 Store recipes in an array, with each recipe containing an ID, name, ingredients and preparation. 

 Functions : 
 Organize functionality using `addRecipe()`, `displayRecipes()`, `viewRecipe()`, `deleteRecipe()`, `clearRecipes()` and `searchRecipes()`. 

DOM manipulation : 
Use `querySelector()`, `createElement()`, `appendChild()` and `textContent` to display and update recipes. 

 Event listeners : 
 Handle form submissions, button clicks and search input. 

Conditional statements : 
Validate form inputs, handle confirmations and control interface messages using `if` and `else`. 

Iteration : 
Use `forEach()` inside `displayRecipes()` to display recipes, ingredients and preparation steps. 

 Array methods : 
 Use `push()` to add recipes and `filter()` to delete and search recipes. 

 String methods : 
 Use `trim()`, `toLowerCase()`, `includes()` and `split()` to process user input. 

 Local Storage : 
 Use `saveRecipes()` and `loadRecipes()` to save and retrieve recipe data. 

 Accessibility : 
 Use `aria-expanded` and the `hidden` attribute to manage recipe details and interface states. 

 ### Reflection

**As a Client**

Being a client helped me understand the importance of communication clear requirements and expectations. I learned that providing specific feedback and defining the project scope can help the developer understand what needs to be accomplished and avoid unnecessary changes.

**As a Developer**

I followed the agreed project requirements and used my desktop and mobile wireframes to develop the application. I communicated with my client to clarify the required features and continued following the approved scope when I did not receive further feedback.

One of my main challenges was connecting the JavaScript functionality to the interface and making sure the search, deletion and Local Storage features worked together correctly.

This project helped me improve my JavaScript skills, problem-solving abilities and understanding of DOM manipulation. 
I also learned the importance of planning, testing and maintaining organized code throughout the development process, even tho when the client don't contribute much.