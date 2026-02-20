<template>
  <div class="min-h-screen bg-white">
    <!-- Navigation -->
    <nav class="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div class="container-custom">
        <div class="flex justify-between items-center h-20">
          <h1 class="text-2xl font-light tracking-wider">BATELC SHOP</h1>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">Welcome, {{ authStore.user?.name || 'User' }}</span>
            <button @click="logout" class="text-sm text-gray-500 hover:text-black">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <!-- Products Grid -->
    <div class="container-custom py-12">
      <h2 class="text-2xl font-light mb-8">Our Products</h2>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <ProductCard 
          v-for="product in productStore.products" 
          :key="product.id" 
          :product="product"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from '@/stores/productStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
import ProductCard from '@/components/ProductCard.vue'

const productStore = useProductStore()
const authStore = useAuthStore()
const router = useRouter()

const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>