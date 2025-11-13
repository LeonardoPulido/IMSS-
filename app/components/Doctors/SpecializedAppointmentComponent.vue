<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Agendar Cita con Especialista</h2>

    <form @submit.prevent="scheduleAppointment" class="space-y-6">
      <!-- Patient Information -->
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Nombre del Paciente</label>
          <input v-model="appointment.patientName" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Número de Afiliación</label>
          <input v-model="appointment.affiliationNumber" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>
      </div>

      <!-- Specialty Selection -->
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Especialidad</label>
        <select v-model="appointment.specialty" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
          <option value="">Selecciona una especialidad</option>
          <option value="radiology">Radiología</option>
          <option value="ultrasound">Ultrasonido</option>
          <option value="endoscopy">Endoscopía</option>
          <option value="hemodialysis">Hemodiálisis</option>
          <option value="chemotherapy">Quimioterapia</option>
          <option value="rehabilitation">Rehabilitación</option>
          <option value="dental">Procedimientos Dentales</option>
          <option value="psychotherapy">Psicoterapia</option>
          <option value="pediatrics">Pediatría</option>
        </select>
      </div>

      <!-- Date and Time -->
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Fecha Preferida</label>
          <input v-model="appointment.preferredDate" type="date" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Horario Preferido</label>
          <select v-model="appointment.preferredTime" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
            <option value="">Selecciona un horario</option>
            <option value="morning">Mañana (8:00 - 12:00)</option>
            <option value="afternoon">Tarde (13:00 - 17:00)</option>
          </select>
        </div>
      </div>

      <!-- Reason for Appointment -->
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Motivo de la Consulta</label>
        <textarea v-model="appointment.reason" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" placeholder="Describe brevemente el motivo de la consulta especializada..." required></textarea>
      </div>

      <!-- Urgency Level -->
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Nivel de Urgencia</label>
        <select v-model="appointment.urgency" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
          <option value="">Selecciona el nivel de urgencia</option>
          <option value="low">Baja - Consulta programada</option>
          <option value="medium">Media - Atención en las próximas semanas</option>
          <option value="high">Alta - Atención prioritaria</option>
          <option value="urgent">Urgente - Atención inmediata</option>
        </select>
      </div>

      <!-- Additional Information -->
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Información Adicional</label>
        <textarea v-model="appointment.additionalInfo" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-20 resize-none" placeholder="Información adicional relevante para la consulta..."></textarea>
      </div>

      <!-- Contact Information -->
      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Teléfono de Contacto</label>
          <input v-model="appointment.contactPhone" type="tel" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
          <input v-model="appointment.contactEmail" type="email" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" required>
        </div>
      </div>

      <!-- Submit Button -->
      <div class="flex justify-end space-x-4">
        <button type="button" @click="goBack" class="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition">
          Cancelar
        </button>
        <button type="submit" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
          Agendar Cita
        </button>
      </div>
    </form>

    <!-- Success Message -->
    <div v-if="showSuccess" class="mt-6 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
      <p class="font-bold">¡Cita agendada exitosamente!</p>
      <p>Recibirás una confirmación por correo electrónico con los detalles de tu cita.</p>
    </div>
  </div>
</template>

<script setup>
const appointment = ref({
  patientName: '',
  affiliationNumber: '',
  specialty: '',
  preferredDate: '',
  preferredTime: '',
  reason: '',
  urgency: '',
  additionalInfo: '',
  contactPhone: '',
  contactEmail: ''
})

const showSuccess = ref(false)

const scheduleAppointment = () => {
  // Here you would typically send the appointment data to your backend
  console.log('Agendando cita especializada:', appointment.value)

  // Show success message
  showSuccess.value = true

  // Reset form after 3 seconds
  setTimeout(() => {
    showSuccess.value = false
    // Reset form
    appointment.value = {
      patientName: '',
      affiliationNumber: '',
      specialty: '',
      preferredDate: '',
      preferredTime: '',
      reason: '',
      urgency: '',
      additionalInfo: '',
      contactPhone: '',
      contactEmail: ''
    }
  }, 3000)
}

const goBack = () => {
  navigateTo('/patient')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>