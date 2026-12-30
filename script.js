const swapBtn = document.getElementById("swap-all-btn");
const menu = document.getElementById("menu");

let lang = "en"; // "en" = English, "ka" = Georgian

function buildCard(choco) {
  const card = document.createElement("article");
  card.className = "choco-card";

  const img = document.createElement("img");
  img.className = "choco-image";
  img.src = choco.image;
  img.alt = choco.name[lang];
  img.loading = "lazy";
  img.addEventListener("error", () => {
    // Shown when the image file doesn't exist yet
    img.remove();
    const placeholder = document.createElement("div");
    placeholder.className = "choco-placeholder";
    placeholder.textContent = choco.name[lang];
    card.prepend(placeholder);
  });

  const name = document.createElement("h2");
  name.className = "choco-name";
  name.textContent = choco.name[lang];

  const price = document.createElement("p");
  price.className = "choco-price";
  price.textContent = choco.price[lang];

  if (choco.ingredients[lang]) {
    const ingredients = document.createElement("p");
    ingredients.className = "choco-ingredients";
    ingredients.textContent = choco.ingredients[lang];
    card.append(img, name, ingredients, price);
  } else {
    card.append(img, name, price);
  }
  return card;
}

function renderMenu() {
  menu.innerHTML = "";

  CATEGORIES.forEach((category) => {
    const section = document.createElement("section");
    section.className = "category";

    const title = document.createElement("h1");
    title.className = "category-title";
    title.textContent = category.name[lang];

    const grid = document.createElement("div");
    grid.className = "gallery";
    category.items.forEach((choco) => grid.appendChild(buildCard(choco)));

    section.append(title, grid);
    menu.appendChild(section);
  });
}

swapBtn.addEventListener("click", () => {
  lang = lang === "en" ? "ka" : "en";
  swapBtn.textContent = lang === "en" ? "🇬🇧" : "🇬🇪";
  swapBtn.setAttribute(
    "aria-label",
    lang === "en" ? "Switch to Georgian" : "Switch to English"
  );
  renderMenu();
});

renderMenu();