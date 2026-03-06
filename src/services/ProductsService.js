import { ref } from 'vue';
import apiClient from '@/api/apiClient';

class ProductsService {
  #products;

  constructor() {
    this.#products = ref([]);
    this.apiError = ref(null);
    this.isLoading = ref(false);
  }

  getProducts() {
    return this.#products;
  }

  async fetchAllProducts() {
    this.isLoading.value = true;
    try {
      const productsApi = await apiClient.get('/products?per_page=12');
      this.#products.value = productsApi.data.data;
    } catch (error) {
      console.log(error);
      this.apiError.value = error.message || 'Error al obtener los usuarios';
    } finally {
      this.isLoading.value = false;
    }
  }
}

export default ProductsService;
