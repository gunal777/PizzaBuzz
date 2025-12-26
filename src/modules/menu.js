import margherita from "../assets/margherita.png";
import pepperoni from "../assets/pepperoni.png";
import farmhouse from "../assets/farmhouse.png";
import bbqChicken from "../assets/bbqchicken.png";
import paneer from "../assets/paneer.png";
import cheese from "../assets/cheese.png";
import special from "../assets/special.png";

export default function menu() {
    const container = document.getElementById('content');
    const heading = document.createElement("h1");
    const menuContainer = document.createElement('div');
    menuContainer.classList.add('menu-container')

    const menuList = [
        {
            name: "Classic Margherita",
            description: "Fresh tomato sauce, melted mozzarella, and a hint of basil.",
            price: "₹199",
            image: margherita
        },
        {
            name: "Pepperoni Buzz",
            description: "Spicy pepperoni slices with extra cheese on a crispy crust.",
            price: "₹299",
            image: pepperoni
        },
        {
            name: "Farmhouse Feast",
            description: "Mushrooms, sweet corn, onions, and rich mozzarella.",
            price: "₹269",
            image: farmhouse
        },
        {
            name: "BBQ Chicken Blast",
            description: "Grilled chicken chunks with smoky BBQ sauce and cheese.",
            price: "₹329",
            image: bbqChicken
        },
        {
            name: "Spicy Paneer Tikka",
            description: "Marinated paneer cubes with onions, capsicum, and tikka sauce.",
            price: "₹289",
            image: paneer
        },
        {
            name: "Cheese Overload",
            description: "A perfect blend of mozzarella, cheddar, and creamy cheese sauce.",
            price: "₹279",
            image: cheese
        },
        {
            name: "Pizaabuzz Special",
            description: "Loaded with veggies, paneer, olives, and house special sauce.",
            price: "₹349",
            image: special
        }
    ];

    for (let item of menuList) {
        const div = document.createElement('div');
        const img = document.createElement('img');
        const name = document.createElement('h2');
        const description = document.createElement('p');
        const price = document.createElement('p');

        img.src = item.image;
        img.alt = item.name;

        name.textContent = item.name;
        description.textContent = item.description;
        price.textContent = item.price;

        div.classList.add('menu-items');
        div.append(img, name, description, price);
        menuContainer.appendChild(div);
    }

    container.append(heading, menuContainer);
}