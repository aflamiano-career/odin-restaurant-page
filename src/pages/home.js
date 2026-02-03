export default function show() {
  content.innerHTML = "";
  const intro = document.createElement("h1");
  intro.textContent = "Home";
  content.append(intro);
}
