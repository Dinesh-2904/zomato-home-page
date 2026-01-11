// Shortcut for querySelector
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// Run function after DOM loads
const ready = (fn) => document.addEventListener("DOMContentLoaded", fn);

// Simple toast message
const toast = (msg) => {
  const t = document.createElement("div");
  t.innerText = msg;
  t.style.cssText = `
    position:fixed;bottom:30px;left:50%;transform:translateX(-50%);
    background:#e23744;color:white;padding:12px 20px;border-radius:6px;
    box-shadow:0 4px 10px rgba(0,0,0,0.2);z-index:9999;
  `;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
};

// Search handler
const handleSearch = () => {
  const value = $(".search-bar input").value.trim();
  if (!value) {
    toast("Please enter something to search 🔍");
  } else {
    toast(`Searching for "${value}"...`);
    console.log("Search:", value);
  }
};

// Card click effect
const initCards = () => {
  $$(".card").forEach(card => {
    card.addEventListener("click", () => {
      toast(card.querySelector("h3").innerText + " clicked!");
    });
  });
};

// Init
ready(() => {
  $(".search-bar button").addEventListener("click", handleSearch);
  initCards();
});
 alert('Welcome to Zomato');   