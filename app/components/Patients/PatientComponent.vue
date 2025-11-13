<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Panel del Paciente</h1>

      <!-- Patient Information -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Información del Paciente</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
            <p class="text-gray-900">{{ patientInfo.firstName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Apellido Paterno</label>
            <p class="text-gray-900">{{ patientInfo.lastName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Apellido Materno</label>
            <p class="text-gray-900">{{ patientInfo.mothersMaidenName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
            <p class="text-gray-900">{{ patientInfo.email }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Médico Tratante</label>
            <p class="text-gray-900">{{ patientInfo.attendingPhysician }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Municipio</label>
            <p class="text-gray-900">{{ patientInfo.municipality }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Hospitalizado</label>
            <p class="text-gray-900">{{ patientInfo.hospitalized ? 'Sí' : 'No' }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Dirección</label>
            <p class="text-gray-900">{{ patientInfo.address }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Tratamiento Actual</label>
            <p class="text-gray-900">{{ patientInfo.currentTreatment }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Área en el Hospital</label>
            <p class="text-gray-900">{{ patientInfo.hospitalArea }}</p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Acciones</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button @click="scheduleAppointment" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/generate-appointment" class="text-white no-underline">Agendar Cita</NuxtLink>
          </button>
          <button @click="viewMedicalHistory" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/clinical-histories" class="text-white no-underline">Ver Historial Médico</NuxtLink>
          </button>
          <button @click="viewClinicalAnalysis" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/clinical-analysis" class="text-white no-underline">Ver Análisis Clínicos</NuxtLink>
          </button>
          <button @click="scheduleSpecialistAppointment" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/specialized-appointment" class="text-white no-underline">Agendar Cita con Especialista</NuxtLink>
          </button>
          <button @click="viewDischargeDocument" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/discharge-medical" class="text-white no-underline">Ver Documento de Alta</NuxtLink>
          </button>
          <button @click="logout" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Cerrar Sesión
          </button>
        </div>
      </div>
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

// Mock patient data - in a real app, this would come from an API
const patientInfo = ref({
  firstName: 'Juan',
  lastName: 'Pérez',
  mothersMaidenName: 'García',
  email: 'juan.perez@example.com',
  attendingPhysician: 'Dr. María López',
  municipality: 'Ciudad de México',
  hospitalized: false,
  address: 'Calle Principal 123, Colonia Centro',
  currentTreatment: 'Tratamiento para hipertensión',
  hospitalArea: 'Medicina Interna'
})

const scheduleAppointment = () => {
  console.log('Agendar cita')
  // Implement appointment scheduling logic
}

const viewMedicalHistory = () => {
  console.log('Ver historial médico')
  // Implement medical history view logic
}

const viewClinicalAnalysis = () => {
  console.log('Ver análisis clínicos')
  // Implement clinical analysis view logic
}

const scheduleSpecialistAppointment = () => {
  console.log('Agendar cita con especialista')
  // Implement specialist appointment scheduling logic
}

const viewDischargeDocument = () => {
  console.log('Ver documento de alta')
  // Implement discharge document view logic
}

const logout = () => {
  console.log('Cerrar sesión')
  // Implement logout logic
  navigateTo('/login')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>