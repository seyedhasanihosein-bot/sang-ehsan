export function isRequired(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isPhone(value) {
  return /^[\d\-+() ]{6,20}$/.test(value);
}

export function isPositiveNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0;
}

export function validateOrderForm(form) {
  const errors = {};

  if (!isRequired(form.fullName)) {
    errors.fullName = 'validation.required';
  }

  if (!isRequired(form.phone)) {
    errors.phone = 'validation.required';
  } else if (!isPhone(form.phone)) {
    errors.phone = 'validation.invalidPhone';
  }

  if (!isRequired(form.city)) {
    errors.city = 'validation.required';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
