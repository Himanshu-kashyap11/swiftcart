import { productCatalog } from '../data/products';
import { generateId } from '../utils/generateId';
import { resolveMockData } from '../utils/mockResponse';

const normalizeProduct = (product) => ({
  ...product,
  name: product.name.trim(),
  description: product.description.trim(),
  category: product.category.trim(),
  image: product.image.trim(),
  price: Number(product.price),
  stock: Number(product.stock),
});

export const getProducts = async () => resolveMockData(productCatalog);

export const createProduct = async (product) =>
  resolveMockData({
    id: generateId('prod'),
    ...normalizeProduct(product),
  });

export const updateProduct = async (productId, product) =>
  resolveMockData({
    id: productId,
    ...normalizeProduct(product),
  });
