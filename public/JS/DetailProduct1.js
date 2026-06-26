const productData = localStorage.getItem("detailProduk");

if (!productData) {
  alert("Produk tidak ditemukan. Kembali ke daftar produk.");
  window.location.href = "ListProduct1.html"; // sesuaikan path
} else {
  const product = JSON.parse(productData);

  document.querySelector(".image").src = product.image;
  document.querySelector(".image").alt = product.name;
  document.querySelector(".name").textContent = product.name;

  // Tangani typo desription dan description
  const desc = product.description || product.desription || "Deskripsi tidak tersedia.";
  document.querySelector(".description").textContent = desc;

  document.querySelector(".price").textContent = `$${product.price.toLocaleString()}`;

  // Quantity controls jika ada
  const amountInput = document.querySelector("#amount");
  const decreaseButton = document.querySelector("#decrease");
  const increaseButton = document.querySelector("#increase");

  decreaseButton.addEventListener("click", () => {
    let currentValue = parseInt(amountInput.value, 10);
    if (currentValue > 1) {
      amountInput.value = currentValue - 1;
    }
  });

  increaseButton.addEventListener("click", () => {
    let currentValue = parseInt(amountInput.value, 10);
    amountInput.value = currentValue + 1;
  });
}
