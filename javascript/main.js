// APPLICATION DATA

// Create an array of pet objects with ID, name, category, image and description
const pets = [
    { id: 'gerbert', name: 'Gerbert', category: 'cats', image: 'images/gerbert.jpg', description: 'Just a silly little goober' },
    { id: 'luna', name: 'Luna', category: 'cats', image: 'images/luna.jpg', description: 'Shes very elegant yes she is' },
    { id: 'milo', name: 'Milo', category: 'cats', image: 'images/milo.jpg', description: 'A very adventurous little kitten' },
    { id: 'grumpson', name: 'Sir Grumpson III', category: 'cats', image: 'images/Sir Grumpson III.jpg', description: 'A very grumpy kitty with a heart of gold' },
    { id: 'dan', name: 'Dapper Dan', category: 'dogs', image: 'images/dapper dan.jpg', description: 'A charming pug with stylish personality' },
    { id: 'jeff', name: 'Jeffrey Boneson', category: 'dogs', image: 'images/Jeffery boneson.jpg', description: 'A charming dog who loves attention' },
    { id: 'poobear', name: 'Poobear', category: 'dogs', image: 'images/poobear.jpg', description: 'He enjoys basking in the sun!' },
    { id: 'twinkle', name: 'Twinkle', category: 'dogs', image: 'images/Twinkle.jpg', description: 'Shes a cheerful puppy who loves running around' },
    { id: 'hooty', name: 'Hooty', category: 'birds', image: 'images/hooty.jpg', description: 'A quiet owl who enjoys watching everything' },
    { id: 'mordecai', name: 'Mordecai', category: 'birds', image: 'images/mordecai.jpg', description: 'An adventurous blue jay with a rather unusual friendship with a raccoon' },
    { id: 'rafael', name: 'Rafael', category: 'birds', image: 'images/rafael.jpg', description: 'A laidback toucan with style' },
    { id: 'tweety', name: 'Tweety', category: 'birds', image: 'images/Tweety.jpg', description: 'A little bird who loves singing' },
]

const category = document.getElementById("category")
const saved = document.getElementById("saved")
const petCollection = document.getElementById("pet-collection")
const heading = document.querySelector(".content h2")
const feedback = document.getElementById("feedback")
const reset = document.getElementById("reset")

// Create an array of available categories
const categories = ["cats", "dogs", "birds"]

// Create an array to store saved pet IDs
let savedPets = []

// Create an object to store comments for each pet
let comments = {}

// Store the selected category and saved favorites
let selectedCategory = ""
let savedFavorites = false


// EVENT LISTENERS

// Listen for category changes and call filterPets()
category.addEventListener("change", petFilter)

// Listen for saved button clicks and call toggleSavedFavorites()
saved.addEventListener("click", toggleSavedFavorites)

// Listen for clicks inside the pet collection
petCollection.addEventListener("click", function(event){
    
    // Call toggleSave(), addComment() or clearFavorites()
    if (event.target.classList.contains("save-btn")) {
        toggleSave(event)
    }

    if (event.target.classList.contains("comment-btn")) {
        
        addComment(event)
    }

    if (event.target.id === "clear-favorites") {
        clearFavorites()
    }
})

// Listen for reset button clicks and call reset()
reset.addEventListener("click", resetState)

const commentSection= document.getElementById("comments")


// PET CATEGORIES
function petFilter(){
    // Read and store the selected category
    selectedCategory = category.value
    
    // Deactivate the saved favorites
    savedFavorites = false
    saved.setAttribute("aria-pressed", "false")

    // Filter pets based on the selected category
    let filteredPets = pets.filter(pet => pet.category === selectedCategory)

    // If All Pets is selected, display all pets
    if (selectedCategory === "") {
        filteredPets = pets
    }

    // Update the heading
    if (selectedCategory === "") {
        heading.textContent = "All Pets"
    } else {
        heading.textContent = category.options[category.selectedIndex].text
    }

    // If no pets match, display an empty message
    if (filteredPets.length === 0) {
        petCollection.innerHTML = "<p>No pets found in this category</p>"
    } else {
        showPets(filteredPets)
    }

    // Save changes to local storage
    saveState();
}


//PET CARDS
function showPets(filteredPets){
    // Clear the pet collection container
    petCollection.innerHTML = ""
    
    // Loop through the selected pets
    for (const pet of filteredPets){
        const isSaved = savedPets.includes(pet.id)

        // Generate pet cards using template literals
        petCollection.insertAdjacentHTML("beforeend",`
            <article class="pet-card" data-id="${pet.id}">
            
            <button class="save-btn" type="button"
                aria-label="Save ${pet.name}"
                aria-pressed="${isSaved}">
                ${isSaved ? "★" : "☆"}
            </button>

            <img src="${pet.image}" alt="${pet.name}">

            <div class="pet-info">
                <h3>${pet.name}</h3>
                <p>${pet.description}</p>
            </div>

            <div class="comment-section">
                <input type="text" class="comment-input"
                    aria-label="Comment about ${pet.name}"
                    placeholder="Say something nice..">

                <button class="comment-btn" type="button">
                    Add comment
                </button>
            </div>

            </article>
        `)
    }
}


//COMMENTS

