<template>
  <div class="min-h-screen">
    <!-- Navigation -->
    <nav class="bg-white border-b border-gray-100 sticky top-0">
      <div class="container-custom">
        <div class="flex justify-between items-center h-20">
          <h1 class="text-2xl font-light tracking-wider">BATELC</h1>
          <div class="flex items-center space-x-8">
            <router-link to="/login" class="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors">
              Login
            </router-link>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <div class="bg-gradient-to-br from-gray-50 to-white py-20">
      <div class="container-custom text-center">
        <h1 class="text-5xl md:text-6xl font-light mb-6">Discover Your Unique Style</h1>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">Curated collections of premium fashion for the modern individual</p>
        <router-link to="/login" class="bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-800 transition-colors inline-block">
          Get Started
        </router-link>
      </div>
    </div>

    <!-- Featured Products Preview -->
    <div class="container-custom py-16">
      <h2 class="text-3xl font-light text-center mb-12">Featured Products</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div v-for="product in productStore.products.slice(0, 4)" :key="product.id" class="text-center">
          <div class="bg-gray-100 h-64 rounded-lg mb-4 overflow-hidden">
            <img :src="product.images[0]" :alt="product.name" class="w-full h-full object-cover">
          </div>
          <h3 class="font-medium">{{ product.name }}</h3>
          <p class="text-gray-500 text-sm">{{ product.category }}</p>
        </div>
      </div>
      <div class="text-center mt-12">
        <router-link to="/login" class="border border-black text-black px-8 py-3 rounded-lg hover:bg-black hover:text-white transition-colors inline-block">
          Login to Shop
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
</script>