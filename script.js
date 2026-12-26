const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");

menuButton.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuButton.textContent = isOpen ? "×" : "☰";
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const project = document.getElementById("project").value;
  const message = document.getElementById("message").value.trim();

  // Replace this with a parent-managed business email before publishing.
  const businessEmail = "YOUR-PARENT-MANAGED-EMAIL@example.com";

  if (!name || !message) return;

  if (businessEmail.includes("YOUR-PARENT-MANAGED-EMAIL")) {
    document.getElementById("formNote").textContent =
      "The demo works! Ask your parent to add a parent-managed business email in script.js before publishing.";
    return;
  }

  const subject = encodeURIComponent("ZENVORA website enquiry — " + project);
  const body = encodeURIComponent(
    "Name: " + name + "\nProject: " + project + "\n\nDetails:\n" + message
  );
  window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;
});