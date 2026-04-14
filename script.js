const phones = [
  { id: 1, name: "iPhone 14 Pro", price: 999, img: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg" },
  { id: 2, name: "iPhone 13", price: 799, img: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg" },
  { id: 3, name: "iPhone 12", price: 699, img: "https://images.pexels.com/photos/574160/pexels-photo-574160.jpeg" },

  { id: 4, name: "Samsung S23 Ultra", price: 1099, img: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg" },
  { id: 5, name: "Samsung S22", price: 899, img: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg" },
  { id: 6, name: "Samsung A54", price: 499, img: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg" },

  { id: 7, name: "Google Pixel 8", price: 799, img: "https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg" },
  { id: 8, name: "Google Pixel 7", price: 699, img: "https://images.pexels.com/photos/1042143/pexels-photo-1042143.jpeg" },
  { id: 9, name: "Google Pixel 6", price: 599, img: "https://images.pexels.com/photos/3343045/pexels-photo-3343045.jpeg" },

  { id: 10, name: "Xiaomi 13 Pro", price: 699, img: "https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg" },
  { id: 11, name: "Xiaomi Redmi Note 12", price: 299, img: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg" },

  { id: 12, name: "OnePlus 11", price: 849, img: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg" },
  { id: 13, name: "OnePlus Nord", price: 399, img: "https://images.pexels.com/photos/574160/pexels-photo-574160.jpeg" },

  { id: 14, name: "Huawei P50", price: 649, img: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg" },
  { id: 15, name: "Oppo Find X5", price: 749, img: "https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg" }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* PRODUCTS */
if (document.getElementById("products")) {
  phones.forEach(p => {
    document.getElementById("products").innerHTML += `
      <div class="card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="add(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function add(id) {
  const item = phones.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  alert("Added ✔");
}

/* CART */
if (document.getElementById("cartList")) {
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price;

    document.getElementById("cartList").innerHTML += `
      <li>
        ${item.name} - $${item.price}
        <button onclick="removeItem(${i})">❌</button>
      </li>
    `;
  });

  document.getElementById("total").textContent = total;
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}

/* CHECKOUT */
function checkout() {
  localStorage.removeItem("cart");
  alert("Order placed 🎉");
  window.location.href = "index.html";
}

/* LOGIN */
function login() {
  const u = document.getElementById("user").value;
  const p = document.getElementById("pass").value;

  if (u && p) {
    localStorage.setItem("loggedIn", "true");
    alert("Login success 🎉");
    window.location.href = "index.html";
  }
}