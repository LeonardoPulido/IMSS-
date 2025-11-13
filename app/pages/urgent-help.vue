<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <main class="flex-1 bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-3xl font-bold text-red-900 mb-8">Ayuda Urgente</h1>
        <p class="text-gray-700 mb-4">
          Proporciona información sobre tu emergencia para recibir asistencia inmediata.
        </p>
        <div class="bg-white rounded-lg shadow-md p-6">
          <form @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
                <input v-model="formData.fullName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Tipo de Emergencia</label>
                <select v-model="formData.emergencyType" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" required>
                  <option value="">Seleccionar tipo</option>
                  <option value="accident">Accidente</option>
                  <option value="heart">Problema Cardíaco</option>
                  <option value="injury">Lesión</option>
                  <option value="other">Otro</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Lesión o Síntoma</label>
                <input v-model="formData.injury" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Fecha del Incidente</label>
                <input v-model="formData.incidentDate" type="date" :max="today" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Hora del Incidente</label>
                <input v-model="formData.incidentTime" type="time" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Ubicación</label>
                <input v-model="formData.location" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500" required>
              </div>
            </div>
            <button type="submit" class="bg-yellow-800 text-white px-4 py-2 rounded-lg hover:bg-yellow-900 transition">
              Enviar Solicitud
            </button>
          </form>
          <NuxtLink to="/procedures" class="text-red-600 hover:text-red-800 font-medium mt-4 inline-block">
            Regresar a Procedimientos
          </NuxtLink>
        </div>

        <!-- Modal -->
        <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 class="text-lg font-semibold mb-4">Solicitud Enviada</h3>
            <p class="text-gray-700 mb-4">
              Un agente del IMSS se pondrá en contacto contigo lo antes posible.
            </p>
            <button @click="closeModal" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition">
              Cerrar
            </button>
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
  emergencyType: '',
  injury: '',
  incidentDate: '',
  incidentTime: '',
  location: ''
})

const showModal = ref(false)

const today = computed(() => {
  const date = new Date()
  return date.toISOString().split('T')[0]
})

const handleSubmit = () => {
  if (formData.value.fullName && formData.value.emergencyType && formData.value.injury && formData.value.incidentDate && formData.value.incidentTime && formData.value.location) {
    console.log('Emergency request data:', formData.value)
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