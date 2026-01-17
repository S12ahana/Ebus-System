await addDoc(collection(db, "liveBuses"), {
  busNo: busNo.value,
  source: source.value,
  destination: destination.value,
  lat,
  lng,
  updatedAt: new Date()
});
