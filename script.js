document.addEventListener("DOMContentLoaded", function () {
  const loadSection = (url, containerId, callback = null) => {
    fetch(url)
      .then(response => response.text())
      .then(data => {
        document.getElementById(containerId).innerHTML = data;

        if (callback) callback();
      })
      .catch(error => console.error(`Error loading ${url}:`, error));
  };

  loadSection("category.html", "category-container");
  loadSection("about.html", "about-container");
  loadSection("contact.html", "contact-container", () => {
    
    const form = document.querySelector("#contact-container form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("Thank you for your information. We received your response and emailed you a copy.");
        form.reset();
        window.location.href = "home.html";
      });
    }
  });
 
  const themeToggleBtn = document.getElementById("theme-toggle");

  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggleBtn.textContent = "☀️";
  } else {
    themeToggleBtn.textContent = "🌙";
  }
  themeToggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");

    themeToggleBtn.textContent = isDark ? "☀️" : "🌙";


    localStorage.setItem("theme", isDark ? "dark" : "light");
  });
});
