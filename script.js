const greetBtn = document.getElementById("greet-btn");
const statusMsg = document.getElementById("status-msg");

let hasGreeted = false;

greetBtn.addEventListener("click", () => {
  hasGreeted = !hasGreeted;

  if (hasGreeted) {
    statusMsg.textContent = "> Welcome! Thanks for visiting my portfolio.";
    statusMsg.classList.add("is-visible");
    greetBtn.classList.add("is-active");
    greetBtn.textContent = "Reset";
  } else {
    statusMsg.textContent = "";
    statusMsg.classList.remove("is-visible");
    greetBtn.classList.remove("is-active");
    greetBtn.textContent = "Say Hello";
  }
});
