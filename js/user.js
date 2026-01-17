import { db } from "./firebase.js";
import {
  collection,
  query,
  where,
  onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map;
let busMarker = null;          // ONLY ONE MARKER
let allBuses = [];             // Stores query results

// 🔹 Initialize map once
function initMap(lat, lng) {
  if (!map) {
    map = L.map("map").setView([lat, lng], 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "© OpenStreetMap"
    }).addTo(map);
  }
}

// 🔹 Show ONE bus marker only
function showBus(bus) {
  const { lat, lng, busNo } = bus;

  initMap(lat, lng);

  if (busMarker) {
    // ✅ MOVE existing marker
    busMarker.setLatLng([lat, lng]);
  } else {
    // ✅ Create marker ONCE
    busMarker = L.marker([lat, lng])
      .addTo(map)
      .bindPopup(`Bus No: ${busNo}`)
      .openPopup();
  }

  map.setView([lat, lng], 14);
}

// 🔍 SEARCH BUS
window.searchBus = function () {
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();

  if (!source || !destination) {
    alert("Please enter source and destination");
    return;
  }

  const q = query(
    collection(db, "liveBuses"),
    where("source", "==", source),
    where("destination", "==", destination)
  );

  onSnapshot(q, (snapshot) => {
    allBuses = [];
    snapshot.forEach(doc => {
      allBuses.push({ id: doc.id, ...doc.data() });
    });

    const dropdown = document.getElementById("busSelect");
    const container = document.getElementById("busSelectContainer");

    dropdown.innerHTML = `<option value="">Select a bus</option>`;
    container.style.display = "none";

    // ❌ Remove old marker when searching again
    if (busMarker) {
      map.removeLayer(busMarker);
      busMarker = null;
    }

    if (allBuses.length === 0) {
      alert("No buses found for this route");
      return;
    }

    if (allBuses.length === 1) {
      // ✅ ONLY ONE BUS → SHOW DIRECTLY
      showBus(allBuses[0]);
    } else {
      // ✅ MULTIPLE BUSES → SHOW DROPDOWN
      container.style.display = "block";
      allBuses.forEach(bus => {
        const option = document.createElement("option");
        option.value = bus.id;
        option.textContent = bus.busNo;
        dropdown.appendChild(option);
      });
    }
  });
};

// 🚌 SHOW SELECTED BUS
window.showSelectedBus = function () {
  const selectedId = document.getElementById("busSelect").value;
  if (!selectedId) return;

  const selectedBus = allBuses.find(bus => bus.id === selectedId);

  // ❌ Remove previous marker
  if (busMarker) {
    map.removeLayer(busMarker);
    busMarker = null;
  }

  showBus(selectedBus);
};
