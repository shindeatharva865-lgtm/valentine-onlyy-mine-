let current = 1;

// music after click
document.addEventListener("click", () => {
  document.getElementById("bgMusic").play();
});

// page navigation
function nextPage() {
  document.getElementById(`page${current}`).classList.remove("active");
  current++;
  document.getElementById(`page${current}`).classList.add("active");
}

function prevPage() {
  document.getElementById(`page${current}`).classList.remove("active");
  current--;
  document.getElementById(`page${current}`).classList.add("active");
}

// NO button runs away 😈
function moveNo() {
  const btn = document.getElementById("noBtn");
  btn.style.position = "absolute";
  btn.style.left = Math.random() * 80 + "%";
  btn.style.top = Math.random() * 80 + "%";
}

// YES celebration 🎉
function yes() {
  alert("YAYYYY!!! 💖🥰");
}
