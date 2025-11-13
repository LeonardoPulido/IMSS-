<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <main class="flex-1 bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-3xl font-bold text-red-900 mb-8">Pre-Registro Especialista</h1>
        <p class="text-gray-700 mb-4">
          Este es el formulario preliminar para agendar tu cita con especialista.
        </p>
        <div class="bg-white rounded-lg shadow-md p-6">
          <form @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
                <input v-model="formData.fullName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
                <input v-model="formData.email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Especialidad</label>
                <select v-model="formData.specialty" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" required>
                  <option value="">Seleccionar especialidad</option>
                  <option value="cardiology">Cardiología</option>
                  <option value="dermatology">Dermatología</option>
                  <option value="neurology">Neurología</option>
                  <option value="orthopedics">Ortopedia</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Fecha</label>
                <input v-model="formData.date" type="date" :min="minDate" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Hora</label>
                <select v-model="formData.time" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" required>
                  <option value="">Seleccionar hora</option>
                  <option v-for="time in availableTimes" :key="time" :value="time">{{ time }}</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Motivo de la Consulta</label>
                <textarea v-model="formData.reason" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500" rows="3" required></textarea>
              </div>
            </div>
            <button type="submit" class="bg-green-800 text-white px-4 py-2 rounded-lg hover:bg-green-900 transition">
              Agendar Cita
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
              Para agendar tu cita con especialista, necesitas crear una cuenta con el IMSS.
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
  specialty: '',
  date: '',
  time: '',
  reason: ''
})

const showModal = ref(false)

const availableTimes = [
  '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
]

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const handleSubmit = () => {
  if (formData.value.fullName && formData.value.email && formData.value.specialty && formData.value.date && formData.value.time && formData.value.reason) {
    console.log('Specialist appointment data:', formData.value)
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