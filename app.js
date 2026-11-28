// WYX LX STORE — interactions de départ
const cartButton = document.getElementById("cartButton");
const toast = document.getElementById("toast");
cartButton.addEventListener("click", () => {
  toast.textContent = "Ton panier sera activé lors de la prochaine étape.";
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
});

// Petite variation de profondeur des halos selon le mouvement du pointeur.
// Sur mobile, les animations CSS continuent automatiquement.
if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    document.querySelector(".orb-one").style.translate = `${x}px ${y}px`;
    document.querySelector(".orb-two").style.translate = `${-x}px ${-y}px`;
  });
}
