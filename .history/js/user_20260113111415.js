import { db } from "./firebase.js";
import { collection, onSnapshot, query, where }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map;
let marker;

window.searchBus = function () {
  const src = document.getElementById("source").value;
  const dest = document.getElementById("destination").value;

  if (!src || !dest) {
    alert("Please enter source and destination");
    return;
  }

  document.getElementById("map").style.display = "block";

  if (!map) {
    map = L.map('map').setView([13.0827, 80.2707], 13);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '© OpenStreetMap'
    }).addTo(map);
  }

  const busQuery = query(
    collection(db, "liveBuses"),
    where("source", "==", src),
    where("destination", "==", dest)
  );

  onSnapshot(busQuery, (snapshot) => {
    snapshot.forEach(doc => {
      const data = doc.data();
      const pos = [data.lat, data.lng];

      if (!marker) {
        marker = L.marker(pos).addTo(map)
          .bindPopup(`Bus: ${data.busNo}`)
          .openPopup();
      } else {
        marker.setLatLng(pos);
      }

      map.setView(pos);
    });
  });
};
