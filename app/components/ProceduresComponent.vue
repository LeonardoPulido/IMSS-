<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Trámites en Línea</h1>

      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <p class="text-gray-700 mb-4">
          Para completar un trámite, primero debes registrarte. Sin embargo, estos son los trámites disponibles:
        </p>
      </div>

      <!-- Procedures Cards -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Schedule Medical Appointment -->
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div class="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 4v10a2 2 0 002 2h4a2 2 0 002-2V11m-8 0H4a2 2 0 00-2 2v6a2 2 0 002 2h12a2 2 0 002-2v-6a2 2 0 00-2-2h-4"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Agendar Cita Médica</h3>
          <p class="text-gray-600 mb-4">Programa tu consulta médica de manera rápida y sencilla desde tu hogar.</p>
          <NuxtLink to="/pre-form" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition inline-block text-center">
            Agendar Cita
          </NuxtLink>
        </div>

        <!-- Register at Hospital -->
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Registro en Hospital</h3>
          <p class="text-gray-600 mb-4">Regístrate en tu hospital de preferencia y accede a servicios personalizados.</p>
          <NuxtLink to="/hospital-pre-selection" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition inline-block text-center">
            Registrarse
          </NuxtLink>
        </div>

        <!-- Schedule Specialist Appointment -->
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Cita con Especialista</h3>
          <p class="text-gray-600 mb-4">Agenda consultas con médicos especialistas en diferentes áreas.</p>
          <NuxtLink to="/pre-registration-specialist" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition inline-block text-center">
            Agendar Especialista
          </NuxtLink>
        </div>

        <!-- Rehabilitation -->
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Rehabilitación</h3>
          <p class="text-gray-600 mb-4">Accede a servicios de rehabilitación física y terapéutica.</p>
          <NuxtLink to="/request-rehabilitation" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition inline-block text-center">
            Solicitar Rehabilitación
          </NuxtLink>
        </div>

        <!-- Emergency Care -->
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div class="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Atención de Emergencias</h3>
          <p class="text-gray-600 mb-4">Información y procedimientos para casos de emergencia médica.</p>
          <NuxtLink to="/urgent-help" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition inline-block text-center">
            Información de Emergencias
          </NuxtLink>
        </div>

        <!-- Medical History -->
        <div class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
          <div class="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
            <svg class="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
          <h3 class="text-xl font-semibold text-gray-800 mb-2">Historial Médico</h3>
          <p class="text-gray-600 mb-4">Accede y administra tu historial médico electrónico.</p>
          <button @click="showHistoryModal = true" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition">
            Ver Historial
          </button>
        </div>
      </div>
    </div>
    <ImssFooter />

    <!-- History Modal -->
    <div v-if="showHistoryModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h3 class="text-lg font-semibold mb-4">Acceso al Historial Médico</h3>
        <p class="text-gray-700 mb-4">
          Para ver tu historial médico, inicia sesión en tu cuenta del IMSS.
        </p>
        <div class="flex gap-4">
          <NuxtLink to="/login" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition">
            Iniciar Sesión
          </NuxtLink>
          <button @click="closeHistoryModal" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
            Cancelar
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

const showHistoryModal = ref(false)

const scheduleAppointment = () => {
  console.log('Agendar cita médica')
  // Implement appointment scheduling logic
}

const registerHospital = () => {
  console.log('Registro en hospital')
  // Implement hospital registration logic
}

const scheduleSpecialist = () => {
  console.log('Cita con especialista')
  // Implement specialist appointment logic
}

const rehabilitation = () => {
  console.log('Rehabilitación')
  // Implement rehabilitation logic
}

const emergencyCare = () => {
  console.log('Atención de emergencias')
  // Implement emergency care logic
}

const closeHistoryModal = () => {
  showHistoryModal.value = false
}
</script>

<style scoped>
/* Additional styles if needed */
</style>