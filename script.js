const statusMessage = document.getElementById("statusMessage");
const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const categoryFilter = document.getElementById("categoryFilter");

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

    loadCategories();
    applyControls();
  } catch (error) {
    statusMessage.textContent = "Could not load products. Please try again.";

    console.error(error);
  }
}

function loadCategories() {
  const categories = [];

  allProducts.forEach(function (product) {
    if (!categories.includes(product.category)) {
      categories.push(product.category);
    }
  });

  categories.forEach(function (category) {
    const option = document.createElement("option");

    option.value = category;
    option.textContent = category;

    categoryFilter.appendChild(option);
  });
}

function applyControls() {
  let filteredProducts = [...allProducts];

  const searchText = searchInput.value.toLowerCase();

  // Search by product name
  filteredProducts = filteredProducts.filter(function (product) {
    return product.title.toLowerCase().includes(searchText);
  });

  // Filter by category
  if (categoryFilter.value !== "all") {
    filteredProducts = filteredProducts.filter(function (product) {
      return product.category === categoryFilter.value;
    });
  }

  // Sort by price
  if (sortSelect.value === "low-high") {
    filteredProducts.sort(function (a, b) {
      return a.price - b.price;
    });
  }

  displayProducts(filteredProducts);
}

function displayProducts(products) {
  productsContainer.innerHTML = "";

  if (products.length === 0) {
    statusMessage.textContent = "No products found.";
    return;
  }

  statusMessage.textContent = `${products.length} products found.`;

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

searchInput.addEventListener("input", function () {
  applyControls();
});

categoryFilter.addEventListener("change", function () {
  applyControls();
});

sortSelect.addEventListener("change", function () {
  applyControls();
});

getProducts();
