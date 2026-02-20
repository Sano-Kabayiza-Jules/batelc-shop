<template>
  <div class="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white">
    <!-- Product Image -->
    <div class="h-64 bg-gray-100 overflow-hidden">
      <img 
        :src="product.images[0]" 
        :alt="product.name" 
        class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
        @error="handleImageError"
      >
    </div>

    <!-- Product Info -->
    <div class="p-4">
      <h3 class="font-medium text-lg">{{ product.name }}</h3>
      <p class="text-sm text-gray-500 mb-2">{{ product.brand }}</p>
      
      <!-- Price Section -->
      <div class="flex justify-between items-center mb-3">
        <div>
          <p class="text-lg font-bold text-gray-900">RF {{ product.priceRwf?.toLocaleString() }}</p>
          <p class="text-sm text-gray-400">${{ product.price?.toFixed(2) }}</p>
        </div>
        <span class="text-xs bg-gray-100 px-2 py-1 rounded-full">{{ product.category }}</span>
      </div>

      <!-- WhatsApp Order Button - ALWAYS VISIBLE -->
      <button @click="orderViaWhatsApp" 
              class="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center space-x-2">
        <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 6.46 17.5 2 12.04 2M12.05 3.67C16.6 3.67 20.27 7.34 20.27 11.89C20.27 16.44 16.6 20.11 12.05 20.11C10.56 20.11 9.11 19.72 7.83 19L7.54 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.5 3.8 11.91C3.8 7.36 7.47 3.69 12.03 3.69L12.05 3.67M8.53 7.33C8.3 7.33 8.07 7.39 7.86 7.5C7.65 7.61 7.46 7.77 7.33 8C7.03 8.5 6.97 9.12 7.2 9.66C7.5 10.3 8.3 11.53 9.51 12.74C10.59 13.82 11.75 14.5 12.38 14.78C12.97 15.04 13.59 15.04 14.12 14.83C14.68 14.61 15.2 14.15 15.47 13.59C15.63 13.24 15.63 12.86 15.44 12.53C15.33 12.33 15.15 12.17 14.94 12.06L13.88 11.56C13.54 11.39 13.13 11.41 12.81 11.61L12.05 12.12C11.25 11.5 10.57 10.77 10.07 9.97L10.7 9.27C10.93 8.98 11.03 8.6 10.94 8.24C10.85 7.88 10.6 7.59 10.27 7.43L9.35 7.01C9.11 6.91 8.85 6.86 8.6 6.86L8.53 7.33Z" />
        </svg>
        <span>Order via WhatsApp</span>
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const orderViaWhatsApp = () => {
  const phoneNumber = "250786992184" // Replace with your number
  
  const message = `🛍️ *New Order*\n\n` +
    `*Product:* ${props.product.name}\n` +
    `*Brand:* ${props.product.brand}\n` +
    `*Price:* RF ${props.product.priceRwf?.toLocaleString()} ($${props.product.price?.toFixed(2)})\n` +
    `*Category:* ${props.product.category}\n` +
    `*Description:* ${props.product.description || 'Premium quality product'}\n\n` +
    `I would like to order this product. Please provide payment and delivery details.`
  
  window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank')
}

const handleImageError = (e) => {
  e.target.src = 'https://via.placeholder.com/400x500?text=Product+Image'
}
</script>