<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
    <div class="w-full max-w-md p-8">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-light tracking-wider mb-2">BATELC</h1>
        <p class="text-gray-600">Sign in to access the shop</p>
      </div>

      <div class="bg-white rounded-2xl shadow-xl p-8">
        <form @submit.prevent="handleLogin" class="space-y-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input 
              v-model="email"
              type="email"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Enter your email"
            >
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Password</label>
            <input 
              v-model="password"
              type="password"
              required
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent"
              placeholder="Enter your password"
            >
          </div>

          <div class="bg-gray-50 rounded-lg p-4 text-sm">
            <p class="font-medium text-gray-700 mb-2">Demo Credentials:</p>
            <div class="space-y-1 text-gray-600">
              <p><span class="font-medium">Admin:</span> admin@shop.com / admin123</p>
              <p><span class="font-medium">User:</span> user@shop.com / user123</p>
            </div>
          </div>

          <button 
            type="submit"
            class="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium"
          >
            Sign In
          </button>
        </form>

        <p class="text-center text-sm text-gray-500 mt-6">
          Don't have an account? 
          <router-link to="/" class="text-black hover:underline">Go to Home</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const authStore = useAuthStore()
const router = useRouter()

const handleLogin = () => {
  const success = authStore.login(email.value, password.value)
  if (success) {
    if (authStore.user.role === 'admin') {
      router.push('/admin')
    } else {
      router.push('/shop')
    }
  } else {
    alert('Invalid credentials')
  }
}
</script>