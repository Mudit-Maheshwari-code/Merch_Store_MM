import axios from 'axios';

const api = axios.create({
  baseURL: 'https://fakestoreapi.com',
  timeout: 10000,
});

export const fetchProducts = async () => {
  try {
    const response = await api.get('/products');
    return response.data.map(product => ({
      ...product,
      price: product.price * 90
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await api.get(`/products/${id}`);
    const data = response.data;
    if (data) data.price = data.price * 90;
    return data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
};

export const fetchCategories = async () => {
  try {
    const response = await api.get('/products/categories');
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    throw error;
  }
};

export const fetchProductsByCategory = async (category) => {
  try {
    const response = await api.get(`/products/category/${category}`);
    return response.data.map(product => ({
      ...product,
      price: product.price * 90
    }));
  } catch (error) {
    console.error('Error fetching products by category:', error);
    throw error;
  }
};

export default api;
