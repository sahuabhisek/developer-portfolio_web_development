const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const modal = document.getElementById("projectModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalClose = document.getElementById("modalClose");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light");
themeToggle.textContent = document.body.classList.contains("light") ? "🌙" : "☀️";

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const theme = document.body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("portfolio-theme", theme);
  themeToggle.textContent = theme === "light" ? "🌙" : "☀️";
});

const projectDetails = {
  blinkit: {
    title: "Blinkit Sales Dashboard",
    description: "An interactive Power BI report focused on sales performance, item categories and outlet analysis. Add your exact KPIs, data source, screenshots and repository link before publishing."
  },
  pizza: {
    title: "Pizza Sales Analysis",
    description: "An end-to-end analytics project using PostgreSQL for querying sales data and Power BI for visual reporting. Highlight your business questions, SQL techniques and dashboard insights here."
  },
  customer: {
    title: "Customer Behavior Analysis",
    description: "A data exploration project using Python and Pandas to inspect customer behavior, summarize patterns and create visualizations. Add your verified findings and GitHub repository URL."
  },
  hospital: {
    title: "Hospital Emergency Room Dashboard",
    description: "An Excel reporting project that presents emergency room activity through summary metrics, PivotTables and charts. Add your actual measures and dashboard image here."
  }
};

document.querySelectorAll(".project-detail").forEach(button => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    modalClose.focus();
  });
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

document.getElementById("year").textContent = new Date().getFullYear();
