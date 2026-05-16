// Select all links inside the mobile menu
document.querySelectorAll(".mobile-menu a").forEach((link) => {
  // Add a click event to each link
  link.addEventListener("click", () => {
    // When a link is clicked, uncheck the menu toggle checkbox
    // This closes the mobile slide‑in menu
    document.getElementById("menu-toggle").checked = false;
  });
});
