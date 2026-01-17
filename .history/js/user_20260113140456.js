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
    map = L.map('map').setView([13.0827, 80.2707], 6);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19
    }).addTo(map);
  }

  markers.forEach(m => map.removeLayer(m));
  markers = [];

  const q = query(
    collection(db, "liveBuses"),
    where("source", "==", src),
    where("destination", "==", dest)
  );

  onSnapshot(q, (snap) => {
    if (snap.empty) {
      alert("No buses found");
      return;
    }

    snap.forEach(doc => {
      const b = doc.data();
      const marker = L.marker([b.lat, b.lng])
        .addTo(map)
        .bindPopup(`Bus No: ${b.busNo}`);

      markers.push(marker);
    });

    map.fitBounds(L.featureGroup(markers).getBounds());
  });
};
