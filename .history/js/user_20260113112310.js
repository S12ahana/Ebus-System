import { db } from "./firebase.js";
import { collection, query, where, onSnapshot }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map;
let markers = [];

window.searchBus = function () {
  const src = document.getElementById("source").value.trim();
  const dest = document.getElementById("destination").value.trim();

  if (!src || !dest) {
    alert("Enter source and destination");
    return;
  }

  document.getElementById("map").style.display = "block";

  if (!map) {
    map = L.map('map').setView([13.0827, 80.2707], 13); // DEFAULT ONLY

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
  }

  // clear old markers
  markers.forEach(m => map.removeLayer(m));
  markers = [];

  const busQuery = query(
    collection(db, "liveBuses"),
    where("source", "==", src),
    where("destination", "==", dest)
  );

  onSnapshot(busQuery, (snapshot) => {
    snapshot.forEach(doc => {
      const bus = doc.data();
      const pos = [bus.lat, bus.lng];

      const marker = L.marker(pos)
        .addTo(map)
        .bindPopup(`Bus No: ${bus.busNo}`);

      markers.push(marker);
      map.setView(pos); // center on BUS, not user
    });

    if (snapshot.empty) {
      alert("No buses available");
    }
  });
};

