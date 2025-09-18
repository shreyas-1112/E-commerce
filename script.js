// Sample Products (with category added)
const products = [
    { id: 1, name: "Cool Sneakers", price: 50, image: "images/shoes.jpg", category: "clothes" },
    { id: 2, name: "Trendy Jacket", price: 80, image: "images/jacket.jpg", category: "clothes" },
    { id: 3, name: "Stylish Watch", price: 120, image: "images/watch.jpg", category: "accessories" },
    { id: 4, name: "Headphones", price: 40, image: "images/headphones.jpg", category: "electronics" }
  ];
  
  let cart = [];
  let activeCategory = "all"; // default category = show all
  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");
  const cartCount = document.getElementById("cart-count");
  const searchInput = document.getElementById("search");
  
  // Display Products
  function displayProducts(list) {
    productList.innerHTML = "";
    if (list.length === 0) {
      productList.innerHTML = "<p>No products found ❌</p>";
      return;
    }
    list.forEach(p => {
      const product = document.createElement("div");
      product.classList.add("product");
      product.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      `;
      productList.appendChild(product);
    });
  }
  
  // Get filtered list based on search + category
  function getFilteredProducts() {
    const searchValue = searchInput.value.toLowerCase();
  
    return products.filter(p => {
      const matchesCategory = activeCategory === "all" || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchValue);
      return matchesCategory && matchesSearch;
    });
  }
  
  // Category Filter
  function filterCategory(category) {
    activeCategory = category; // set active category
    displayProducts(getFilteredProducts());
  }
  
  // Search Products
  searchInput.addEventListener("input", function () {
    displayProducts(getFilteredProducts());
  });
  
  function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCart();
  
    // Show popup
    const popup = document.getElementById("popup");
    popup.textContent = `✅ ${product.name} added to cart!`;
    popup.classList.add("show");
  
    // Hide after 1.5 seconds
    setTimeout(() => {
      popup.classList.remove("show");
    }, 1500);
  }
  
  
  // Update Cart
  function updateCart() {
    cartItems.innerHTML = "";
    let total = 0;
    cart.forEach((item) => {
      total += item.price;
      const li = document.createElement("li");
      li.textContent = `${item.name} - $${item.price}`;
      cartItems.appendChild(li);
    });
    totalDisplay.textContent = `Total: $${total}`;
    cartCount.textContent = cart.length;
  }
  
  // Load all products on page start
  displayProducts(products);
  