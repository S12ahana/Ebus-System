import { db } from "./firebase.js";
import { collection, onSnapshot } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map = L.map('map').setView([13.0827, 80.2707], 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '© OpenStreetMap'
}).addTo(map);


let marker;

const busRef = collection(db, "liveBuses");

onSnapshot(busRef, (snapshot) => {
  snapshot.forEach(doc => {
    const data = doc.data();
    const pos = [data.lat, data.lng];

    if (!marker) {
      marker = L.marker(pos).addTo(map);
    } else {
      marker.setLatLng(pos);
    }

    map.setView(pos);
  });
});
