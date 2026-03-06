<script setup>
import { onMounted } from 'vue'
import UsersService from '@/services/UsersService';

const service = new UsersService()
const users = service.getUsers()
const apiError = service.apiError
const isLoading = service.isLoading


// Cargamos datos de la API en este ciclo de vida
onMounted(() => service.fetchAllUsers())
</script>

<template>
  <div>

  </div>
</template>

<style scoped></style>