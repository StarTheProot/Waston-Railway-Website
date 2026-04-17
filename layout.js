document.addEventListener("DOMContentLoaded", () => {
  loadComponent("footer", "components/footer.html");
});

async function loadComponent(id, file) {
  const element = document.getElementById(id);
  if (!element) return;

  try {
    const response = await fetch(file);
    const html = await response.text();
    element.innerHTML = html;
  } catch (error) {
    console.error(`Error loading component (${file}):`, error);
  }
}
