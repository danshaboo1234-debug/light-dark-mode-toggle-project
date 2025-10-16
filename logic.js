// Light mode aur dark mode buttons ko select kar rahe hain or heading ko bhi select karege
let lightBtn = document.querySelector(".light-mode");
let darkBtn = document.querySelector(".dark-mode");
const heading = document.querySelector("h1");

// Body element ko select kar rahe hain jiska background change karna hai
let body = document.body;

// Light mode button par click hone par light theme apply hogi
lightBtn.addEventListener("click", () => {
  // Body ka background white ho jayega
  body.style.backgroundColor = "#ffffff";
  // Container ka background lightgray ho jayega
  document.querySelector(".container").style.backgroundColor = "lightgray";
  heading.style.color = "black";
  heading.style.textDecoration = "underline solid #000000";
});
// Dark mode button par click hone par dark theme apply hogi
darkBtn.addEventListener("click", () => {
  // Body ka background black ho jayega
  body.style.backgroundColor = "#000000";
  // Container ka background cadetblue ho jayega
  document.querySelector(".container").backgroundColor = "cadeblue";
  heading.style.color = "white";
  heading.style.textDecoration = "underline solid #ffffff";
});
