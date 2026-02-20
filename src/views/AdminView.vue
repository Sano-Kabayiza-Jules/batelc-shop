<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Admin Navigation -->
    <nav class="bg-white border-b border-gray-200 sticky top-0">
      <div class="container-custom">
        <div class="flex justify-between items-center h-20">
          <h1 class="text-xl font-light">Admin Dashboard</h1>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">{{ authStore.user?.email }}</span>
            <button @click="logout" class="text-sm text-gray-500 hover:text-black transition">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div class="container-custom py-8">
      <h2 class="text-2xl font-light mb-8">Manage Products</h2>
      
      <!-- Products Table -->
      <div class="bg-white rounded-lg shadow overflow-hidden">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Category</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price (RWF)</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price (USD)</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="product in productStore.products" :key="product.id">
              <td class="px-6 py-4">
                <div class="flex items-center">
                  <img :src="product.image" :alt="product.name" class="h-10 w-10 object-cover rounded">
                  <span class="ml-3 text-sm font-medium">{{ product.name }}</span>
                </div>
              </td>
              <td class="px-6 py-4 text-sm text-gray-500">{{ product.category }}</td>
              <td class="px-6 py-4 text-sm">RF {{ product.priceRwf }}</td>
              <td class="px-6 py-4 text-sm">${{ product.price }}</td>
              <td class="px-6 py-4 text-sm">
                <button class="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                <button class="text-red-600 hover:text-red-800">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
import { useProductStore } from '@/stores/productStore'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const productStore = useProductStore()
const router = useRouter()

const logout = () => {
  authStore.logout()
  router.push('/')
}
</script>