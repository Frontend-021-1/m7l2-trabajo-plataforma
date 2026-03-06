<script setup>
const props = defineProps({
  users: {
    type: Array,
    required: true
  }
})
</script>

<template>
  <div>
    <h2>Usuarios</h2>
    <div class="table-responsive-sm">
      <table class="table table-hover align-middle ">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Nombre</th>
            <th scope="col">Apellido</th>
            <th scope="col">Email</th>
            <th scope="col">Avatar</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users">
            <td>{{ user.id }}</td>
            <td>{{ user.first_name }}</td>
            <td>{{ user.last_name }}</td>
            <td>{{ user.email }}</td>
            <td><img class="rounded-circle" :src="user.avatar" alt="" width="50"></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped></style>