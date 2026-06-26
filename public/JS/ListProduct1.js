const binId = "682743228a456b79669ef833";
const apiKey = "$2a$10$Ps5wRidX4C2H8yFCWFjLA.Mw/InTpc5D7X.v.btgcY3Sxst1WU1py";
const url = `https://api.jsonbin.io/v3/b/${binId}`;

function displayProducts(products) {
  const productContainer = document.createElement("div");
  productContainer.classList.add(
    "grid",
    "grid-cols-1",
    "sm:grid-cols-2",
    "md:grid-cols-3",
    "gap-8",
    "p-6",
    "place-items-center"
  );

  products.forEach((product) => {
    const productCard = document.createElement("div");
    productCard.classList.add(
      "bg-white",
      "rounded-lg",
      "shadow-md",
      "overflow-hidden",
      "text-black",
      "flex",
      "flex-col",
      "max-w-sm",
      "w-full"
    );

    

    productCard.innerHTML = `
      <div class="h-60 w-full">
        <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover">
      </div>
      <div class="p-3 flex-1 flex flex-col justify-center">
        <h2 class="text-lg font-bold mb-1">${product.name}</h2>
        <p class="text-sm text-gray-600 mb-2">Price: $${product.price}</p>
        <div class="flex space-x-2">
          <button class="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 w-full">
            Add to Cart
          </button>
          <a href="DetailProduct.html" class="bg-pink-500 text-white px-3 py-1 rounded hover:bg-pink-600 w-full text-center">
            Buy Now
          </a>
        </div>
      </div>
    `;
    productCard.addEventListener("click", () => {
      // simpan produk ke localStorage
      localStorage.setItem("detailProduk", JSON.stringify(product));
      // redirect ke detail produk, sesuaikan path file
      window.location.href = "DetailProduct.html";
    });
    


    productContainer.appendChild(productCard);
  });

  productContainer.addEventListener

  const mainContainer = document.querySelector("body");
  mainContainer.appendChild(productContainer);
}
fetch(url, {
  method: "GET",
  headers: {
    "X-Master-Key": apiKey,
  },
})
  .then((response) => response.json())
  .then((data) => {
    const products = data.record.products;
    displayProducts(products);
  })
  .catch((error) => console.error("Error:", error));

  