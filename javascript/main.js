// APPLICATION DATA

// Create an array of pet objects with ID, name, category, image and description
// Create an array of available categories
// Create an array to store saved pet IDs
// Create an object to store comments for each pet
// Store the selected category and saved view status


// EVENT LISTENERS

// Listen for category changes and call filterPets()
// Listen for saved button clicks and call toggleSavedFavorites()
// Listen for clicks inside the pet collection
// Call toggleSave(), addComment() or clearFavorites()
// depending on the button clicked
// Listen for reset button clicks and call reset()



// PET CATEGORIES

// Read and store the selected category
// Deactivate the saved favorites
// Filter pets based on the selected category
// If All Pets is selected, display all pets
// If no pets match, display an empty message
// Update the heading and pet collection
// Save changes to local storage


//PET CATEGORY FILTER

// Read and store the selected category
// Deactivate the saved favorites
// Filter pets based on the selected category
// If All Pets is selected, display all pets
// If no pets match, display an empty message
// Update the heading and pet collection
// Save changes to local storage

//PET CARDS

// Clear the pet collection container
// Loop through the selected pets
// Generate pet cards using template literals
// Include the pet information, save star and comment input
// Assign each card a unique pet ID
// Display filled stars for saved pets
// Insert the cards into the pet collection



//COMMENTS

// Identify the selected pet using its ID
// Read and trim the comment input
// If the input is empty, display an error and stop
// Add the comment to the selected pet's comments
// Display the updated comments as plain text
// Clear the input and display a success message
// Save changes to local storage

//SAVE AND UNSAVE FEATURE

// Identify the selected pet using its ID
// Check if the pet is already saved
// If saved, remove its ID from the saved array
// Otherwise, add its ID to the saved array
// Update the star icon and aria-pressed attribute
// Refresh the collection if the saved view is active
// Display feedback and save changes to local storage

// SAVED FAVORITES

// Toggle the saved view status
// Update the saved button appearance and aria-pressed attribute
// If active, change the heading to Favorites
// Filter pets using the saved pet IDs
// If empty, display the empty favorites template
// Otherwise, display saved pets and the Clear Favorites button
// If inactive, restore the All Pets collection
// Save changes to local storage

// CLEAR FAVORITES

// Empty the saved pets array without deleting comments
// Display the empty favorites message
// Display confirmation and save changes to local storage

// FEEDBACK

// Receive a message and feedback type
// Display the message in the feedback section
// Apply the appropriate success or error class

//RESET

// Clear saved pets, comments and category preferences
// Deactivate the saved view
// Remove the application's data from local storage
// Restore the default interface
// Display a reset confirmation message









