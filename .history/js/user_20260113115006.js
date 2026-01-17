import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, onValue } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Firebase config
const firebaseConfig = { /* your config */ };
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

let map; // Leaflet map
let markers = [];

window.searchBus = function() {
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();
  const busListDiv = document.getElementById("busList");
  busListDiv.innerHTML = ""; // clear previous results

  if (!source || !destination) {
    alert("Please enter both source and destination.");
    return;
  }

  onValue(ref(db, 'buses'), (snapshot) => {
    const buses = snapshot.val();
    const now = new Date();
    const filteredBuses = Object.entries(buses).filter(([id, bus]) => 
      bus.source === source &&
      bus.destination === destination &&
      new Date(`1970-01-01T${bus.departureTime}:00`) > now
    );

    if (filteredBuses.length === 0) {
      busListDiv.innerHTML = "<p>No available buses at this time.</p>";
      return;
    }

    filteredBuses.forEach(([id, bus]) => {
      const btn = document.createElement("button");
      btn.innerText = `Bus ${bus.busNo} - Departs at ${bus.departureTime}`;
      btn.onclick = () => trackBus(id);
      busListDiv.appendChild(btn);
      busListDiv.appendChild(document.createElement("br"));
    });
  });
};

// Function to track selected bus
function trackBus(busId) {
  if (!map) {
    document.getElementById("map").style.display = "block";
    map = L.map('map').setView([9.93, 78.12], 10);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
  }

  // Remove previous markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  const busRef = ref(db, `buses/${busId}`);
  onValue(busRef, (snapshot) => {
    const bus = snapshot.val();
    if (!bus) return;

    // Update marker
    const marker = L.marker([bus.lat, bus.lng])
      .addTo(map)
      .bindPopup(`Bus ${bus.busNo} - Departs at ${bus.departureTime}`)
      .openPopup();

    markers.push(marker);
    map.setView([bus.lat, bus.lng], 12);
  });
}

