
// WYX LX STORE — Connexion Supabase

const SUPABASE_URL = "const SUPABASE_URL = "TON_URL_SUPABASE";
const SUPABASE_KEY = "TA_CLE_PUBLISHABLE";
const productGrid = document.getElementById("productGrid");
const cartButton = document.getElementById("cartButton");
const toast = document.getElementById("toast");

function showMessage(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

async function loadProducts() {
  try {
    const response = await fetch(
      `${SUPABASE_URL}/rest/v1/product?select=*`,
      {
        headers: {
          apikey: SUPABASE_KEY,
          Authorization: `Bearer ${SUPABASE_KEY}`
        }
      }
    );

    if (!response.ok) {
      throw new Error("Erreur de connexion Supabase");
    }

    const products = await response.json();

    if (products.length === 0) {
      productGrid.innerHTML =
        "<p>Aucun produit pour le moment.</p>";
      return;
    }

    productGrid.innerHTML = products.map((product) => `
      <article class="product-card">
        <div class="product-visual visual-blue">
          ${
            product.image_url
              ? `<img src="${escapeHTML(product.image_url)}"
                   alt="${escapeHTML(product.name)}"
                   style="width:100%;height:100%;object-fit:cover;">`
              : "<b>✦</b>"
          }
        </div>
        <p class="product-type">
          ${escapeHTML(product.category || "PRODUIT")}
        </p>
        <h3>${escapeHTML(product.name || "Produit")}</h3>
        <p>${escapeHTML(product.description || "")}</p>
        <p class="price">${Number(product.price || 0).toLocaleString("fr-FR")} </p>
      </article>
    `).join("");

  } catch (error) {
    console.error(error);
    showMessage("Impossible de charger les produits.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

cartButton.addEventListener("click", () => {
  showMessage("Le panier sera activé dans une prochaine étape.");
});

if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;

    document.querySelector(".orb-one").style.translate =
      `${x}px ${y}px`;

    document.querySelector(".orb-two").style.translate =
      `${-x}px ${-y}px`;
  });
}

loadProducts();
