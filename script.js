const shareButton = document.querySelector(".share__button");
const sharePanel = document.querySelector(".share__panel");
const cardFooter = document.querySelector(".card__footer");

shareButton.addEventListener("click", () => {
  sharePanel.classList.toggle("is-active");
  shareButton.classList.toggle("is-active");
  cardFooter.classList.toggle("is-active");

  shareButton.setAttribute(
    "aria-expanded",
    sharePanel.classList.contains("is-active")
  );
});
