let input = document.querySelector("input");
let progress = document.querySelector(".progress");
let counter = document.querySelector(".counter");
let maxLength = input.getAttribute("maxlength");

counter.textContent = maxLength;

input.addEventListener("input", () => {
  counter.textContent = maxLength - input.value.length;
  progress.style.width = `${(input.value.length * 100) / maxLength}%`;
});
