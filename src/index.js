import homePage from "./pages/home.js";
import menuPage from "./pages/menu.js";
import aboutPage from "./pages/about.js";

const btnHome = document.querySelector(".btn-home");
const btnMenu = document.querySelector(".btn-menu");
const btnAbout = document.querySelector(".btn-about");

btnHome.addEventListener("click", homePage);
btnMenu.addEventListener("click", menuPage);
btnAbout.addEventListener("click", aboutPage);
