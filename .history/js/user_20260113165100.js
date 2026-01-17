import { db } from "./firebase.js";
import {
  collection,
  query,
  where,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let map;
let markers = [];

window.searchBus = async function () {
  const source = document.getElementById("source").value.trim();
  const destination = document.getElementById("destination").value.trim();

  if (!source || !destination) {
    alert("Enter source and destination");
    return;
  }

  // Clear old markers
  markers.forEach(marker => map.removeLayer(marker));
  markers = [];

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

  snapshot.forEach(doc => {
    const bus = doc.data();

    const marker = L.marker([bus.lat, bus.lng])
      .addTo(map)
      .bindPopup(
        `<b>Bus No:</b> ${bus.busNo}<br>
         <b>Route:</b> ${bus.source} → ${bus.destination}`
      );

    markers.push(marker);
  });

  // Focus map
  const firstBus = snapshot.docs[0].data();
  map.setView([firstBus.lat, firstBus.lng], 13);
};
