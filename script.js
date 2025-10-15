    // script.js
    const toggleBtn = document.getElementById("toggleBtn");
    const body = document.body;

    toggleBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");

      if (body.classList.contains("dark-mode")) {
        toggleBtn.textContent = "Light Mode";
      } else {
        toggleBtn.textContent = "Dark Mode";
      }
    });

    // Simple cart functionality
    const cartItems = [];
    const cartItemsDiv = document.getElementById("cart-items");
    const productButtons = document.querySelectorAll(".product-card button");
    const checkoutBtn = document.getElementById("checkoutBtn");

    productButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        const card = btn.closest(".product-card");
        const name = card.querySelector("h3").textContent;
        const price = card.querySelector(".price").textContent;
        cartItems.push({ name, price });
        renderCart();
      });
    });

    function renderCart() {
      if (cartItems.length === 0) {
        cartItemsDiv.innerHTML = "<p>Your cart is empty.</p>";
        return;
      }
      cartItemsDiv.innerHTML =
        "<ul>" +
        cartItems
          .map((item) => `<li>${item.name} - ${item.price}</li>`)
          .join("") +
        "</ul>";
    }

    checkoutBtn.addEventListener("click", () => {
      if (cartItems.length === 0) {
        alert("Your cart is empty!");
        return;
      }
      alert("Thank you for your purchase!");
      cartItems.length = 0;
      renderCart();
    });