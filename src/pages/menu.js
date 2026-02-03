export default function show() {
  content.innerHTML = "";
  const intro = document.createElement("h1");
  intro.textContent = "Menu";
  content.append(intro);
}
