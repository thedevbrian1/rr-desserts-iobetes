export function validateText(text) {
  if (text.length < 2) {
    return "Invalid input";
  }
}

export function validatePrice(price) {
  if (Number(price) <= 0) {
    return "Invalid input";
  }
}
