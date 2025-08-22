document.getElementById("pendaftaranForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const nama = this.nama.value;
  const email = this.email.value;

  const daftar = document.getElementById("daftarPendaftar");
  const li = document.createElement("li");
  li.textContent = `${nama} (${email})`;
  daftar.appendChild(li);

  this.reset();
});