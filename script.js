const mobileMenuButton = document.querySelector(".mobile-menu-button");
const navigation = document.querySelector(".main-navigation");

const dropdown = document.querySelector(".nav-dropdown");
const dropdownButton = document.querySelector(".dropdown-button");

mobileMenuButton.addEventListener("click", () => {
  const menuIsOpen =
    mobileMenuButton.getAttribute("aria-expanded") === "true";

  mobileMenuButton.setAttribute(
    "aria-expanded",
    String(!menuIsOpen)
  );

  navigation.classList.toggle("navigation-open", !menuIsOpen);
});

dropdownButton.addEventListener("click", () => {
  const dropdownIsOpen =
    dropdownButton.getAttribute("aria-expanded") === "true";

  dropdownButton.setAttribute(
    "aria-expanded",
    String(!dropdownIsOpen)
  );

  dropdown.classList.toggle("dropdown-open", !dropdownIsOpen);
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) {
    dropdownButton.setAttribute("aria-expanded", "false");
    dropdown.classList.remove("dropdown-open");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    dropdownButton.setAttribute("aria-expanded", "false");
    dropdown.classList.remove("dropdown-open");

    mobileMenuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("navigation-open");
  }
});
