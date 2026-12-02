//APPLICATION DATA

//Create an array of pet objects which contain:
// Unique ID
// Pet name
// Pet category
// Pet image
// Pet description

// Create an array containing the available pet categories

// Create a variable to store the selected category

// Create an empty array to store the IDs of saved pets

// Create an object to store comments associated with each pet ID

// Create a boolean to track whether the saved favorites is active

// Create a variable for the local storage key



// EVENT LISTENERS

// Listen for changes to the category dropdown, Call the filterPets() function

// Listen for clicks on the saved button, Call the toggleSavedFavorites() function

// Listen for clicks inside the pet collection container

// If a save star is clicked, Call the toggleSave() function using the pet ID

// If an add comment button is clicked, Call the addComment() function using the pet ID

// If the clear favorites button is clicked, Call the clearFavorites() function

// Listen for clicks on the reset button. Call the reset() function



//PET CATEGORY FILTERING


// Function: filterPets()

// Read the selected value from the category dropdown

// Store the selected category in a variable

// Deactivate the saved favorites view

// Update the saved button active appearance

// If All Pets is selected, display the entire collection

// Otherwise, filter the pets by the selected category

// Update the section heading to match the category

// If no matching pets exist, display an empty message

// Otherwise, call showPets() to display the matching pets

// Save the updated application state to local storage


//PET CARDS


// Function: showPets(pets)

// Clear the existing content inside the pet collection

// Loop through the array of pets

// Use a template literal to generate each pet card

// Include the pet image, name, category and description

// Include a save star, comment input and comment button

// Assign the pet ID using a data attribute

// Check whether the pet ID exists in the saved pets array

// Display a filled star icon if the pet is saved

// Otherwise, display the default star icon

// Insert the generated cards into the pet collection

// Display the relevant comments when applicable



