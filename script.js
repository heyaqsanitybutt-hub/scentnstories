const cartCountElement = document.getElementById("cartCount");
const toastContainer = document.getElementById("toastContainer");
const contactForm = document.getElementById("contactForm");
const searchForm = document.getElementById("searchForm");

let cartCount = 0;

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast-message";
  toast.textContent = message;
  toastContainer.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add("visible");
  });

  setTimeout(() => {
    toast.classList.remove("visible");
    toast.addEventListener("transitionend", () => toast.remove(), { once: true });
  }, 2500);
}

function updateCartCount() {
  cartCount += 1;
  if (cartCountElement) {
    cartCountElement.textContent = cartCount;
  }
  showToast("Product added to cart");
}

function resetContactForm() {
  if (contactForm) {
    contactForm.reset();
  }
}

function handleFormSubmit(event) {
  event.preventDefault();
  showToast("Message sent — we will contact you shortly.");
  resetContactForm();
  const modalEl = document.querySelector('.modal.show');
  if (modalEl && window.bootstrap) {
    const modal = bootstrap.Modal.getInstance(modalEl);
    if (modal) modal.hide();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  if (cartCountElement) {
    cartCountElement.textContent = cartCount;
  }

  document.querySelectorAll(".btn-add").forEach(button => {
    button.addEventListener("click", event => {
      event.preventDefault();
      updateCartCount();
    });
  });

  document.querySelectorAll("button").forEach(button => {
    if (button.closest(".search-wrapper")) return;
    button.addEventListener("click", () => {
      button.classList.add("btn-clicked");
      setTimeout(() => button.classList.remove("btn-clicked"), 160);
    });
  });

  if (searchForm) {
    const searchInput = searchForm.querySelector("input[type='search']");

    searchInput?.addEventListener("focus", () => {
      searchInput.placeholder = "Type a fragrance, brand, or mood...";
    });

    searchInput?.addEventListener("blur", () => {
      searchInput.placeholder = "Search products";
    });

    searchForm.addEventListener("submit", event => {
      const queryText = searchInput?.value.trim();
      if (!queryText) {
        event.preventDefault();
        alert("Please enter a search term.");
        showToast("Please enter a search term.");
        searchInput?.focus();
      } else {
        event.preventDefault();
        showToast(`Searching for "${queryText}"`);
        searchInput?.blur();
      }
    });
  }

  if (contactForm) {
    contactForm.addEventListener("submit", handleFormSubmit);
  }

  const yearElement = document.getElementById("footerYear");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});


