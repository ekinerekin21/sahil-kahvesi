import { menuUrunleri } from "./menuVerisi.js";
import { getCart, saveCart } from "./sepet.js";

const productGrid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#menu-search");
const categoryFilter = document.querySelector("#category-filter");
const vegetarianFilter = document.querySelector("#vegetarian-filter");
const resultCount = document.querySelector("#results-count");
const cartItems = document.querySelector("#cart-items");
const cartTotal = document.querySelector("#cart-total");
const message = document.querySelector("#menu-message");
const currency = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0
});

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  if (text !== undefined) {
    element.textContent = text;
  }
  return element;
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("tr-TR");
  const category = categoryFilter.value;
  const filteredProducts = [];

  for (let index = 0; index < menuUrunleri.length; index++) {
    const product = menuUrunleri[index];
    const matchesQuery = `${product.ad} ${product.aciklama}`
      .toLocaleLowerCase("tr-TR")
      .includes(query);
    const matchesCategory = category === "all" || product.kategori === category;
    const matchesVegetarian = !vegetarianFilter.checked || product.vejetaryen;

    if (matchesQuery && matchesCategory && matchesVegetarian) {
      filteredProducts.push(product);
    }
  }

  productGrid.replaceChildren();
  resultCount.textContent = `${filteredProducts.length} ürün gösteriliyor`;

  if (filteredProducts.length === 0) {
    productGrid.append(makeElement("p", "cart-empty", "Aramanıza uygun ürün bulunamadı."));
    return;
  }

  for (let index = 0; index < filteredProducts.length; index++) {
    const product = filteredProducts[index];
    const card = makeElement("article", "product-card");
    const title = makeElement("h2", "", product.ad);
    const description = makeElement("p", "product-description", product.aciklama);
    const meta = makeElement("div", "product-meta");
    let categoryName = "Yiyecek";
    if (product.kategori === "kahve") {
      categoryName = "Kahve";
    } else if (product.kategori === "icecek") {
      categoryName = "Soğuk içecek";
    }
    const categoryText = makeElement("span", "product-category", categoryName);
    const price = makeElement("strong", "", currency.format(product.fiyat));
    const addButton = makeElement("button", "", "Sepete ekle");
    addButton.type = "button";
    addButton.dataset.addProduct = product.id;

    meta.append(categoryText, price);
    card.append(title, description, meta, addButton);
    productGrid.append(card);
  }
}

function findProductById(id) {
  for (let index = 0; index < menuUrunleri.length; index++) {
    if (menuUrunleri[index].id === id) {
      return menuUrunleri[index];
    }
  }

  return null;
}

function updateCartBadge(cart) {
  const productIds = Object.keys(cart);
  const badges = document.querySelectorAll("[data-cart-count]");
  let itemCount = 0;

  for (let index = 0; index < productIds.length; index++) {
    itemCount += cart[productIds[index]];
  }

  for (let index = 0; index < badges.length; index++) {
    badges[index].textContent = String(itemCount);
  }
}

function renderCart() {
  const cart = getCart();
  cartItems.replaceChildren();
  let total = 0;

  const productIds = Object.keys(cart);
  if (productIds.length === 0) {
    cartItems.append(makeElement("p", "cart-empty", "Sepetiniz henüz boş."));
  }

  for (let index = 0; index < productIds.length; index++) {
    const id = productIds[index];
    const quantity = cart[id];
    const product = findProductById(id);
    if (!product) {
      continue;
    }

    total += product.fiyat * quantity;
    const row = makeElement("div", "cart-item");
    const itemInfo = makeElement("div");
    itemInfo.append(
      makeElement("span", "cart-item-name", product.ad),
      makeElement("br"),
      makeElement("span", "product-category", currency.format(product.fiyat * quantity))
    );
    const controls = makeElement("div", "cart-item-controls");
    const decrease = makeElement("button", "", "−");
    decrease.type = "button";
    decrease.setAttribute("aria-label", `${product.ad} miktarını azalt`);
    decrease.dataset.changeProduct = id;
    decrease.dataset.delta = "-1";
    const count = makeElement("span", "", String(quantity));
    const increase = makeElement("button", "", "+");
    increase.type = "button";
    increase.setAttribute("aria-label", `${product.ad} miktarını artır`);
    increase.dataset.changeProduct = id;
    increase.dataset.delta = "1";
    const remove = makeElement("button", "", "Sil");
    remove.type = "button";
    remove.setAttribute("aria-label", `${product.ad} ürününü sepetten sil`);
    remove.dataset.removeProduct = id;

    controls.append(decrease, count, increase, remove);
    row.append(itemInfo, controls);
    cartItems.append(row);
  }

  cartTotal.textContent = currency.format(total);
  updateCartBadge(cart);
}

function addProductToCart(event) {
  const button = event.target.closest("[data-add-product]");
  if (!button) {
    return;
  }

  const cart = getCart();
  const currentQuantity = cart[button.dataset.addProduct] || 0;
  if (currentQuantity >= 10) {
    message.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
    return;
  }

  cart[button.dataset.addProduct] = currentQuantity + 1;
  saveCart(cart);
  renderCart();
  message.textContent = "Ürün sepetinize eklendi.";
}

function changeCart(event) {
  const button = event.target.closest("[data-change-product], [data-remove-product]");
  if (!button) {
    return;
  }

  const cart = getCart();
  const id = button.dataset.changeProduct || button.dataset.removeProduct;
  if (button.dataset.removeProduct) {
    delete cart[id];
  } else {
    let change = -1;
    if (button.dataset.delta === "1") {
      change = 1;
    }
    const quantity = (cart[id] || 0) + change;
    if (quantity <= 0) {
      delete cart[id];
    } else if (quantity <= 10) {
      cart[id] = quantity;
    } else {
      message.textContent = "Bir üründen en fazla 10 adet ekleyebilirsiniz.";
      return;
    }
  }

  saveCart(cart);
  renderCart();
  message.textContent = "";
}

productGrid.addEventListener("click", addProductToCart);
cartItems.addEventListener("click", changeCart);

const filterControls = [searchInput, categoryFilter, vegetarianFilter];
for (let index = 0; index < filterControls.length; index++) {
  const control = filterControls[index];
  control.addEventListener("input", renderProducts);
  control.addEventListener("change", renderProducts);
}

window.addEventListener("cartchange", renderCart);
window.addEventListener("storage", renderCart);
renderProducts();
renderCart();
