const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLogin = (values) => {
  const errors = {};

  if (!values.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  }

  return errors;
};

export const validateSignup = (values) => {
  const errors = validateLogin(values);

  if (!values.name.trim()) {
    errors.name = 'Name is required.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.password) {
    errors.password = 'Password is required.';
  } else if (values.password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
};

export const validateProductForm = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Product name is required.';
  }

  if (!values.description.trim()) {
    errors.description = 'Description is required.';
  } else if (values.description.trim().length < 20) {
    errors.description = 'Description should be at least 20 characters.';
  }

  if (!values.category.trim()) {
    errors.category = 'Category is required.';
  }

  if (!values.image.trim()) {
    errors.image = 'Image URL or data string is required.';
  }

  if (values.price === '') {
    errors.price = 'Price is required.';
  } else if (Number(values.price) <= 0) {
    errors.price = 'Price must be greater than 0.';
  }

  if (values.stock === '') {
    errors.stock = 'Stock is required.';
  } else if (!Number.isInteger(Number(values.stock)) || Number(values.stock) < 0) {
    errors.stock = 'Stock must be a whole number of 0 or more.';
  }

  return errors;
};
