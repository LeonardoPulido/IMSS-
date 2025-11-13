<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <main class="flex-1 bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-3xl font-bold text-red-900 mb-8">Solicitar Asistencia de Enfermería</h1>
        <p class="text-gray-700 mb-4">
          Solicita asistencia especializada de enfermería para tus necesidades de cuidado.
        </p>
        <div class="bg-white rounded-lg shadow-md p-6">
          <form @submit.prevent="handleSubmit">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
                <input v-model="formData.fullName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
                <input v-model="formData.email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Tipo de Asistencia</label>
                <select v-model="formData.assistanceType" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" required>
                  <option value="">Seleccionar tipo</option>
                  <option value="wound-care">Cuidado de Heridas</option>
                  <option value="medication">Administración de Medicamentos</option>
                  <option value="mobility">Ayuda con Movilidad</option>
                  <option value="monitoring">Monitoreo de Signos Vitales</option>
                  <option value="hygiene">Asistencia con Higiene</option>
                  <option value="other">Otro</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Urgencia</label>
                <select v-model="formData.urgency" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" required>
                  <option value="">Seleccionar urgencia</option>
                  <option value="low">Baja</option>
                  <option value="medium">Media</option>
                  <option value="high">Alta</option>
                  <option value="emergency">Emergencia</option>
                </select>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Fecha Preferida</label>
                <input v-model="formData.preferredDate" type="date" :min="minDate" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" required>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Horario Preferido</label>
                <select v-model="formData.preferredTime" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" required>
                  <option value="">Seleccionar horario</option>
                  <option value="morning">Mañana (8:00 - 12:00)</option>
                  <option value="afternoon">Tarde (12:00 - 18:00)</option>
                  <option value="evening">Noche (18:00 - 22:00)</option>
                </select>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-bold mb-2">Descripción Detallada</label>
                <textarea v-model="formData.description" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500" rows="4" placeholder="Describe tus necesidades de asistencia..." required></textarea>
              </div>
            </div>
            <button type="submit" class="bg-teal-800 text-white px-4 py-2 rounded-lg hover:bg-teal-900 transition">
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
              Tu solicitud de asistencia ha sido enviada. Un enfermero se pondrá en contacto contigo pronto.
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
  email: '',
  assistanceType: '',
  urgency: '',
  preferredDate: '',
  preferredTime: '',
  description: ''
})

const showModal = ref(false)

const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

const handleSubmit = () => {
  if (formData.value.fullName && formData.value.email && formData.value.assistanceType && formData.value.urgency && formData.value.preferredDate && formData.value.preferredTime && formData.value.description) {
    console.log('Assistance request data:', formData.value)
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