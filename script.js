// Toggle mobile menu
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Toggle package / pallet
document.querySelectorAll('.pkg-typ span').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.pkg-typ span').forEach(s => s.classList.remove('active'));
    tab.classList.add('active');
    console.log('Selected type:', tab.dataset.type);
  });
});

// Year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Event listeners for How It Works steps
document.querySelectorAll('.step').forEach(step => {
  step.addEventListener('click', () => {
    const num = step.dataset.step;
    alert(`You clicked How It Works step ${num}`);
  });
});

// Event listeners for integration items
document.querySelectorAll('.integration-item').forEach(item => {
  item.addEventListener('click', () => {
    const type = item.dataset.int;
    alert(`You clicked Integration: ${type}`);
  });
});

// Event listeners for service items
document.querySelectorAll('.service-item').forEach(item => {
  item.addEventListener('click', () => {
    const svc = item.dataset.service;
    alert(`You clicked Shipping Service: ${svc}`);
  });
});

// Example handler for GET Quote button
// document.getElementById('get-quote').addEventListener('click', () => {
//   const from = document.getElementById('fromzipcode').value.trim();
//   const to = document.getElementById('tozipcode').value.trim();
//   if (!from || !to) {
//     alert('Please fill both From and To zipcodes.');
//     return;
//   }
//   alert(`Requesting quote from ${from} to ${to}`);
// });

// GET Quote button
// ------------------
const popup = document.getElementById("quote-popup");
const closeBtn = document.getElementById("close-popup");
const okBtn = document.getElementById("popup-ok");

document.getElementById('get-quote').addEventListener('click', () => {
  const from = document.getElementById('fromzipcode').value.trim();
  const to = document.getElementById('tozipcode').value.trim();
  const weight = document.getElementById('weight').value.trim();

  if (!from || !to || !weight) {
    alert('Please fill all fields (From, To, and Weight).');
    return;
  }

  // Fill popup with fake data
  document.getElementById("popup-from").textContent = from;
  document.getElementById("popup-to").textContent = to;
  document.getElementById("popup-weight").textContent =
    weight + " " + document.getElementById("weight-unit").value;

  // Fake price generator
  const fakePrice = (Math.random() * (100 - 20) + 20).toFixed(2);
  document.getElementById("popup-price").textContent = `$${fakePrice}`;

  popup.style.display = "flex";
});

// Close popup
closeBtn.addEventListener("click", () => popup.style.display = "none");
okBtn.addEventListener("click", () => popup.style.display = "none");
window.addEventListener("click", (e) => {
  if (e.target === popup) popup.style.display = "none";
});