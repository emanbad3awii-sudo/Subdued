/* ADD TO CART + SAVE TO CART PAGE */
function setImageSwap(imgId, defaultSrc, hoverSrc) {
  const img = document.getElementById(imgId);
  img.src = defaultSrc;

  img.onmouseover = () => {
    img.src = hoverSrc;
  };

  img.onmouseout = () => {
    img.src = defaultSrc;
  };
}

function swapImage(imgId, newSrc) {
  document.getElementById(imgId).src = newSrc;
}

function addToCart(productName, price, imgSrc) {
  console.log(`Added ${productName} - BD ${price} (${imgSrc}) to cart`);
  // Your cart logic here
}

function addToFavorites(button) {
  button.classList.toggle("favorited");
  console.log("Added to favorites");
}



function addToCart(name, price, image) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  cart.push({
    name: name,
    price: price,
    image: image
  });

  localStorage.setItem("cart", JSON.stringify(cart));

  let cartCountElement = document.getElementById("cart-count");
  if (cartCountElement) {
    cartCountElement.textContent = cart.length;
  }
}

/* SHOW CART ITEMS IN CART PAGE */
function displayCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartContainer = document.getElementById("cart-items");
  let totalContainer = document.getElementById("cart-total");

  if (!cartContainer || !totalContainer) return;

  cartContainer.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    totalContainer.textContent = "Total: BD 0.000";
    return;
  }

  cart.forEach(function(item, index) {
    total += item.price;

    cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}">
        <div>
          <h3>${item.name}</h3>
          <p>BD ${item.price}.000</p>
          <button onclick="removeFromCart(${index})">Remove</button>
        </div>
      </div>
    `;
  });

  totalContainer.textContent = "Total: BD " + total + ".000";
}

/* REMOVE ITEM */
function removeFromCart(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
}

/* FAVORITES */
function addToFavorites(button) {
  button.textContent = "♥ Favorited";
  button.classList.toggle("favorited");
}

/* TOPS COLOR SWITCH */
function swapImage(id, newSrc) {
  document.getElementById(id).src = newSrc;
}

/* OTHER ITEMS HOVER SWAP */
function swapImageOnly(el, newSrc) {
  el.src = newSrc;
}

/* LIGHTBOX */
function openLightbox(src) {
  document.getElementById("lightbox").style.display = "flex";
  document.getElementById("lightbox-img").src = src;
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

/* FORM */
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    document.getElementById("form-result").innerText = "Please fill all fields";
    return false;
  }

  document.getElementById("form-result").innerText = "Message sent!";
  return false;
}

/* QUIZ */
function showStyle(type) {
  let text = "";

  if (type === "soft") text = "Soft style ";
  if (type === "minimal") text = "Minimal style ";
  if (type === "street") text = "Streetwear style ";

  document.getElementById("quiz-result").innerText = text;
}

window.onload = displayCart;