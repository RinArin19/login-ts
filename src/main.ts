import "./style.css";

const form = document.getElementById("loginForm") as HTMLFormElement;
const message = document.getElementById("message") as HTMLParagraphElement;

form.addEventListener("submit", (e: Event) => {
  e.preventDefault();

  const username = (document.getElementById("username") as HTMLInputElement).value;
  const password = (document.getElementById("password") as HTMLInputElement).value;

  // Demo logic (replace with API later)
  if (username === "admin" && password === "admin123") {
    message.style.color = "#4ade80";
    message.textContent = "Login successful!";
  } else {
    message.style.color = "#f87171";
    message.textContent = "Invalid username or password";
  }
});
