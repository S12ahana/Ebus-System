await addDoc(collection(db, "liveBuses"), {
  busNo,
  source,
  destination,
  lat,
  lng,
  updatedAt: new Date()
});
