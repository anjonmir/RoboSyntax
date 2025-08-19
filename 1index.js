function loadPage(page) {
  const content = document.getElementById("content");
  content.innerHTML = "<p>Loading content...</p>";

  fetch(page)
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load ${page}`);
      return res.text();
    })
    .then((html) => {
      content.innerHTML = html;

      // If we loaded the home page, attach the home.js script
      if (page.includes("home.html")) {
        const script = document.createElement("script");
        script.src = "./1Home/home.js";
        document.body.appendChild(script);
      }
    })
    .catch((err) => {
      content.innerHTML = `<p>Error loading page: ${err.message}</p>`;
    });
}

// Load home.html by default when site starts
document.addEventListener("DOMContentLoaded", () => {
  loadPage("./1Home/home.html");
});

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

