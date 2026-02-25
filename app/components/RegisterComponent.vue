<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center">
    <div class="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
      <h2 class="text-2xl font-bold text-center text-red-900 mb-6">Crear Cuenta</h2>
      <p class="text-center text-gray-600 mb-6">Selecciona tu rol y registra tus datos</p>

      <form @submit.prevent="handleRegister">
        <div class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2">Rol</label>
          <select v-model="selectedRole" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            <option value="">Seleccionar rol</option>
            <option value="doctor">Doctor</option>
            <option value="nurse">Enfermera</option>
            <option value="patient">Paciente</option>
          </select>
        </div>

        <div v-if="selectedRole" class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
          <input v-model="name" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>

        <div v-if="selectedRole" class="mb-4">
          <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
          <input v-model="email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>

        <div v-if="selectedRole" class="mb-6">
          <label class="block text-gray-700 text-sm font-bold mb-2">Contraseña</label>
          <input v-model="password" type="password" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required minlength="6">
        </div>

        <button v-if="selectedRole" type="submit" class="w-full bg-red-800 text-white py-2 px-4 rounded-md hover:bg-red-900 focus:outline-none focus:ring-2 focus:ring-red-500">
          Registrarse
        </button>
      </form>

      <div class="mt-4 text-center">
        <NuxtLink to="/login" class="text-red-600 hover:text-red-800">¿Ya tienes cuenta? Inicia sesión</NuxtLink>
      </div>
    </div>
  </div>

  <!-- Success Modal -->
  <div v-if="showSuccessModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
    <div class="bg-white p-6 rounded-lg shadow-lg max-w-sm w-full mx-4">
      <div class="text-center">
        <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">¡Registro exitoso!</h3>
        <p class="text-gray-600 mb-4">Tu cuenta ha sido creada correctamente.</p>
        <button @click="closeModal" class="bg-red-800 text-white px-4 py-2 rounded-md hover:bg-red-900 transition">
          Aceptar
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const selectedRole = ref('')
const name = ref('')
const email = ref('')
const password = ref('')
const showSuccessModal = ref(false)

const config = useRuntimeConfig()

const handleRegister = async () => {
  if (selectedRole.value && name.value && email.value && password.value) {
    const res = await $fetch(`${config.public.apiBase}/api/auth/register`, {
      method: 'POST',
      body: {
        role: selectedRole.value,
        name: name.value,
        email: email.value,
        password: password.value,
      },
    })

    if (process.client) {
      localStorage.setItem('auth_token', res.token)
    }

    showSuccessModal.value = true
  }
}

const closeModal = () => {
  showSuccessModal.value = false
  // Reset form
  selectedRole.value = ''
  name.value = ''
  email.value = ''
  password.value = ''
}
</script>

<style scoped>
/* Additional styles if needed */
</style>