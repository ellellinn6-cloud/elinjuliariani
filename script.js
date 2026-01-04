function tampilkanWaktu() {
  const waktu = new Date();
  document.getElementById("waktu").innerHTML =
    waktu.toLocaleString();
}
