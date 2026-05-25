function showSection(id) {

  // hide all sections
  const sections = document.querySelectorAll(".section");
  sections.forEach(sec => sec.classList.remove("active"));

  // show selected section
  document.getElementById(id).classList.add("active");

  // change title
  document.getElementById("title").innerText =
    id.charAt(0).toUpperCase() + id.slice(1);
}