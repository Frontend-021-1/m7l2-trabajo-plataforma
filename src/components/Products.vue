<script setup>
import { onMounted } from 'vue';
import ProductsService from '@/services/ProductsService';
import LoadingComponent from './LoadingComponent.vue';

const service = new ProductsService()
const products = service.getProducts()
console.log(products)
const apiError = service.apiError
const isLoading = service.isLoading

onMounted(() => service.fetchAllProducts())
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
        <div class="row g-3">
          <h2>Productos</h2>
          <div class="col-md-3" v-for="product in products" :key="product.id">
            <div class="card" :style="{ backgroundColor: product.color }">
              <div class="card-body">
                <h5 class="card-title">{{ product.name }}</h5>
                <p class="card-text"><small>{{ product.pantone_value }}</small></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Transition>
  </div>
</template>

<style scoped></style>