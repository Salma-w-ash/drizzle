// footer.js – Newsletter subscription

const form = document.querySelector(".newsletter-form");
const input = document.querySelector(".newsletter-input");
const submitBtn = document.querySelector(".newsletter-submit");

submitBtn.addEventListener("click", handleSubscribe);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSubscribe();
});

function handleSubscribe() {
  const email = input.value.trim();
  if (!email || !email.includes("@")) {
    input.style.borderBottom = "1px solid #c0392b";
    input.placeholder = "Please enter a valid email";
    setTimeout(() => {
      input.style.borderBottom = "";
      input.placeholder = "Your e-mail";
    }, 2000);
    return;
  }

  // Success state
  input.value = "";
  input.placeholder = "Thanks! Check your inbox 🍯";
  submitBtn.textContent = "✓";
  submitBtn.style.color = "#c9a84c";

  setTimeout(() => {
    input.placeholder = "Your e-mail";
    submitBtn.textContent = "→";
    submitBtn.style.color = "";
  }, 3500);
}
