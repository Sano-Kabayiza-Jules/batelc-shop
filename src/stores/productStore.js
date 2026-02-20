import { defineStore } from 'pinia'
import { ref, watch, computed } from 'vue'

export const useProductStore = defineStore('products', () => {
  // Load from localStorage or use default products
  const loadProducts = () => {
    const saved = localStorage.getItem('products')
    if (saved) {
      return JSON.parse(saved)
    }
    // Default products with working images
    return [
      {
        id: 1,
        name: "Elegant Summer Dress",
        price: 19.46,
        priceRwf: 25000,
        brand: "Zara",
        category: "clothes",
        description: "Light and flowy summer dress perfect for warm days.",
        sizes: ["XS", "S", "M", "L"],
        colors: ["#FFC0CB", "#FFFFFF"],
        inStock: true,
        images: ["https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500"]
      },
      {
        id: 2,
        name: "Chic Evening Gown",
        price: 19.46,
        priceRwf: 25000,
        brand: "Gucci",
        category: "clothes",
        description: "Elegant evening gown with sequin details.",
        sizes: ["S", "M", "L"],
        colors: ["#000000", "#800020"],
        inStock: true,
        images: ["https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500"]
      },
      {
        id: 3,
        name: "Floral Summer Dress",
        price: 19.46,
        priceRwf: 25000,
        brand: "H&M",
        category: "clothes",
        description: "Beautiful floral print dress.",
        sizes: ["XS", "S", "M"],
        colors: ["#FF69B4", "#FFFFFF"],
        inStock: true,
        images: ["https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500"]
      },
      {
        id: 4,
        name: "Premium Leather Bag",
        price: 35.02,
        priceRwf: 45000,
        brand: "Louis Vuitton",
        category: "bags",
        description: "Luxury handbag made from genuine leather.",
        sizes: ["One Size"],
        colors: ["#8B4513", "#000000"],
        inStock: true,
        images: ["https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500"]
      }
    ]
  }

  const products = ref(loadProducts())
  const currentUser = ref(null)
  const currency = ref('RWF')

  // Save to localStorage whenever products change
  watch(products, (newProducts) => {
    localStorage.setItem('products', JSON.stringify(newProducts))
  }, { deep: true })

  // Getters
  const categories = computed(() => {
    const cats = products.value.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1
      return acc
    }, {})
    return { names: ['All', ...Object.keys(cats)], counts: cats }
  })

  // Actions
  const addProduct = (product) => {
    const newProduct = {
      id: Date.now(),
      name: product.name,
      price: parseFloat(product.price) || 0,
      priceRwf: parseInt(product.priceRwf) || 0,
      brand: product.brand || 'Premium Brand',
      category: product.category || 'clothes',
      description: product.description || '',
      sizes: product.sizes ? (Array.isArray(product.sizes) ? product.sizes : product.sizes.split(',').map(s => s.trim())) : ['S', 'M', 'L'],
      colors: product.colors ? (Array.isArray(product.colors) ? product.colors : product.colors.split(',').map(c => c.trim())) : ['#000000'],
      inStock: true,
      images: product.images || (product.imageUrl ? [product.imageUrl] : ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500'])
    }
    
    products.value.push(newProduct)
  }

  const deleteProduct = (id) => {
    products.value = products.value.filter(p => p.id !== id)
  }

  const updateProduct = (id, updatedProduct) => {
    const index = products.value.findIndex(p => p.id === id)
    if (index !== -1) {
      products.value[index] = { ...products.value[index], ...updatedProduct, id }
    }
  }

  const login = (email, password) => {
    if (email === 'admin@shop.com' && password === 'admin123') {
      currentUser.value = { email, role: 'admin', name: 'Admin User' }
      return true
    } else if (email === 'user@shop.com' && password === 'user123') {
      currentUser.value = { email, role: 'user', name: 'Regular User' }
      return true
    }
    return false
  }

  const logout = () => {
    currentUser.value = null
  }

  const toggleCurrency = () => {
    currency.value = currency.value === 'USD' ? 'RWF' : 'USD'
  }

  const formatPrice = (product) => {
    if (!product) return ''
    if (currency.value === 'USD') {
      return `$${product.price?.toFixed(2) || product.price}`
    } else {
      return `RF ${product.priceRwf?.toLocaleString() || product.priceRwf}`
    }
  }

  return {
    products,
    currentUser,
    currency,
    categories,
    addProduct,
    deleteProduct,
    updateProduct,
    login,
    logout,
    toggleCurrency,
    formatPrice
  }
})