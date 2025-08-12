
const products = [
  { name: "Phone", category: "electronics", price: 20000, rating: 4.5, img: "images/images/Phone.avif" },
  { name: "Shirts", category: "clothes", price: 1000, rating: 4.0, img: "images/images/shirt.avif" },
  { name: "Chocolates", category: "Sweets", price: 500, rating: 4.8, img: "images/images/sweets.jpeg" },
  { name: "Earbuds", category: "electronics", price: 1500, rating: 4.2, img: "images/images/earbuds.avif" }
];

const productList = document.getElementById("productList");
const categoryFilter = document.getElementById("categoryFilter");
const sortPrice = document.getElementById("sortPrice");

function displayProducts(list) {
  productList.innerHTML = "";
  list.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <p>⭐ ${p.rating}</p>
    `;
    productList.appendChild(card);
  });
}

displayProducts(products);

categoryFilter.addEventListener("change", () => {
  const value = categoryFilter.value;
  let filtered = products;
  if (value !== "all") {
    filtered = products.filter(p => p.category === value);
  }
  displayProducts(filtered);
});

sortPrice.addEventListener("change", () => {
  let sorted = [...products];
  if (sortPrice.value === "low") {
    sorted.sort((a,b) => a.price - b.price);
  } else if (sortPrice.value === "high") {
    sorted.sort((a,b) => b.price - a.price);
  }
  displayProducts(sorted);
});
