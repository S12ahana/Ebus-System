// user.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import { getDatabase, ref, get, child, query, orderByChild, equalTo } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-database.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

window.searchBus = async function() {
    const source = document.getElementById('source').value.trim();
    const destination = document.getElementById('destination').value.trim();
    const busListDiv = document.getElementById('busList');

    if (!source || !destination) {
        alert("Please enter both source and destination");
        return;
    }

    busListDiv.innerHTML = "Searching...";

    try {
        const busesRef = ref(db, 'buses'); // assuming your buses are under 'buses' node
        const snapshot = await get(busesRef);

        if (snapshot.exists()) {
            const buses = snapshot.val();
            const availableBuses = [];

            for (const key in buses) {
                const bus = buses[key];
                if (bus.source.toLowerCase() === source.toLowerCase() && bus.destination.toLowerCase() === destination.toLowerCase()) {
                    availableBuses.push(bus);
                }
            }

            if (availableBuses.length === 0) {
                busListDiv.innerHTML = "No buses found.";
                return;
            }

            // Display buses
            busListDiv.innerHTML = "";
            availableBuses.forEach(bus => {
                const busDiv = document.createElement('div');
                busDiv.textContent = `Bus No: ${bus.number} | Source: ${bus.source} | Destination: ${bus.destination}`;
                busListDiv.appendChild(busDiv);
            });

        } else {
            busListDiv.innerHTML = "No buses available.";
        }
    } catch (error) {
        console.error(error);
        busListDiv.innerHTML = "Error fetching buses.";
    }
}
