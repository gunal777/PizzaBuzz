export default function about() {
    const conatiner = document.getElementById('content');
    const div = document.createElement('div');
    const heading = document.createElement('h1');
    const description = document.createElement('p');

    heading.textContent = "OUR STORY";
    description.textContent = "Pizaabuzz is all about bringing people together through great pizza and good vibes. We focus on fresh ingredients, bold flavors, and handcrafted recipes that turn every meal into a memorable experience. Whether you love classic comfort pizzas or exciting new tastes, Pizaabuzz is where every slice creates a buzz."
    
    div.classList.add('about-container');

    div.append(heading,description);
    conatiner.appendChild(div);
}