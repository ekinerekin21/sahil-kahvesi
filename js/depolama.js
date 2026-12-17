export function oku(key) {
  const savedValue = localStorage.getItem(key);
  if (savedValue === null) {
    return null;
  }

  try {
    return JSON.parse(savedValue);
  } catch (error) {
    console.error(`"${key}" depolama verisi okunamadı.`, error);
    return null;
  }
}

export function yaz(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
