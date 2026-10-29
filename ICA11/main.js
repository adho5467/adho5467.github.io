// Complete variable definitions and random functions

const customName = document.getElementById("custom-name");
const generateBtn = document.querySelector(".generate");
const story = document.querySelector(".story");

function randomValueFromArray(array) {
  const random = Math.floor(Math.random() * array.length);
  return array[random];
}

// Raw text strings

const characters = ["Darth Vader", "Luke Skywalker", "Leia Organa"];
// Willy the Goblin
// Big Daddy
// Father Christmas

const places = ["The Death Star", "The Millenium Falcon", "Tatooine"]
// the soup kitchen
// Disneyland
// the White House
const events = ["falling droids", "a sudden lightdsaber battle", "a group of rouge Jawa"]
// spontaneously combusted
// melted into a puddle on the sidewalk
// turned into a slug and slithered away

// Partial return random string function

function returnRandomStoryString() {
    const randomCharacter = randomValueFromArray(characters);
    const randomPlace = randomValueFromArray(places);
    const randomEvent = randomValueFromArray(events);
  // It was 94 Fahrenheit outside, so :insertx: went for a walk. When they got to :inserty:, they stared in horror for a few moments, then :insertz:. Bob saw the whole thing, but was not surprised — :insertx: weighs 300 pounds, and it was a hot day.
    let storyText = `It was a dark and stormy night and about 32 Fahrenheit outside ${randomCharacter} was in ${randomPlace} and was suddenly ambushed by ${randomEvent}. Bob was Shocked as ${randomCharacter} respond by throwing a droid that weighs 300 pounds at Bob in response.`
  return storyText;
}

// Event listener and partial generate function definition

generateBtn.addEventListener("click", generateStory);

function generateStory() {
    let newStory = returnRandomStoryString();
  if (customName.value !== "") {
    const name = customName.value;
    newStory = newStory.replace("Bob", name);
  }

  if (document.getElementById("uk").checked) {
    const weight = `${Math.round(300/14)} stone`;
    const temperature = `${Math.round(32-32)} Celsius`;
    newStory = newStory.replace("300 pounds", weight);
    newStory = newStory.replace("32 Fahrenheit", temperature)
  }

  // TODO: replace "" with the correct expression
  story.textContent = newStory;
  story.style.visibility = "visible";
}