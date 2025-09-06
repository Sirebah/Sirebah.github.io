document.addEventListener("DOMContentLoaded", () => {
  // Scroll vers projets
  const btnProjects = document.getElementById("btnProjects");
  btnProjects.addEventListener("click", () => {
    document.querySelector("#projects").scrollIntoView({ behavior: "smooth" });
  });

  // Modale
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const modalText = document.getElementById("modalText");
  const closeModal = document.getElementById("closeModal");

  const projectDetails = {
    librairie: {
      title: "Gestion de librairie",
      text: "Application JavaFX avec MySQL permettant de gérer les stocks et ventes d’une librairie."
    },
    stock: {
      title: "Gestion de stock",
      text: "Application Spring Boot et Java pour gérer automatiquement les stocks d’une entreprise."
    }
  };

  document.querySelectorAll(".btn-info").forEach(btn => {
    btn.addEventListener("click", () => {
      const project = btn.dataset.project;
      modalTitle.textContent = projectDetails[project].title;
      modalText.textContent = projectDetails[project].text;
      modal.style.display = "flex";
    });
  });

  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});
