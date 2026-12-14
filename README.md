# Little Critters
Developer: Sean Awojobi

## What's the Application about?
Little Critters is a simple web application designed for people who enjoy pet collection games. It provides a fun and casual experience where users can discover pets, leave comments and save their favorites.

## Core Features
- Pet Category
- Comments
- Save
- Saved

## Little Critters Site
https://awoj0002.github.io/mtm6302-final-awoj0002/

## Setup 
- Clone the github repo
- Open the project folder in VS code
- Open index.html and click on the the live server to open the application in your web browser
- No additional installations required

## How to use this Application
- Select a pet category from the dropdown menu to display pets
- Enter a comment in a pet's comment box and click add comment
- Click the star icon on a pet card to save or unsave a pet
- Click the Saved button to view your favorited pets
- Click Clear Favorites to remove saved pets
- Click on the Reset button to clear application data and return to its default state

## Data Sources
This application uses uses a locally defined javascript array containing 12 pets across 3 different categories. Each pet comes with a unique ID, name, category, image and description

All pet images are stored locally in the images folder. This application does not use an external API.

## Local Storage
This application uses the browser's Local Storage to store user data under the key LittleCrittersState.

Here's what's being saved:
- Pet ID's
- User comments
- Last selected pet categories
- Saved favorites

The information is restored when the user refreshes the application. Clearing favorites only removes saved pets, while restting the application removes all stored application data.

## Credits

- Client: Sofia Silvaluna
- Fonts: Fredoka and Nunito from Google Fonts
- Pet and hero images:
#### Hero
 https://www.istockphoto.com/photo/large-group-of-pets-posing-together-on-white-background-gm2220211019-636652928

#### Cats 
- https://www.istockphoto.com/photos/eye-level-camera
- https://ovcpetnutrition.uoguelph.ca/category/before-the-bowl/publications/
- https://www.shutterstock.com/image-photo/cute-little-cat-sitting-on-grass-2631066185
- https://www.nationalgeographic.com/adventure/article/140127-cats-pets-animals-nation-dogs-people-science

#### Dogs 
- https://www.istockphoto.com/photos/pug-dog-close-up
- https://www.dreamstime.com/photos-images/mixed-breed-dog-puppy-grey.html
- https://www.dogstrust.org.uk/dog-advice/understanding-your-dog/body-language
- https://stock.adobe.com/ca/search?k=happy+puppy&asset_id=290844781

#### Birds
- https://pixabay.com/photos/bird-owl-ornithology-animal-9266166/
- https://www.exploreworldwide.ca/blog/wildlife-breathtaking-blue-birds
- https://www.kidsburgh.org/pretty-birds-a-pair-of-toucans-just-landed-as-a-double-bill-at-the-aviary/
- https://www.nhm.ac.uk/discover/most-colourful-birds-in-the-uk.html

## Currently Known Limitations
- This application only contains a fixed collection of 12 pets
- Users cannot upload or create new pet profiles
- User data is stored locally and cannot be synchronized across different devices or browsers
- Clearing the browser's Local storage will remove saved application data
- Comments are private the user's browser

## Client Feedback 
"Overall, I think the application meets my expectations nicely. The design is visually appealing, organized, and easy to navigate. The functionality works well, and the features are straightforward to use."

No further fixes/changes are required.

## Technical Summary
All Javascript functionality is implemented in javascript/main.js

- Variables and constants: let and const are used to store application data, DOM elements and user preferences

- Arrays and objects: The pets array stores pet objects, savedPets stores favorite pet ID's and comments store user comments

- Functions: Functions such as petFilter(), showPets() and toggleSave() handle different application features

- Loops: for...of loops are used in showPets() and showComments() to display pets and comments

- Conditionals: if and else statements are used to validate comments, filter pets and check saved favorites

- Array Methods: filter(), includes(), and push() are used to manage pet categories, favorites and comments

- DOM Manipulation: getElementById(), querySelector(), innerHTML and textContent are used to update the interface

- Event Listeners: addEventListener() handles button clicks and category changes

- Event Delegation: A click listener on petCollection handles save, comment and clear favorites actions

- Template Literals: Used in showPets() to dynamically generate pet cards.

- Local Storage and JSON: saveState(), loadState() and resetState() manage persistent application data using Local Storage, JSON.stringify() and JSON.parse()

## Reflection
As a client, I communicated my vision through a project brief outlining its purpose, features and design expectations. I learned the importance of setting realistic requirements as some of my proposed features were too ambitious for the project's scope.

As a developer i worked on Little Critters and translated the client's requirements into a functional web app. One of my biggest challenges was implementing the save feature and ensuring that saved items were displayed correctly in the saved favorites section and remaind saved after refreshing the page.

Overall, this project helped me improve my Javascript, problem-solving and communication skills. I also learned the importance of planning, managing project scope and testing an application to make sure it meets the client's expectations.


