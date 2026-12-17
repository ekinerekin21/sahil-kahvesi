import { oku, yaz } from "./depolama.js";

const STORAGE_KEY = "sahilKahvesiRezervasyonlar";
const form = document.querySelector("#reservation-form");
const reservationList = document.querySelector("#reservation-list");
const message = document.querySelector("#reservation-message");
const dateInput = form.elements.date;

function localDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

dateInput.min = localDateString(new Date());

function getReservations() {
  const reservations = oku(STORAGE_KEY);
  if (reservations === null) {
    return [];
  }

  if (!Array.isArray(reservations)) {
    console.error("Rezervasyon verisi beklenen biçimde değil; kayıtlı liste kullanılmıyor.");
    return [];
  }

  const validReservations = [];
  for (let index = 0; index < reservations.length; index++) {
    const reservation = reservations[index];
    const hasRequiredData =
      reservation &&
      typeof reservation.id === "string" &&
      typeof reservation.name === "string" &&
      typeof reservation.date === "string" &&
      typeof reservation.time === "string" &&
      Number.isInteger(reservation.guests);

    if (hasRequiredData) {
      validReservations.push(reservation);
    }
  }

  return validReservations;
}

function saveReservations(reservations) {
  yaz(STORAGE_KEY, reservations);
  window.dispatchEvent(new Event("reservationchange"));
}

function addText(parent, tag, className, value) {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  element.textContent = value;
  parent.append(element);
}

function renderReservations() {
  reservationList.replaceChildren();
  const reservations = getReservations();
  if (reservations.length === 0) {
    addText(reservationList, "p", "cart-empty", "Henüz kayıtlı rezervasyonunuz yok.");
    return;
  }

  for (let index = 0; index < reservations.length; index++) {
    const reservation = reservations[index];
    const card = document.createElement("article");
    card.className = "reservation-card";
    addText(card, "strong", "", `${reservation.name} · ${reservation.guests} kişi`);
    addText(card, "p", "", `${reservation.date} · ${reservation.time}`);

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "İptal et";
    cancelButton.dataset.cancelReservation = reservation.id;
    cancelButton.setAttribute("aria-label", `${reservation.date} ${reservation.time} rezervasyonunu iptal et`);
    card.append(cancelButton);
    reservationList.append(card);
  }
}

function handleReservationSubmit(event) {
  event.preventDefault();
  if (!form.reportValidity()) {
    return;
  }

  const data = new FormData(form);
  const reservation = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: String(data.get("name")).trim(),
    email: String(data.get("email")).trim(),
    phone: String(data.get("phone")).trim(),
    date: String(data.get("date")),
    time: String(data.get("time")),
    guests: Number(data.get("guests")),
    note: String(data.get("note")).trim()
  };
  const reservations = getReservations();
  reservations.push(reservation);
  saveReservations(reservations);
  renderReservations();
  form.reset();
  dateInput.min = localDateString(new Date());
  message.textContent = "Rezervasyon talebiniz bu tarayıcıya kaydedildi.";
}

function handleReservationClick(event) {
  const button = event.target.closest("[data-cancel-reservation]");
  if (!button) {
    return;
  }

  const oldReservations = getReservations();
  const newReservations = [];

  for (let index = 0; index < oldReservations.length; index++) {
    if (oldReservations[index].id !== button.dataset.cancelReservation) {
      newReservations.push(oldReservations[index]);
    }
  }

  saveReservations(newReservations);
  renderReservations();
  message.textContent = "Rezervasyon iptal edildi.";
}

form.addEventListener("submit", handleReservationSubmit);
reservationList.addEventListener("click", handleReservationClick);
window.addEventListener("storage", renderReservations);
window.addEventListener("reservationchange", renderReservations);
renderReservations();
