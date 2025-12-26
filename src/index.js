import "./style.css";
import backgroung_img from "../src/assets/backgroung_img.png"
import home from "./modules/home";
import about from "./modules/about";
import menu from "./modules/menu";

const conatiner = document.getElementById('content');
const homeBtn = document.getElementById('home-btn');
const menuBtn = document.querySelectorAll('.menu-btn');
const aboutBtn = document.getElementById('about-btn');

home();

function clear() {
    conatiner.innerHTML = "";
    conatiner.style.backgroundImage = backgroung_img;
}

homeBtn.addEventListener('click', () => {
    clear();
    home();
})

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("menu-btn")) {
        clear();
        menu();
    }
});

aboutBtn.addEventListener('click', () => {
    clear();
    about();
})