const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuButton.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => {
        item.classList.toggle(
          "active",
          item.getAttribute("href") === `#${entry.target.id}`
        );
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => observer.observe(section));


// Campus Compass screenshot preview interactions.
const imageModal = document.querySelector(".project-section .image-modal");
if (imageModal) {
  const modalImage = imageModal.querySelector("img");
  document.querySelectorAll(".project-section .shot-open").forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.dataset.full;
      modalImage.src = image;
      modalImage.alt = button.querySelector("img").alt;
      imageModal.classList.add("open");
      imageModal.setAttribute("aria-hidden", "false");
    });
  });

  function closeProjectImageModal() {
    imageModal.classList.remove("open");
    imageModal.setAttribute("aria-hidden", "true");
    modalImage.src = "";
  }

  imageModal.querySelector(".modal-close").addEventListener("click", closeProjectImageModal);
  imageModal.addEventListener("click", (event) => {
    if (event.target === imageModal) closeProjectImageModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeProjectImageModal();
  });
}
