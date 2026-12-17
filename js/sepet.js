import { menuUrunleri } from "./menuVerisi.js";
import { oku, yaz } from "./depolama.js";

const STORAGE_KEY = "sahilKahvesiSepet";

export function getCart() {
  const parsedCart = oku(STORAGE_KEY);
  if (parsedCart === null) {
    return {};
  }

  if (!parsedCart || typeof parsedCart !== "object" || Array.isArray(parsedCart)) {
    console.error("Sepet verisi beklenen biçimde değil; kayıtlı sepet kullanılmıyor.");
    return {};
  }

  const cleanCart = {};
  const savedProductIds = Object.keys(parsedCart);

  for (let cartIndex = 0; cartIndex < savedProductIds.length; cartIndex++) {
    const productId = savedProductIds[cartIndex];
    const quantity = parsedCart[productId];
    let productExists = false;

    for (let productIndex = 0; productIndex < menuUrunleri.length; productIndex++) {
      if (menuUrunleri[productIndex].id === productId) {
        productExists = true;
        break;
      }
    }

    const quantityIsWholeNumber = typeof quantity === "number" && quantity % 1 === 0;
    if (productExists && quantityIsWholeNumber && quantity > 0 && quantity <= 10) {
      cleanCart[productId] = quantity;
    }
  }

  return cleanCart;
}

export function saveCart(cart) {
  yaz(STORAGE_KEY, cart);
  window.dispatchEvent(new Event("cartchange"));
}

export function getCartCount() {
  const cart = getCart();
  const productIds = Object.keys(cart);
  let total = 0;

  for (let index = 0; index < productIds.length; index++) {
    total += cart[productIds[index]];
  }

  return total;
}
