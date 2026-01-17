import { db } from "./firebase.js";
import {
  collection,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map;
let markers = {}; // 🔑 busId → marker
let busesCache = [];

window.searchBus = async function () {
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();

  if (!source || !destination) {
    alert("Enter source and destination");
    return;
  }

  // Initialize map only once
  if (!map) {
    map = L.map("map").setView([20.5937, 78.9629], 5);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap"
    }).addTo(map);
  }

  // Clear old markers
  Object.values(markers).forEach(marker => map.removeLayer(marker));
  markers = {};
  busesCache = [];

  // Firestore query
  const q = query(
    collection(db, "liveBuses"),
    where("source", "==", source),
    where("destination", "==", destination)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    alert("No buses available");
    return;
  }

  snapshot.forEach(doc => {
    busesCache.push({ id: doc.id, ...doc.data() });
  });

  // SINGLE BUS → show directly
  if (busesCache.length === 1) {
    showBusOnMap(busesCache[0]);
    document.getElementById("busSelectContainer").style.display = "none";
  }
  // MULTIPLE BUSES → dropdown
  else {
    populateDropdown(busesCache);
  }
};

// Show single bus correctly
function showBusOnMap(bus) {
  const { id, lat, lng, busNo } = bus;

  if (markers[id]) {
    // ✅ UPDATE marker position
    markers[id].setLatLng([lat, lng]);
  } else {
    // ✅ CREATE marker only once
    markers[id] = L.marker([lat, lng])
      .addTo(map)
      .bindPopup(`Bus No: ${busNo}`)
      .openPopup();
  }

  map.setView([lat, lng], 13);
}

// Dropdown logic
function populateDropdown(buses) {
  const select = document.getElementById("busSelect");
  const container = document.getElementById("busSelectContainer");

  select.innerHTML = `<option value="">Select a bus</option>`;

  buses.forEach(bus => {
    const option = document.createElement("option");
    option.value = bus.id;
    option.textContent = `Bus No: ${bus.busNo}`;
    select.appendChild(option);
  });

  container.style.display = "block";
}

window.showSelectedBus = function () {
  const selectedId = document.getElementById("busSelect").value;
  if (!selectedId) return;

  const bus = busesCache.find(b => b.id === selectedId);
  if (bus) showBusOnMap(bus);
};
