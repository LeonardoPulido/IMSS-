<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <main class="flex-1 bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-3xl font-bold text-red-900 mb-8">Solicitar Rehabilitación</h1>
        <p class="text-gray-700 mb-4">
          Solicita servicios de rehabilitación física y terapéutica.
        </p>
        <div class="bg-white rounded-lg shadow-md p-6">
          <form @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
                <input v-model="formData.fullName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
                <input v-model="formData.email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Tipo de Rehabilitación</label>
                <select v-model="formData.rehabType" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required>
                  <option value="">Seleccionar tipo</option>
                  <option value="physical">Física</option>
                  <option value="occupational">Ocupacional</option>
                  <option value="speech">Del Lenguaje</option>
                  <option value="cardiac">Cardíaca</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Fecha de Inicio</label>
                <input v-model="formData.startDate" type="date" :min="minDate" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Duración Estimada (semanas)</label>
                <input v-model="formData.duration" type="number" min="1" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Motivo de la Rehabilitación</label>
                <textarea v-model="formData.reason" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500" rows="3" required></textarea>
              </div>
            </div>
            <button type="submit" class="bg-purple-800 text-white px-4 py-2 rounded-lg hover:bg-purple-900 transition">
              Solicitar Rehabilitación
            </button>
          </form>
          <NuxtLink to="/procedures" class="text-red-600 hover:text-red-800 font-medium mt-4 inline-block">
            Regresar a Procedimientos
          </NuxtLink>
        </div>

        <!-- Modal -->
        <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 class="text-lg font-semibold mb-4">Crear Cuenta Requerida</h3>
            <p class="text-gray-700 mb-4">
              Para solicitar rehabilitación, necesitas crear una cuenta con el IMSS.
            </p>
            <div class="flex gap-4">
              <NuxtLink to="/register" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition">
                Crear Cuenta
              </NuxtLink>
              <button @click="closeModal" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

const formData = ref({
  fullName: '',
  email: '',
  rehabType: '',
  startDate: '',
  duration: '',
  reason: ''
})

const showModal = ref(false)

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const handleSubmit = () => {
  if (formData.value.fullName && formData.value.email && formData.value.rehabType && formData.value.startDate && formData.value.duration && formData.value.reason) {
    console.log('Rehabilitation request data:', formData.value)
    showModal.value = true
  }
}

const closeModal = () => {
  showModal.value = false
}
</script>

<style scoped>
/* Additional styles if needed */
</style>