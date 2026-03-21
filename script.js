function searchService() {
  let value = document.querySelector(".search input").value;
  alert("Searching: " + value);
}

// Modal
function openModal() {
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Login (demo)
function login() {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if(email && pass) {
    alert("Login Success");
    closeModal();
  } else {
    alert("Enter details");
  }
}

// Book buttons
document.querySelectorAll(".card button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Service Booked!");
  });
});