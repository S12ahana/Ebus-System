import { db } from "./firebase.js";
import {
  collection,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map;
let markers = [];
let busesData = {}; // store bus data by busNo

// Initialize map once
map = L.map("map").setView([13.0827, 80.2707], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap"
}).addTo(map);

// 🔍 Search buses by route
window.searchBus = async function () {
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();

  if (!source || !destination) {
    alert("Enter source and destination");
    return;
  }

  // Clear map & dropdown
  clearMarkers();
  busesData = {};
  document.getElementById("busSelect").innerHTML =
    `<option value="">Select a bus</option>`;
  document.getElementById("busSelectContainer").style.display = "none";

  const q = query(
    collection(db, "liveBuses"),
    where("source", "==", source),
    where("destination", "==", destination)
  );

  const snapshot = await getDocs(q);

  if (snapshot.empty) {
    alert("No buses available for this route");
    return;
  }

  // Store bus data
  snapshot.forEach(doc => {
    const bus = doc.data();
    busesData[bus.busNo] = bus;
  });

  const busNumbers = Object.keys(busesData);

  // ✅ Only ONE bus → show directly
  if (busNumbers.length === 1) {
    showBusOnMap(busesData[busNumbers[0]]);
  }
  // ✅ MULTIPLE buses → show dropdown
  else {
    const select = document.getElementById("busSelect");
    busNumbers.forEach(busNo => {
      const option = document.createElement("option");
      option.value = busNo;
      option.textContent = busNo;
      select.appendChild(option);
    });
    document.getElementById("busSelectContainer").style.display = "block";
  }
};

// 🚌 Show selected bus
window.showSelectedBus = function () {
  const busNo = document.getElementById("busSelect").value;
  if (!busNo) return;

  clearMarkers();
  showBusOnMap(busesData[busNo]);
};

// 📍 Add marker
function showBusOnMap(bus) {
  const marker = L.marker([bus.lat, bus.lng])
    .addTo(map)
    .bindPopup(
      `<b>Bus No:</b> ${bus.busNo}<br>
       <b>Route:</b> ${bus.source} → ${bus.destination}`
    )
    .openPopup();

  markers.push(marker);
  map.setView([bus.lat, bus.lng], 14);
}

// ❌ Clear old markers
function clearMarkers() {
  markers.forEach(marker => map.removeLayer(marker));
  markers = [];
}