function addComment(event){
    
    // Identify the selected pet using its ID
    const card = event.target.closest(".pet-card")
    const petId = card.dataset.id

    // Read and trim the comment input
    const input = card.querySelector(".comment-input")
    const comment = input.value.trim()

    // If the input is empty, display an error and stop
    if (comment === "") {
        showFeedback("Please enter a comment!", "error")
        return
    }

    // Create a comment array if the pet doesn't have one
    if (!comments[petId]) {
        comments[petId] = []
    }
    
    // Add the comment to the selected pet's comments
    comments[petId].push(comment)

    // Display the updated comments
    showComments()

    // Clear the input and display a success message
    input.value = ""
    showFeedback("Your comment was added!", "success")

    // Save changes to local storage
    saveState()

}

//LOCAL STORAGE
function saveState(){

    // Store the current application data
    const state = {
        savedPets: savedPets,
        comments: comments,
        selectedCategory: selectedCategory,
        savedFavorites: savedFavorites
    }

    // Save the application data to local storage
    localStorage.setItem("littleCrittersState", JSON.stringify(state))
}

//SAVE AND UNSAVE FEATURE

function toggleSave(event) {
    // Identify the selected pet using its ID
    const card = event.target.closest(".pet-card")
    const petId = card.dataset.id
    const button = card.querySelector(".save-btn")

    // Check if the pet is already saved
    if (savedPets.includes(petId)) {
        // If saved, remove its ID from the saved array
        savedPets = savedPets.filter(id => id !== petId)

        // Update the star icon and aria-pressed attribute
        button.textContent = "☆"
        button.setAttribute("aria-pressed", "false")

        showFeedback("Pet removed from favorites!", "success")
    } else {
        savedPets.push(petId)

        button.textContent = "★"
        button.setAttribute("aria-pressed", "true")

        showFeedback("Pet added to favorites!", "success")
    }
    // Refresh the collection if the saved view is active
    //will get back to it later

    saveState()
}



// SAVED FAVORITES

function toggleSavedFavorites(){
    // Toggle the saved view status
    savedFavorites = !savedFavorites

    // Update the saved button appearance and aria-pressed attribute
    saved.setAttribute("aria-pressed", savedFavorites)
    if (savedFavorites) {
        
        heading.textContent = "Favorites"

        //display saved pets
        showSavedPets()
    } else {
        // Restore the all Pets collection
        category.value = ""
        petFilter()
    }
    saveState()
}

function showSavedPets() {
    // Filter pets using the saved pet IDs
    const filteredPets = pets.filter(pet => savedPets.includes(pet.id))

    // If empty, display the empty favorites template
    if (filteredPets.length === 0) {
        petCollection.innerHTML =  ` 
            <div class="empty-state">
                <span class="empty-icon">⭐</span>
                <h3>No saved favorites yet!</h3>
                <p>Save your favorite little pets to see them here.</p>
            </div>
        `
            
    }else {
        // Otherwise, display saved pets and the Clear Favorites button
        showPets(filteredPets)

        petCollection.insertAdjacentHTML("beforeend", `
            <div class="favorites-actions">
                <button id="clear-favorites" type="button">
                    Clear Favorites
                </button>
            </div>
        `)
    }
}

// CLEAR FAVORITES
function clearFavorites() {
    // Empty the saved pets array without deleting comments
    savedPets = []

    // Display the empty favorites message
    showSavedPets()

    // Display confirmation and save changes to local storage
    showFeedback("All favorites have been cleared!", "success")
    saveState()
}




// FEEDBACK
function showFeedback(message, type){
    // Display message in the feedback section
    feedback.textContent = message

    // Apply the appropriate success or error class
    feedback.className = type
}



//RESET

function resetState(){
    // Clear saved pets, comments and category preferences
    savedPets = []
    comments = {}
    selectedCategory = ""

    // Deactivate the saved view
    savedFavorites = false
    saved.setAttribute("aria-pressed", "false")

    // Clear comment section
    commentSection.innerHTML = ""    

    // Remove the application's data from local storage
    localStorage.removeItem("littleCrittersState")

    // Restore the default interface
    category.value = ""
    heading.textContent = "Pet Collection"

    petCollection.innerHTML = `
        <p class="prompt">
            Click on a category in the dropdown to display pets.
        </p>
    `
    // Display a reset confirmation message
    showFeedback("Application has been reset!", "success")
}

function loadState() {
    //Get saved data from local storage
    const storedData = localStorage.getItem("littleCrittersState")

    // Check if saved data exists
    if (storedData) {
        const state = JSON.parse(storedData)

        savedPets = state.savedPets
        comments = state.comments
        selectedCategory = state.selectedCategory
        savedFavorites = state.savedFavorites
        category.value = selectedCategory

        if (savedFavorites) {
            heading.textContent = "Favorites"
            saved.setAttribute("aria-pressed", "true")
            showSavedPets()
        } else {
            petFilter()
        }
        showComments()
    }
}

function showComments() {
    commentSection.innerHTML = ""

    // Loop through the pet array
    for (const pet of pets){
        
        if (comments[pet.id]){
            // Loop through the pet's comments
            for (const comment of comments[pet.id]){
                
                const commentBox = document.createElement("div")
                commentBox.classList.add("comment")

                const name = document.createElement("h4")
                name.textContent = pet.name

                const text = document.createElement("p")
                text.textContent = comment

                commentBox.append(name, text)
                commentSection.append(commentBox)
            }
        }
    }
}

//restores application data
loadState()








