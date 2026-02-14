// locations.js - simple Locations page renderer
document.addEventListener("DOMContentLoaded", () => { //waits till the page is loaded الصفحه تحمل
  const locations = [
    {
      name: "Cairo Airport Branch",
      address: "Terminal 2, Cairo International Airport, Cairo",
      phone: "+20 2 2264 0000",
      hours: "24/7"
    },
    {
      name: "Downtown Branch",
      address: "23 Tahrir St, Downtown, Cairo",
      phone: "+20 2 2790 1234",
      hours: "08:00 — 20:00"
    },
    {
      name: "Alexandria Seaside",
      address: "Corniche El Nile, Alexandria",
      phone: "+20 3 489 5678",
      hours: "08:00 — 19:00"
    },
    {
      name: "Giza Mall",
      address: "Giza Plaza, Giza",
      phone: "+20 2 3456 7890",
      hours: "09:00 — 22:00"
    },
    {
      name: "New Cairo",
      address: "Salah Salem Rd, New Cairo",
      phone: "+20 2 2345 6789",
      hours: "08:00 — 20:00"
    },
    {
      name: "Helwan Parking",
      address: "Helwan Street 14, Helwan",
      phone: "+20 2 9988 7766",
      hours: "09:00 — 18:00"
    }
  ];

  const grid = document.getElementById("locationsGrid");

  function createCard(loc) {
    const card = document.createElement("article");
    card.className = "location-card";

    const title = document.createElement("div");
    title.className = "location-title";
    title.textContent = loc.name;

    const addr = document.createElement("div");
    addr.className = "location-address";
    addr.textContent = loc.address;

    const meta = document.createElement("div");
    meta.className = "location-meta";
    meta.innerHTML = `<span>Hours: ${loc.hours}</span><span>Phone: ${loc.phone}</span>`;

    const actions = document.createElement("div");
    actions.className = "location-actions";

    const mapBtn = document.createElement("button");
    mapBtn.className = "btn-map";
    mapBtn.textContent = "View on map";
    mapBtn.addEventListener("click", () => {
      // open Google Maps search for this address
      const q = encodeURIComponent(`${loc.name} ${loc.address}`);
      window.open(`https://www.google.com/maps/search/?api=1&query=${q}`, "_blank");
    });

    const phoneBtn = document.createElement("button");
    phoneBtn.className = "btn-phone";
    phoneBtn.textContent = loc.phone;
    phoneBtn.addEventListener("click", () => {
      // attempt to call (tel:)
      window.location.href = `tel:${loc.phone.replace(/\s+/g, "")}`;
    }); //removes spaces from phone string
    

    actions.appendChild(mapBtn);
    actions.appendChild(phoneBtn);

    card.appendChild(title);
    card.appendChild(addr);
    card.appendChild(meta);
    card.appendChild(actions);

    return card;
  }

  locations.forEach((l) => grid.appendChild(createCard(l)));

  // header interactions
  const logo = document.getElementById("logoLink");
  if (logo) logo.addEventListener("click", () => (window.location.href = "index.html"));

  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) loginBtn.addEventListener("click", () => (window.location.href = "login.html"));

  // footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
});
