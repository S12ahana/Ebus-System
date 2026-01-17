import { db } from "./firebase.js";
import { collection, addDoc } 
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.postBus = async function () {
  await addDoc(collection(db, "buses"), {
    busNo: busNo.value,
    type: type.value,
    source: source.value,
    destination: destination.value,
    lat: lat.value,
    lng: lng.value,
    time: new Date()
  });

  alert("Bus Info Added");
};
