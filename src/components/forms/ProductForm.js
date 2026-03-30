import { useEffect, useState } from 'react';
import { validateProductForm } from '../../utils/validation';
import FormField from './FormField';

const createDefaultValues = () => ({
  name: '',
  description: '',
  price: '',
  category: '',
  image:
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
  stock: '',
});

const ProductForm = ({ editingProduct, onSubmit, onCancel }) => {
  const [values, setValues] = useState(createDefaultValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(editingProduct);

  useEffect(() => {
    if (editingProduct) {
      setValues({
        name: editingProduct.name,
        description: editingProduct.description,
        price: editingProduct.price,
        category: editingProduct.category,
        image: editingProduct.image,
        stock: editingProduct.stock,
      });
      setErrors({});
    } else {
      setValues(createDefaultValues());
      setErrors({});
    }
  }, [editingProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateProductForm(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(values, editingProduct?.id);
      setValues(createDefaultValues());
      setErrors({});
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="flex items-center justify-between">
        <div>
          <p className="chip">{isEditing ? 'Edit product' : 'Add product'}</p>
          <h2 className="mt-3 text-2xl font-bold text-ink-900">
            {isEditing ? 'Update catalog item' : 'Create a new product'}
          </h2>
        </div>
        {isEditing && (
          <button type="button" className="button-secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>

      <FormField
        label="Product name"
        name="name"
        value={values.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Aurora Pro Keyboard"
      />
      <FormField
        label="Description"
        name="description"
        value={values.description}
        onChange={handleChange}
        error={errors.description}
        placeholder="Write a short product summary"
        as="textarea"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField
          label="Price"
          name="price"
          type="number"
          value={values.price}
          onChange={handleChange}
          error={errors.price}
          placeholder="99.99"
        />
        <FormField
          label="Stock"
          name="stock"
          type="number"
          value={values.stock}
          onChange={handleChange}
          error={errors.stock}
          placeholder="12"
        />
      </div>
      <FormField
        label="Category"
        name="category"
        value={values.category}
        onChange={handleChange}
        error={errors.category}
        placeholder="Workspace"
      />
      <FormField
        label="Image URL or data URI"
        name="image"
        value={values.image}
        onChange={handleChange}
        error={errors.image}
        placeholder="https://example.com/product-image.jpg"
      />

      <button type="submit" className="button-primary w-full" disabled={isSubmitting}>
        {isSubmitting
          ? 'Saving...'
          : isEditing
            ? 'Update product'
            : 'Create product'}
      </button>
    </form>
  );
};

export default ProductForm;
