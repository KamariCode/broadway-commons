const mobileMenuButton = document.querySelector(".mobile-menu-button");
const navigation = document.querySelector(".main-navigation");
const dropdown = document.querySelector(".nav-dropdown");
const dropdownButton = document.querySelector(".dropdown-button");

if (mobileMenuButton && navigation) {
  mobileMenuButton.addEventListener("click", () => {
    const isOpen = mobileMenuButton.getAttribute("aria-expanded") === "true";
    mobileMenuButton.setAttribute("aria-expanded", String(!isOpen));
    navigation.classList.toggle("navigation-open", !isOpen);
  });
}
if (dropdown && dropdownButton) {
  dropdownButton.addEventListener("click", () => {
    const isOpen = dropdownButton.getAttribute("aria-expanded") === "true";
    dropdownButton.setAttribute("aria-expanded", String(!isOpen));
    dropdown.classList.toggle("dropdown-open", !isOpen);
  });
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) {
      dropdownButton.setAttribute("aria-expanded", "false");
      dropdown.classList.remove("dropdown-open");
    }
  });
}
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (dropdownButton && dropdown) {
    dropdownButton.setAttribute("aria-expanded", "false");
    dropdown.classList.remove("dropdown-open");
  }
  if (mobileMenuButton && navigation) {
    mobileMenuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("navigation-open");
  }
});
