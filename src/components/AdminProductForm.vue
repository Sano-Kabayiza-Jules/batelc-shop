<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium mb-1">Product Name</label>
        <input v-model="form.name" required class="w-full px-3 py-2 border rounded">
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Brand</label>
        <input v-model="form.brand" required class="w-full px-3 py-2 border rounded">
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Price (USD)</label>
        <input v-model.number="form.price" type="number" step="0.01" required class="w-full px-3 py-2 border rounded">
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Price (RWF)</label>
        <input v-model.number="form.priceRwf" type="number" required class="w-full px-3 py-2 border rounded">
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Category</label>
        <select v-model="form.category" required class="w-full px-3 py-2 border rounded">
          <option value="clothes">Clothes</option>
          <option value="bags">Bags</option>
          <option value="shoes">Shoes</option>
        </select>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Sizes (comma separated)</label>
        <input v-model="form.sizes" placeholder="S, M, L" class="w-full px-3 py-2 border rounded">
      </div>
    </div>
    
    <div>
      <label class="block text-sm font-medium mb-1">Description</label>
      <textarea v-model="form.description" rows="3" required class="w-full px-3 py-2 border rounded"></textarea>
    </div>
    
    <div>
      <label class="block text-sm font-medium mb-1">Image URL</label>
      <input v-model="form.imageUrl" required class="w-full px-3 py-2 border rounded" 
             placeholder="https://images.unsplash.com/...">
    </div>
    
    <button type="submit" class="bg-black text-white px-6 py-2 rounded hover:bg-gray-800">
      Add Product
    </button>
  </form>
</template>

<script setup>
import { reactive } from 'vue'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const emit = defineEmits(['product-added'])

const form = reactive({
  name: '',
  brand: '',
  price: '',
  priceRwf: '',
  category: 'clothes',
  sizes: '',
  description: '',
  imageUrl: ''
})

const handleSubmit = () => {
  productStore.addProduct({ ...form })
  
  // Reset form
  Object.keys(form).forEach(key => {
    if (key === 'category') {
      form[key] = 'clothes'
    } else {
      form[key] = ''
    }
  })
  
  alert('Product added successfully!')
  emit('product-added')
}
</script>