<script setup>
import ApiExample from './components/ApiExample.vue';
import Navbar from './components/Navbar.vue';
import Products from './components/Products.vue';

</script>

<template>
  <Navbar />
  <main class="container my-4">
    <ApiExample />
    <hr class="my-5">
    <Products />
  </main>
</template>

<style scoped></style>
