<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Panel de Enfermería</h1>

      <!-- Nurse Information -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Información de la Enfermera</h2>
        <div class="grid md:grid-cols-2 gap-6">
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Nombre(s)</label>
            <p class="text-gray-900">{{ nurseInfo.firstNames }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Apellido Paterno</label>
            <p class="text-gray-900">{{ nurseInfo.lastName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Apellido Materno</label>
            <p class="text-gray-900">{{ nurseInfo.mothersMaidenName }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Correo Electrónico</label>
            <p class="text-gray-900">{{ nurseInfo.email }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Dirección</label>
            <p class="text-gray-900">{{ nurseInfo.address }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Enfermera General</label>
            <p class="text-gray-900">{{ nurseInfo.generalNurse ? 'Sí' : 'No' }}</p>
          </div>
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Enfermera Quirúrgica</label>
            <p class="text-gray-900">{{ nurseInfo.surgicalNurse ? 'Sí' : 'No' }}</p>
          </div>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Acciones</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button @click="patientList" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/nursing-patients" class="text-white no-underline">Lista de Pacientes</NuxtLink>
          </button>
          <button @click="medicationAdministration" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/medication-patients" class="text-white no-underline">Administración de Medicamentos</NuxtLink>
          </button>
          <button @click="operatingRoomSupport" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/operating-room-support" class="text-white no-underline">Soporte Quirófano Pendiente</NuxtLink>
          </button>
          <button @click="patientRequests" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/nursing-assistance" class="text-white no-underline">Solicitudes de Pacientes</NuxtLink>
          </button>
          <button @click="nursingStaffBusy" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/total-nursing-staff" class="text-white no-underline">Personal de Enfermería Ocupado</NuxtLink>
          </button>
          <button @click="availability" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            <NuxtLink to="/nursing-schedule" class="text-white no-underline">Disponibilidad (Horario)</NuxtLink>
          </button>
          <button @click="exit" class="bg-red-800 text-white px-4 py-3 rounded-lg hover:bg-red-900 transition">
            Salir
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

// Mock nurse data - in a real app, this would come from an API
const nurseInfo = ref({
  firstNames: 'Ana María',
  lastName: 'Rodríguez',
  mothersMaidenName: 'Sánchez',
  email: 'ana.rodriguez@imss.gob.mx',
  address: 'Hospital Central IMSS, Ciudad de México',
  generalNurse: true,
  surgicalNurse: false
})

const patientList = () => {
  console.log('Lista de pacientes')
  // Implement patient list logic
}

const medicationAdministration = () => {
  console.log('Administración de medicamentos')
  // Implement medication administration logic
}

const operatingRoomSupport = () => {
  console.log('Soporte quirófano pendiente')
  // Implement operating room support logic
}

const patientRequests = () => {
  console.log('Solicitudes de pacientes')
  // Implement patient requests logic
}

const nursingStaffBusy = () => {
  console.log('Personal de enfermería ocupado')
  // Implement nursing staff busy logic
}

const availability = () => {
  console.log('Disponibilidad (horario)')
  // Implement availability logic
}

const exit = () => {
  console.log('Salir')
  // Implement exit logic
  navigateTo('/login')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>