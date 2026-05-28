import axios from './axios';

/**
 * Fetch smartphones from the API
 * @returns {Promise<Object>} Products data with array of products
 * @throws {Error} If API request fails
 */
export const getSmartphones = async () => {
  try {
    const response = await axios.get('/products/category/smartphones');
    if (!response.data || !Array.isArray(response.data.products)) {
      throw new Error('Invalid response format');
    }
    return response.data;
  } catch (error) {
    throw new Error(
      error.response?.data?.message || 'Failed to fetch products'
    );
  }
};