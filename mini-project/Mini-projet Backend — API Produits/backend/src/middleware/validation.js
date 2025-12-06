// Validation middleware for product operations

export const validateProductCreation = (req, res, next) => {
  let { name, price, stock, category } = req.body;
  const errors = [];

  // Type coercion: convert string numbers to actual numbers
  if (price !== undefined && price !== null) {
    const parsedPrice = Number(price);
    if (!isNaN(parsedPrice)) {
      req.body.price = parsedPrice;
      price = parsedPrice;
    }
  }

  if (stock !== undefined && stock !== null) {
    const parsedStock = Number(stock);
    if (!isNaN(parsedStock) && Number.isInteger(parsedStock)) {
      req.body.stock = parsedStock;
      stock = parsedStock;
    }
  }

  // Validate name
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string');
  }

  // Validate price
  if (price === undefined || price === null) {
    errors.push('Price is required');
  } else if (typeof price !== 'number' || isNaN(price) || price <= 0) {
    errors.push('Price must be a number greater than 0');
  }

  // Validate stock
  if (stock !== undefined && stock !== null) {
    if (!Number.isInteger(stock) || stock < 0) {
      errors.push('Stock must be an integer greater than or equal to 0');
    }
  }

  // Validate category
  if (!category || typeof category !== 'string' || category.trim().length === 0) {
    errors.push('Category is required and must be a non-empty string');
  }

  // If there are validation errors, return 400
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

export const validateProductUpdate = (req, res, next) => {
  let { name, price, stock, category } = req.body;
  const errors = [];

  // Type coercion: convert string numbers to actual numbers
  if (price !== undefined && price !== null) {
    const parsedPrice = Number(price);
    if (!isNaN(parsedPrice)) {
      req.body.price = parsedPrice;
      price = parsedPrice;
    }
  }

  if (stock !== undefined && stock !== null) {
    const parsedStock = Number(stock);
    if (!isNaN(parsedStock) && Number.isInteger(parsedStock)) {
      req.body.stock = parsedStock;
      stock = parsedStock;
    }
  }

  // For PUT, all fields are required
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    errors.push('Name is required and must be a non-empty string');
  }

  if (price === undefined || price === null) {
    errors.push('Price is required');
  } else if (typeof price !== 'number' || isNaN(price) || price <= 0) {
    errors.push('Price must be a number greater than 0');
  }

  if (stock === undefined || stock === null) {
    errors.push('Stock is required');
  } else if (!Number.isInteger(stock) || stock < 0) {
    errors.push('Stock must be an integer greater than or equal to 0');
  }

  if (!category || typeof category !== 'string' || category.trim().length === 0) {
    errors.push('Category is required and must be a non-empty string');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

export const validateProductPartialUpdate = (req, res, next) => {
  let { name, price, stock, category } = req.body;
  const errors = [];

  // Type coercion: convert string numbers to actual numbers
  if (price !== undefined && price !== null) {
    const parsedPrice = Number(price);
    if (!isNaN(parsedPrice)) {
      req.body.price = parsedPrice;
      price = parsedPrice;
    }
  }

  if (stock !== undefined && stock !== null) {
    const parsedStock = Number(stock);
    if (!isNaN(parsedStock) && Number.isInteger(parsedStock)) {
      req.body.stock = parsedStock;
      stock = parsedStock;
    }
  }

  // For PATCH, validate only provided fields
  if (name !== undefined) {
    if (typeof name !== 'string' || name.trim().length === 0) {
      errors.push('Name must be a non-empty string');
    }
  }

  if (price !== undefined) {
    if (typeof price !== 'number' || isNaN(price) || price <= 0) {
      errors.push('Price must be a number greater than 0');
    }
  }

  if (stock !== undefined) {
    if (!Number.isInteger(stock) || stock < 0) {
      errors.push('Stock must be an integer greater than or equal to 0');
    }
  }

  if (category !== undefined) {
    if (typeof category !== 'string' || category.trim().length === 0) {
      errors.push('Category must be a non-empty string');
    }
  }

  // Check if at least one field is provided
  if (Object.keys(req.body).length === 0) {
    errors.push('At least one field must be provided for update');
  }

  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors
    });
  }

  next();
};

export const validateProductId = (req, res, next) => {
  const { id } = req.params;
  
  if (!id || isNaN(parseInt(id)) || parseInt(id) <= 0) {
    return res.status(400).json({
      error: 'Invalid product ID',
      details: ['Product ID must be a positive integer']
    });
  }
  
  // Convert to integer
  req.params.id = parseInt(id);
  next();
};
