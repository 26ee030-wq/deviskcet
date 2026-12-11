// EX4 - JavaScript (TypeScript) form validation for the menu-update form

export interface ValidationResult {
  valid: boolean;
  errors: { [field: string]: string };
}

export function validateMenuForm(
  name: string,
  priceText: string,
  category: string,
  availability: string
): ValidationResult {
  const errors: { [field: string]: string } = {};

  const cleanName = name.trim();
  if (cleanName === "") {
    errors.name = "Item name should not be empty.";
  } else if (!/^[A-Za-z][A-Za-z ()\-]{2,39}$/.test(cleanName)) {
    errors.name = "Use 3-40 letters (spaces, brackets and - allowed).";
  }

  const price = Number(priceText);
  if (priceText.trim() === "") {
    errors.price = "Price is required.";
  } else if (isNaN(price) || price <= 0) {
    errors.price = "Price must be a number greater than 0.";
  } else if (price > 1000) {
    errors.price = "Price cannot be more than ₹1000.";
  }

  if (category === "") {
    errors.category = "Please select a category.";
  }

  if (availability === "") {
    errors.availability = "Please choose availability.";
  }

  return { valid: Object.keys(errors).length === 0, errors };
}
