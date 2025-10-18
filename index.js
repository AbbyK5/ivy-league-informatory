//Creates and defines the dataset lists
//Creates the parameter variable uni
//Creates the filtered list and sets it to an empty array
//Creates the uniOptions variable and set the definition

var locationList = getColumn("Ivy League Universities", "Location");
var yearList = getColumn("Ivy League Universities", "Year founded");
var uniList = getColumn("Ivy League Universities", "Institution");
var nicknameList = getColumn("Ivy League Universities", "Athletic nickname");

var uni;
var filteredList = [];
var uniOptions = ["Select a University"];

//Gets the options for the dropdown from the list of universities

for (var i = 0; i < uniList.length; i++) {
  appendItem(uniOptions, uniList[i]);
}

//Sets the dropdown options to the list of universities in uniOptions
setProperty("dropdown1", "options", uniOptions);

//When the Go button is clicked:
//Sets the filtered list to an empty array
//Sets the uni parameter to the university chosen by the user
//Calls the updateScreen function and setImage function
//Plays the sound and sets the screen to the output screen
//Sets the location, year, and athletic nickname outputs from the filtered list

onEvent("uniGo", "click", function( ) {
  filteredList = [];
  uni = getText("dropdown1");
  if (uni != "Select a University") {
    getInfo(uni);
    setImage();
    setText("locationOutput", "Location: " + filteredList[0]);
    setText("yearOutput", "Year Founded: " + filteredList[1]);
    setText("athnickOutput", "Athletic Nickname: " + filteredList[2]);
    playSound("sound://category_bell/vibrant_game_star_burst_3.mp3", false);
    setScreen("uniOutput");
  }
});

//When the home button is clicked:
//Plays the sound and sets the screen to the home screen
//Sets the dropdown index to 0
onEvent("homeButton", "click", function( ) {
  playSound("sound://category_bell/vibrant_game_bell_twinkle_positive_touch_1.mp3", false);
  setProperty("dropdown1", "index", 0);
  setScreen("homeScreen");
  filteredList = [];
  setText("locationOutput", "");
  setText("yearOutput", "");
  setText("athnickOutput", "");
  setImageURL("logoOutput", "");
});

//Creates a for loop that runs the length of uniList
//Inside the for loop, if the chosen university is in the data set list:
//Appends items of the same index from location, year, and athletic nickname list to the filtered list
//Outside the for loop, returns the filtered list

function getInfo(uni) {
  for (var i = 0; i < uniList.length; i++) {
    if (uniList[i]== uni) {
      appendItem(filteredList, locationList[i]);
      appendItem(filteredList, yearList[i]);
      appendItem(filteredList, nicknameList[i]);
    }
  }
  return filteredList;
}

//Sets the image output for each university in the list
function setImage() {
  if (uni == "Brown University") {
    setImageURL("logoOutput", "https://upload.wikimedia.org/wikipedia/commons/d/d4/Faunce_House%2C_Brown_University.jpg");
  } else if ((uni == "Columbia University")) {
    setImageURL("logoOutput", "https://upload.wikimedia.org/wikipedia/commons/3/35/Columbia_University_%2852009406881%29.jpg");
  } else if ((uni == "Cornell University")) {
    setImageURL("logoOutput", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTj0tTsT84Nl2aZEMV74mQ3bd5f3YP86jfRpg&s");
  } else if ((uni == "Dartmouth College")) {
    setImageURL("logoOutput", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZQwwHKMwkzTQ30xMFimew8Oe59KRQ2gscyA&s");
  } else if ((uni == "Harvard University")) {
    setImageURL("logoOutput", "https://upload.wikimedia.org/wikipedia/commons/0/0d/Harvard_University_campus-314.jpg");
  } else if ((uni == "University of Pennsylvania")) {
    setImageURL("logoOutput", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbes0CeS5r8xRcFW3V6FOzxFy1tMw2HPHt1Q&s");
  } else if ((uni == "Princeton University")) {
    setImageURL("logoOutput", "https://live.staticflickr.com/65535/52549207512_d58e26394e_b.jpg");
  } else if ((uni == "Yale University")) {
    setImageURL("logoOutput", "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYgf-eDqMj4-UbAtjviAXAsVsZgp94q5dLqQ&s");
  }
}

//The images in this app came from:
//[1] Brown University - commons.wikimedia.org 
//[2] Columbia University - commons.wikimedia.org 
//[3] Cornell University - commons.wikimedia.org 
//[4] Dartmouth College - commons.wikimedia.org
//[5] Harvard University - commons.wikimedia.org 
//[6] University of Pennsylvania - commons.wikimedia.org 
//[7] Princeton University - flickr.com
//[8] Yale University - commons.wikimedia.org 

//The sounds in this app came from:
//[1] Vibrant bell - code.org
//[2] Twinkle bell - code.org

//The dataset in this app came from:
//Ivy League Universities - code.org
