import { ref } from 'vue';
import apiClient from '@/api/apiClient';

class UsersService {
  #users;

  constructor() {
    this.#users = ref([]);
    this.apiError = ref(null);
    this.isLoading = ref(false);
  }

  getUsers() {
    return this.#users;
  }

  async fetchAllUsers() {
    this.isLoading.value = true;
    try {
      const usersApi = await apiClient.get('/users?per_page=12');
      this.#users.value = usersApi.data.data;
    } catch (error) {
      console.log(error);
      this.apiError.value = error.message || 'Error al obtener los usuarios';
    } finally {
      this.isLoading.value = false;
    }
  }
}

export default UsersService;
