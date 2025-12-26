export default function home() {
    const conatiner = document.getElementById('content');
    const div = document.createElement('div');
    const resName = document.createElement('h1');
    const description1 = document.createElement('p');
    const description2 = document.createElement('p');
    const menuBtn = document.createElement('button');

    resName.textContent = "Welcome to PizzaBuzz!";
    description1.textContent = "Pizaabuzz is your go-to place for fresh, flavorful pizzas made with love and the finest ingredients. From classic favorites to bold new creations, every pizza is crafted to deliver the perfect balance of taste, texture, and satisfaction. Whether you’re grabbing a quick bite with friends or enjoying a cozy meal with family, Pizaabuzz brings the buzz of great food and good vibes to every slice."
    description2.textContent = "Explore Our Menu!";
    menuBtn.textContent = "Menu";

    menuBtn.classList.add('menu-btn');
    div.classList.add('home-container');

    div.append(resName, description1, description2, menuBtn);
    conatiner.append(div);
}