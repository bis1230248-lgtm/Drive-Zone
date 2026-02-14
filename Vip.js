document.addEventListener("DOMContentLoaded", () => { //waits for the page to load
  const fleetcard = document.getElementById("fleet-card");
  const cars = [
     {
  id: "vip-royale",
  name: "VIP Royale",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "3 large bags",
  pricePerDay: 280,
  image: "images/vip1.jpg"
},

{
  id: "executive-elite",
  name: "Executive Elite",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "2 large bags",
  pricePerDay: 260,
  image: "images/vip2.jpg"
},

{
  id: "platinum-sedan",
  name: "Platinum Sedan",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "3 large bags",
  pricePerDay: 250,
  image: "images/vip3.jpg"
},

{
  id: "lux-prime",
  name: "Lux Prime",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "2 large bags",
  pricePerDay: 270,
  image: "images/vip4.jpg"
},

{
  id: "black-prestige",
  name: "Black Prestige",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "3 large bags",
  pricePerDay: 300,
  image: "images/vip5.jpg"
},

{
  id: "grand-executive",
  name: "Grand Executive",
  category: "VIP",
  seats: 5,
  transmission: "Automatic",
  luggage: "3 large bags",
  pricePerDay: 290,
  image: "images/vip6.jpg"
},

{
  id: "vip-signature",
  name: "VIP Signature",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "2 large bags",
  pricePerDay: 240,
  image: "images/vip8.jpg"
},

{
  id: "royal-premium",
  name: "Royal Premium",
  category: "VIP",
  seats: 5,
  transmission: "Automatic",
  luggage: "4 large bags",
  pricePerDay: 310,
  image: "images/vip9.jpg"
},

{
  id: "imperial-vip",
  name: "Imperial VIP",
  category: "VIP",
  seats: 4,
  transmission: "Automatic",
  luggage: "3 large bags",
  pricePerDay: 320,
  image: "images/vip10.jpg"
}
 
  ];

  // function to build card element
    function createCarCard(car) {
    const card = document.createElement("article");
    card.className = "car-card"; //for css
//articale;self-contained piece of content
    // image
    const imgWrap = document.createElement("div");
    imgWrap.className = "car-img-wrap";
    const img = document.createElement("img");
    img.src = car.image;
    img.alt = car.name;
    imgWrap.appendChild(img);

    // content
    const content = document.createElement("div");
    content.className = "car-content";


    // top row
    const top = document.createElement("div");
    top.className = "car-top";
    const name = document.createElement("h2");
    name.className = "car-name";
    name.textContent = car.name;
    const cat = document.createElement("div");
    cat.className = "car-category";
    cat.textContent = car.category;
    top.appendChild(name);
    top.appendChild(cat);

    // specs
    const specs = document.createElement("div");
    specs.className = "specs-row";
    const chip = (text) => {
      const s = document.createElement("span");
      s.className = "spec-chip";
      s.textContent = text;
      return s;
    };
    specs.appendChild(chip(`${car.seats} seats`));
    specs.appendChild(chip(car.transmission));
    specs.appendChild(chip(car.luggage));

    // bottom row: price + button
    const bottom = document.createElement("div");
    bottom.className = "car-bottom";

    const price = document.createElement("div");
    price.className = "price";
    const priceMain = document.createElement("span");
    priceMain.className = "price-main";
    priceMain.textContent = `$${car.pricePerDay}/day`;
    const priceSub = document.createElement("span");
    priceSub.className = "price-sub";
    priceSub.textContent = "All taxes included";
    price.appendChild(priceMain);
    price.appendChild(priceSub);

    const rentBtn = document.createElement("button");
    rentBtn.className = "rent-btn";
    rentBtn.textContent = "Rent now";

    // click: save selected car to localStorage and go to checkout
    rentBtn.addEventListener("click", () => {
      // save relevant details
      const selected = {
        id: car.id,
        name: car.name,
        pricePerDay: car.pricePerDay,
        category: car.category,
        seats: car.seats,
        transmission: car.transmission,
        luggage: car.luggage,
        image: car.image
      };
      localStorage.setItem("selectedCar", JSON.stringify(selected));
      window.location.href = "checkout.html";
    });

    bottom.appendChild(price);
    bottom.appendChild(rentBtn);

    // assemble
    content.appendChild(top);
    content.appendChild(specs);
    content.appendChild(bottom);

    card.appendChild(imgWrap);
    card.appendChild(content);

    return card;
  }

  // render all cards
  cars.forEach((c) => {
    fleetcard.appendChild(createCarCard(c));
  });

  
  // footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

});
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    window.location.href = "login.html";
  });
}
let slides = document.querySelectorAll(".slide");
let index = 0;

