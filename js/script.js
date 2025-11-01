document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("orderForm");
  const tableBody = document.querySelector("#orderTable tbody");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const order = {
        nama: data.get("nama"),
        email: data.get("email"),
        produk: data.get("produk"),
        jumlah: data.get("jumlah")
      };
      localStorage.setItem("order", JSON.stringify(order));
      alert("Pemesanan berhasil!");
      form.reset();
    });
  }

  if (tableBody) {
    const order = JSON.parse(localStorage.getItem("order"));
    if (order) {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${order.nama}</td>
        <td>${order.email}</td>
        <td>${order.produk}</td>
        <td>${order.jumlah}</td>
      `;
      tableBody.appendChild(row);
    }
  }
});
