// Toggle Dark/Light Theme
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change button text
    themeToggle.textContent = 
        document.body.classList.contains("dark-mode")
        ? "Light Mode"
        : "Dark Mode";
});
