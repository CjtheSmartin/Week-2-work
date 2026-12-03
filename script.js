const button = document.getElementById("myButton");
const greeting = document.getElementById("greeting");
const countText = document.getElementById("count");

const messages = ["Hello World", "Hi there!", "Welcome!", "Nice click!", "Hello again!"];
let clicks = 0;

button.addEventListener("click", function () {
  clicks++;
  countText.textContent = "Button clicked " + clicks + " times";
  greeting.textContent = messages[clicks % messages.length];
});
