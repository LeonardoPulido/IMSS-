<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Panel del Médico</h1>

      <!-- Doctor Information -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Información del Médico</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
            <p class="text-gray-900">{{ doctorInfo.firstName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Apellido</label>
            <p class="text-gray-900">{{ doctorInfo.lastName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
            <p class="text-gray-900">{{ doctorInfo.email }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Dirección</label>
            <p class="text-gray-900">{{ doctorInfo.address }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Médico General</label>
            <p class="text-gray-900">{{ doctorInfo.generalPractitioner ? 'Sí' : 'No' }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Especialista</label>
            <p class="text-gray-900">{{ doctorInfo.specialist }}</p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Acciones</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button @click="pendingAppointments" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Citas Pendientes
          </button>
          <button @click="medicalAvailability" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Disponibilidad Médica (Horario)
          </button>
          <button @click="listHospitalizedPatients" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Lista de Pacientes Hospitalizados
          </button>
          <button @click="specialistAppointments" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Citas de Especialidad
          </button>
          <button @click="occupiedOperatingRooms" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Quirófanos Ocupados
          </button>
          <button @click="pendingSurgeries" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Cirugías Pendientes
          </button>
          <button @click="emergencyRooms" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Salas de Emergencia
          </button>
          <button @click="clinicalCases" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Casos Clínicos
          </button>
          <button @click="nursingAvailability" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Disponibilidad de Enfermería
          </button>
          <button @click="pendingDischarges" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Altas Pendientes
          </button>
          <button @click="rehabilitation" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Rehabilitación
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

// Mock doctor data - in a real app, this would come from an API
const doctorInfo = ref({
  firstName: 'María',
  lastName: 'López',
  email: 'maria.lopez@imss.gob.mx',
  address: 'Hospital Central IMSS, Ciudad de México',
  generalPractitioner: true,
  specialist: 'Cardiología'
})

const pendingAppointments = () => {
  console.log('Citas pendientes')
  navigateTo('/general-appointments')
}

const medicalAvailability = () => {
  console.log('Disponibilidad médica')
  navigateTo('/medical-schedule')
}

const listHospitalizedPatients = () => {
  console.log('Lista de pacientes hospitalizados')
  navigateTo('/hospitalized-patients')
}

const specialistAppointments = () => {
  console.log('Citas con especialistas')
  navigateTo('/specialist-appointments')
}

const occupiedOperatingRooms = () => {
  console.log('Quirófanos ocupados')
  navigateTo('/medical-operating-rooms')
}

const pendingSurgeries = () => {
  console.log('Cirugías pendientes')
  navigateTo('/pending-surgeries')
}

const emergencyRooms = () => {
  console.log('Salas de emergencia')
  navigateTo('/incoming-emergencies')
}

const clinicalCases = () => {
  console.log('Casos clínicos')
  navigateTo('/clinical-cases')
}

const nursingAvailability = () => {
  console.log('Disponibilidad de enfermería')
  navigateTo('/nursing-team')
}

const pendingDischarges = () => {
  console.log('Altas pendientes')
  navigateTo('/draft-medical-discharges')
}

const rehabilitation = () => {
  console.log('Rehabilitación')
  navigateTo('/patients-rehabilitating')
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