<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold text-center text-red-900 mb-6">Iniciar Sesión</h2>
      <p class="text-center text-gray-600 mb-6">Selecciona tu rol para continuar</p>

      <form @submit.prevent="handleLogin">
        <div class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2">Rol</label>
          <select v-model="selectedRole" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            <option value="">Selecciona un rol</option>
            <option value="doctor">Doctor</option>
            <option value="nurse">Enfermera</option>
            <option value="patient">Paciente</option>
          </select>
        </div>

        <div v-if="selectedRole" class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
          <input v-model="email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>

        <div v-if="selectedRole" class="mb-6">
          <label class="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
          <input v-model="password" type="password" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>

        <button type="submit" class="w-full bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500">
          Iniciar Sesión
        </button>
      </form>

      <div class="mt-4 text-center">
        <NuxtLink to="/" class="text-red-600 hover:text-red-800">Volver al inicio</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const selectedRole = ref('')
const email = ref('')
const password = ref('')

const config = useRuntimeConfig()

const handleLogin = async () => {
  if (selectedRole.value && email.value && password.value) {
    const res = await $fetch(`${config.public.apiBase}/api/auth/login`, {
      method: 'POST',
      body: {
        role: selectedRole.value,
        email: email.value,
        password: password.value,
      },
    })

    if (process.client) {
      localStorage.setItem('auth_token', res.token)
    }

    if (res.user.role === 'patient') {
      navigateTo('/patient')
    } else if (res.user.role === 'doctor') {
      navigateTo('/doctors')
    } else if (res.user.role === 'nurse') {
      navigateTo('/nursing')
    }
  }
}
</script>

<style scoped>
/* Additional styles if needed */
</style>