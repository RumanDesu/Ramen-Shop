// Index-only welcome message
document.addEventListener("DOMContentLoaded", function () {
  const welcomeEl = document.getElementById("index-welcome");
  if (welcomeEl) {
    const hour = new Date().getHours();
    let greeting = "Irasshaimase! Welcome to Menya Ruman Ramen!";
    if (hour < 11) {
      greeting = "Ohayou Gozaimasu! Morning broth is simmering fresh at Menya Ruman Ramen!";
    } else if (hour < 17) {
      greeting = "Konnichiwa! Enjoy a steaming hot lunch bowl at Menya Ruman Ramen!";
    } else {
      greeting = "Konbanwa! Warm up tonight with handcrafted noodles at Menya Ruman Ramen!";
    }
    welcomeEl.textContent = greeting;
  }
});

// Custom JS Function: Interactive Ramen Meal Ticket (Kenbaiki) Calculator
let ticketOrders = [];

function addBowlToTicket(bowlName, priceJpy) {
  const firmnessSelect = document.getElementById("noodle-katasa");
  const firmness = firmnessSelect ? firmnessSelect.value : "Futsu (Regular)";
  ticketOrders.push({ item: `${bowlName} — ${firmness}`, price: priceJpy });
  updateTicketDisplay();
}

function resetMealTicket() {
  ticketOrders = [];
  updateTicketDisplay();
}

function updateTicketDisplay() {
  const listEl = document.getElementById("ticket-items");
  const totalEl = document.getElementById("ticket-total");
  if (!listEl || !totalEl) return;

  listEl.innerHTML = "";
  let totalJpy = 0;

  if (ticketOrders.length === 0) {
    listEl.innerHTML = "<li>Your meal ticket is currently empty. Select a ramen bowl above!</li>";
  } else {
    ticketOrders.forEach((entry, idx) => {
      totalJpy += entry.price;
      const li = document.createElement("li");
      li.textContent = `${idx + 1}. ${entry.item} — ¥${entry.price.toLocaleString()}`;
      listEl.appendChild(li);
    });
  }

  totalEl.textContent = `Total Meal Ticket: ¥${totalJpy.toLocaleString()} (Tax Included)`;
}

function handleReservationSubmit(event) {
  event.preventDefault();
  const guestName = document.getElementById("guest-name").value.trim();
  const guests = document.getElementById("guest-count").value;
  const statusEl = document.getElementById("reservation-status");
  if (guestName && statusEl) {
    statusEl.textContent = `Arigatou gozaimasu, ${guestName}! Counter seating for ${guests} has been reserved at Menya Ruman.`;
    statusEl.style.color = "#4ade80";
    event.target.reset();
  }
}
