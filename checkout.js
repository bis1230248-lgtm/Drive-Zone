// checkout.js
document.addEventListener("DOMContentLoaded", () => {
  // header button
  const backToFleetBtn = document.getElementById("backToFleetBtn");
  if (backToFleetBtn) backToFleetBtn.addEventListener("click", () => (window.location.href = "fleet.html"));

  // footer year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // load selected car from localStorage  بيرجع العربيه ال اخترتها
  const selectedJSON = localStorage.getItem("selectedCar");
  let selected = null;
  if (selectedJSON) { //convert back to an object cause localstorage only stores string
    try {
      selected = JSON.parse(selectedJSON);
    } catch (e) {
      console.warn("Could not parse selectedCar from localStorage", e);
    }
  }

  // summary elements
  const summaryName = document.getElementById("summaryName");
  const summaryCategory = document.getElementById("summaryCategory");
  const summarySeats = document.getElementById("summarySeats");
  const summaryTrans = document.getElementById("summaryTrans");
  const summaryLuggage = document.getElementById("summaryLuggage");
  const summaryPrice = document.getElementById("summaryPrice");
  const summaryImg = document.getElementById("summaryImg");

  if (selected) {
    summaryName.textContent = selected.name || "—";
    summaryCategory.textContent = selected.category || "—";
    summarySeats.textContent = selected.seats || "—";
    summaryTrans.textContent = selected.transmission || "—";
    summaryLuggage.textContent = selected.luggage || "—";
    summaryPrice.textContent = `$${selected.pricePerDay}/day` || "—";
    if (selected.image) summaryImg.src = selected.image;
  } else {
    // no selected car
    summaryName.textContent = "No car selected";
    summaryCategory.textContent = "—";
    summarySeats.textContent = "—";
    summaryTrans.textContent = "—";
    summaryLuggage.textContent = "—";
    summaryPrice.textContent = "—";
    summaryImg.src = "car1.png"; // fallback
  }

  // form controls
  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const pickup = document.getElementById("pickup");
  const dropoff = document.getElementById("dropoff");
  const payment = document.getElementById("payment");
  const terms = document.getElementById("terms");
  const confirmBtn = document.getElementById("confirmBtn");
  const message = document.getElementById("message");

  
   //for default
  confirmBtn.addEventListener("click", (ev) => {
    ev.preventDefault();

    // basic validation
    if (!fullName.value.trim() || !email.value.trim() || !pickup.value || !dropoff.value || !payment.value || !terms.checked) {
      message.textContent = "Please fill all fields and accept the terms.";
      message.style.color = "#f97373";
      return;
    }
    message.style.color = "#22c55e";
    message.textContent = `Booking submitted! Demo only — estimated total $${total} for ${totalDays} day(s).`;

    // optionally: clear localStorage selectedCar after booking
     localStorage.removeItem("selectedCar");
  });
});
