<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Agendar Cita Médica</h1>

      <p class="text-gray-700 mb-8">
        Agenda tu cita médica general o con especialista.
      </p>

      <!-- Appointment Form -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <form @submit.prevent="scheduleAppointment">
          <div class="grid md:grid-cols-2 gap-6 mb-6">
            <!-- Full Name -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Nombre Completo</label>
              <input v-model="appointmentData.fullName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            </div>

            <!-- Date of Birth -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Fecha de Nacimiento (DD-MM-YYYY)</label>
              <input v-model="appointmentData.dateOfBirth" type="text" placeholder="DD-MM-YYYY" pattern="\d{2}-\d{2}-\d{4}" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            </div>

            <!-- CURP -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">CURP</label>
              <input v-model="appointmentData.curp" type="text" maxlength="18" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            </div>

            <!-- NSS -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Número de Seguro Social (NSS)</label>
              <input v-model="appointmentData.nss" type="text" maxlength="11" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            </div>

            <!-- Email -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
              <input v-model="appointmentData.email" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            </div>

            <!-- Select Time -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Seleccionar Hora</label>
              <select v-model="appointmentData.selectedTime" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
                <option value="">Seleccionar hora</option>
                <option v-for="time in availableTimes" :key="time" :value="time">{{ time }}</option>
              </select>
            </div>

            <!-- Select Date -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Seleccionar Fecha</label>
              <input v-model="appointmentData.selectedDate" type="date" :min="minDate" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            </div>

            <!-- Consultation Type -->
            <div>
              <label class="block text-gray-700 text-sm font-bold mb-2">Tipo de Consulta</label>
              <select v-model="appointmentData.consultationType" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
                <option value="">Seleccionar tipo</option>
                <option value="general">General</option>
                <option value="specialist">Especialista</option>
              </select>
            </div>
          </div>

          <!-- Available Consultations Info -->
          <div class="mb-6 p-4 bg-blue-50 rounded-lg">
            <h3 class="text-lg font-semibold text-blue-900 mb-2">Consultas Disponibles</h3>
            <p class="text-blue-800">
              Las consultas disponibles dependen del tipo seleccionado y la fecha/hora elegida.
              Se mostrarán las opciones disponibles una vez completados todos los campos.
            </p>
          </div>

          <!-- Action Buttons -->
          <div class="flex gap-4">
            <button type="submit" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
              Agendar Cita
            </button>
            <button @click="goBack" type="button" class="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">
              Regresar
            </button>
          </div>
        </form>
      </div>
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

// Reactive data
const appointmentData = ref({
  fullName: '',
  dateOfBirth: '',
  curp: '',
  nss: '',
  email: '',
  selectedTime: '',
  selectedDate: '',
  consultationType: ''
})

// Available times
const availableTimes = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
]

// Computed minimum date (today)
const minDate = computed(() => {
  const today = new Date()
  return today.toISOString().split('T')[0]
})

// Methods
const scheduleAppointment = () => {
  if (appointmentData.value.fullName &&
      appointmentData.value.dateOfBirth &&
      appointmentData.value.curp &&
      appointmentData.value.nss &&
      appointmentData.value.email &&
      appointmentData.value.selectedTime &&
      appointmentData.value.selectedDate &&
      appointmentData.value.consultationType) {

    // For now, just log the appointment data. In a real app, send to API.
    console.log('Agendando cita:', appointmentData.value)

    // Show success message or redirect
    alert('Cita agendada exitosamente')

    // Reset form or redirect
    // navigateTo('/patient')
  }
}

const goBack = () => {
  navigateTo('/patient')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>