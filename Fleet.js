// fleet.js
document.addEventListener("DOMContentLoaded", () => { //waits for the page to load
  const fleetcard = document.getElementById("fleet-card");
  const cars = [
    {
      id: "urban-compact",
      name: "Urban Compact",
      category: "Economy",
      seats: 4,
      transmission: "Automatic",
      luggage: "2 small bags",
      pricePerDay: 39,
      image: "images/urban.jpg"
    },
    {
      id: "family-comfort",
      name: "Family Comfort",
      category: "Sedan",
      seats: 5,
      transmission: "Automatic",
      luggage: "2 large · 1 small",
      pricePerDay: 55,
      image: "images/fam.jpg"
    },
    {
      id: "city-suv",
      name: "City SUV",
      category: "SUV",
      seats: 5,
      transmission: "Automatic",
      luggage: "3 large bags",
      pricePerDay: 79,
      image: "images/suv.jpg"
    },
    {
      id: "business-class",
      name: "Business Class",
      category: "Premium",
      seats: 5,
      transmission: "Automatic",
      luggage: "2 large · 1 small",
      pricePerDay: 99,
      image: "images/vip.jpg"
    },
    {
      id: "weekend-van",
      name: "Weekend Van",
      category: "Minivan",
      seats: 7,
      transmission: "Automatic",
      luggage: "4 large bags",
      pricePerDay: 110,
      image: "images/van.jpg"
    },
    {
      id: "city-saver",
      name: "City Saver",
      category: "Economy",
      seats: 4,
      transmission: "Manual",
      luggage: "1 large · 1 small",
      pricePerDay: 32,
      image: "images/any.jpg"
    },
    {
    id: "eco-zip",
    name: "Eco Zipper",
    category: "Economy",
    seats: 4,
    transmission: "Automatic",
    luggage: "4 Large",
    pricePerDay: 22,
    image: "images/car7.jpg"
  },{
    id: "fuel-lite",
    name: "Fuel Lite",
    category: "Economy",
    seats: 4,
    transmission: "Manual",
    luggage: "3 large · 1 small",
    pricePerDay: 24,
    image: "images/car8.jpg"
  },
  {
    id: "city-dart",
    name: "City Dart",
    category: "Economy",
    seats: 5,
    transmission: "Automatic",
    luggage: "2 large · 2 small",
    pricePerDay: 26,
    image: "images/car9.jpg"
  },
  {
    id: "rio-plus",
    name: "Rio Runner",
    category: "Compact",
    seats: 5,
    transmission: "Automatic",
    luggage: "3 large · 1 small",
    pricePerDay: 25,
    image: "images/car10.jpg"
  },
  {
    id: "yaris-go",
    name: "Yaris Go",
    category: "Economy",
    seats: 5,
    transmission: "Manual",
    luggage: "2 large · 2 small",
    pricePerDay: 15,
    image: "images/car11.jpg"
  },
  {
    id: "accent-e",
    name: "Accent-E",
    category: "Compact",
    seats: 5,
    transmission: "Automatic",
    luggage: "2 large · 2 small",
    pricePerDay: 29,
    image: "images/car12.jpg"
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

function changeSlide() {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}

setInterval(changeSlide, 2000);
