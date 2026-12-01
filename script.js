const statusMessage = document.getElementById("statusMessage");
const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");

let allProducts = [];
const url = "https://dummyjson.com/products?limit=15";

async function getProducts() {
  statusMessage.textContent = "Loading products...";
  productsContainer.innerHTML = "";

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data = await response.json();
    allProducts = data.products;

    displayProducts(allProducts);
  } catch (error) {
    statusMessage.textContent = "Could not load products. Please try again.";
    console.error(error);
  }
}

function displayProducts(products) {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    statusMessage.textContent = "No products found.";
    return;
  }

  statusMessage.textContent = "";

  products.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
      <img src="${product.thumbnail}" alt="${product.title}">
      <h3>${product.title}</h3>
      <p>Price: $${product.price}</p>
      <p>Category: ${product.category}</p>
    `;

    productsContainer.appendChild(card);
  });
}

getProducts();
searchInput.addEventListener("input", function () {
  const searchText = searchInput.value.toLowerCase();

  const filteredProducts = allProducts.filter(function (product) {
    return product.title.toLowerCase().includes(searchText);
  });

  displayProducts(filteredProducts);
});