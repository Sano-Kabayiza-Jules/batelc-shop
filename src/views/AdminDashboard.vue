<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Admin Header -->
    <nav class="bg-white border-b border-gray-200 sticky top-0">
      <div class="container-custom">
        <div class="flex justify-between h-16 items-center">
          <h1 class="text-xl font-light tracking-wider">BATELC ADMIN</h1>
          
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-600">{{ authStore.user?.email }}</span>
            <button @click="logout" class="text-sm text-gray-500 hover:text-black">
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>

    <div class="container-custom py-8">
      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p class="text-sm text-gray-500 mb-1">Total Products</p>
          <p class="text-3xl font-light">{{ productStore.products.length }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p class="text-sm text-gray-500 mb-1">Categories</p>
          <p class="text-3xl font-light">{{ categoryCount }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p class="text-sm text-gray-500 mb-1">Total Value (USD)</p>
          <p class="text-3xl font-light">${{ totalValueUSD }}</p>
        </div>
        <div class="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p class="text-sm text-gray-500 mb-1">Total Value (RWF)</p>
          <p class="text-3xl font-light">RF {{ totalValueRWF }}</p>
        </div>
      </div>

      <!-- Add Product Form Section -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100 p-6 mb-8">
        <h2 class="text-lg font-medium mb-6 flex items-center">
          <svg class="h-5 w-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Add New Product
        </h2>
        
        <!-- Product Form -->
        <form @submit.prevent="addProduct" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Product Name *</label>
              <input v-model="newProduct.name" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Brand *</label>
              <input v-model="newProduct.brand" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Price (USD) *</label>
              <input v-model.number="newProduct.price" type="number" step="0.01" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Price (RWF) *</label>
              <input v-model.number="newProduct.priceRwf" type="number" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Category *</label>
              <select v-model="newProduct.category" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
                <option value="clothes">Clothes</option>
                <option value="bags">Bags</option>
                <option value="shoes">Shoes</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Sizes (comma separated)</label>
              <input v-model="newProduct.sizes" placeholder="XS, S, M, L, XL" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description *</label>
            <textarea v-model="newProduct.description" rows="3" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"></textarea>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Image URL *</label>
            <input v-model="newProduct.imageUrl" required class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent" 
                   placeholder="https://images.unsplash.com/photo-...">
          </div>

          <div v-if="newProduct.imageUrl" class="mt-2">
            <p class="text-sm text-gray-600 mb-2">Preview:</p>
            <img :src="newProduct.imageUrl" alt="Preview" class="h-32 w-32 object-cover rounded-lg border">
          </div>
          
          <button type="submit" class="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors">
            Add Product
          </button>
        </form>
      </div>

      <!-- Products List -->
      <div class="bg-white rounded-lg shadow-sm border border-gray-100">
        <div class="px-6 py-4 border-b border-gray-100">
          <h2 class="text-lg font-medium">Manage Products</h2>
        </div>
        
        <div class="overflow-x-auto">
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
            <tbody class="divide-y divide-gray-100">
              <tr v-for="product in productStore.products" :key="product.id">
                <td class="px-6 py-4">
                  <div class="flex items-center">
                    <img :src="product.images[0]" :alt="product.name" class="h-10 w-10 object-cover rounded">
                    <div class="ml-4">
                      <div class="text-sm font-medium text-gray-900">{{ product.name }}</div>
                      <div class="text-sm text-gray-500">{{ product.brand }}</div>
                    </div>
                  </div>
                </td>
                <td class="px-6 py-4 text-sm text-gray-500">{{ product.category }}</td>
                <td class="px-6 py-4 text-sm text-gray-900">RF {{ product.priceRwf?.toLocaleString() }}</td>
                <td class="px-6 py-4 text-sm text-gray-900">${{ product.price?.toFixed(2) }}</td>
                <td class="px-6 py-4 text-sm">
                  <button @click="editProduct(product)" class="text-blue-600 hover:text-blue-800 mr-3">Edit</button>
                  <button @click="deleteProduct(product.id)" class="text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const productStore = useProductStore()
const authStore = useAuthStore()
const router = useRouter()

// New product form
const newProduct = ref({
  name: '',
  brand: '',
  price: '',
  priceRwf: '',
  category: 'clothes',
  sizes: '',
  description: '',
  imageUrl: ''
})

// Stats
const categoryCount = computed(() => {
  const categories = new Set(productStore.products.map(p => p.category))
  return categories.size
})

const totalValueUSD = computed(() => {
  return productStore.products.reduce((sum, p) => sum + (p.price || 0), 0).toFixed(2)
})

const totalValueRWF = computed(() => {
  return productStore.products.reduce((sum, p) => sum + (p.priceRwf || 0), 0).toLocaleString()
})

// Actions
const logout = () => {
  authStore.logout()
  router.push('/')
}

const addProduct = () => {
  // Create new product object
  const product = {
    id: Date.now(),
    name: newProduct.value.name,
    brand: newProduct.value.brand,
    price: parseFloat(newProduct.value.price),
    priceRwf: parseInt(newProduct.value.priceRwf),
    category: newProduct.value.category,
    sizes: newProduct.value.sizes ? newProduct.value.sizes.split(',').map(s => s.trim()) : ['S', 'M', 'L'],
    description: newProduct.value.description,
    inStock: true,
    images: [newProduct.value.imageUrl],
    colors: ['#000000']
  }
  
  // Add to store
  productStore.addProduct(product)
  
  // Reset form
  newProduct.value = {
    name: '',
    brand: '',
    price: '',
    priceRwf: '',
    category: 'clothes',
    sizes: '',
    description: '',
    imageUrl: ''
  }
  
  alert('✅ Product added successfully!')
}

const deleteProduct = (id) => {
  if (confirm('Are you sure you want to delete this product?')) {
    productStore.deleteProduct(id)
  }
}

const editProduct = (product) => {
  alert('Edit feature coming soon!')
}
</script>