// Toggle Buttons
const hostBtn = document.getElementById("hostBtn");
const invitedBtn = document.getElementById("invitedBtn");
const hostForm = document.getElementById("hostForm");
const invitedForm = document.getElementById("invitedForm");

hostBtn.addEventListener("click", () => {
  hostBtn.classList.add("bg-[#00aaff]", "text-white");
  invitedBtn.classList.remove("bg-[#00aaff]", "text-white");
  invitedBtn.classList.add("text-gray-600");
  hostForm.classList.remove("hidden");
  invitedForm.classList.add("hidden");
});

invitedBtn.addEventListener("click", () => {
  invitedBtn.classList.add("bg-[#00aaff]", "text-white");
  hostBtn.classList.remove("bg-[#00aaff]", "text-white");
  hostBtn.classList.add("text-gray-600");
  invitedForm.classList.remove("hidden");
  hostForm.classList.add("hidden");
});

// Carousel Logic
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
let currentSlide = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("hidden", i !== index);
    dots[i].classList.toggle("bg-[#FFC926]", i === index);
    dots[i].classList.toggle("border-[#5138E0]", i !== index);
  });
  currentSlide = index;
}

// Auto Slide every 5 seconds
setInterval(() => {
  const next = (currentSlide + 1) % slides.length;
  showSlide(next);
}, 5000);

// Dot click manual change
dots.forEach((dot, index) => {
  dot.addEventListener("click", () => showSlide(index));
});

// Initialize first slide
showSlide(0);



// ✅ Force numeric-only input for phone fields
function allowOnlyNumbers(inputId) {
  const input = document.getElementById(inputId);
  input.addEventListener("input", function () {
    // Remove any non-numeric characters (letters, spaces, symbols)
    this.value = this.value.replace(/[^0-9]/g, "");
  });

  // Prevent non-numeric keys from typing
  input.addEventListener("keypress", function (e) {
    if (!/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  });
}

allowOnlyNumbers("hostPhone");
allowOnlyNumbers("invitedPhone");


// ------------------------------
// Country Code Popup Logic
// ------------------------------
const openPopupBtn = document.getElementById("openCountryPopup");
const closePopupBtn = document.getElementById("closeCountryPopup");
const countryPopup = document.getElementById("countryPopup");
const countryList = document.getElementById("countryList");
const countrySearch = document.getElementById("countrySearch");
const countryButton = openPopupBtn;

// Open popup
openPopupBtn.addEventListener("click", () => {
  countryPopup.classList.remove("hidden");
});

// Close popup
closePopupBtn.addEventListener("click", () => {
  countryPopup.classList.add("hidden");
});

// Close when clicking outside popup
document.addEventListener("click", (e) => {
  if (!countryPopup.contains(e.target) && !openPopupBtn.contains(e.target)) {
    countryPopup.classList.add("hidden");
  }
});

// Select country
countryList.querySelectorAll("li").forEach(item => {
  item.addEventListener("click", () => {
    countryButton.querySelector("span").textContent = item.dataset.code;
    countryPopup.classList.add("hidden");
  });
});

// Search filter
countrySearch.addEventListener("input", () => {
  const filter = countrySearch.value.toLowerCase();
  countryList.querySelectorAll("li").forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(filter) ? "" : "none";
  });
});

