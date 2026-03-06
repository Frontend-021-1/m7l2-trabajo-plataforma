<script setup>
import { onMounted } from 'vue'
import UsersService from '@/services/UsersService';
import LoadingComponent from './LoadingComponent.vue';
import UsersTable from './UsersTable.vue';

const service = new UsersService()
const users = service.getUsers()
const apiError = service.apiError
const isLoading = service.isLoading

// Cargamos datos de la API en este ciclo de vida
onMounted(() => service.fetchAllUsers())
</script>

<template>
  <div>
    <Transition mode="out-in">
      <section v-if="isLoading">
        <LoadingComponent />
      </section>

      <section v-else-if="apiError">
        <h2>Hubo un problema</h2>
        <p class="text-danger">{{ apiError }}</p>
      </section>

      <section v-else>
        <UsersTable :users />
      </section>
    </Transition>
  </div>
</template>

<style scoped>
.v-enter-active,
.v-leave-active {
  transition: opacity 0.5s ease;
}

.v-enter-from,
.v-leave-to {
  opacity: 0;
}
</style>