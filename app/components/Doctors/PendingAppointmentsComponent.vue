<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Citas Pendientes</h1>

      <!-- Pending Appointments List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Pacientes con Citas Pendientes</h2>

        <!-- Patient List Table -->
        <div class="overflow-x-auto">
          <table class="min-w-full bg-white">
            <thead class="bg-red-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Nombre
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Apellido
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Síntomas
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Hora de Cita
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Estado
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="patient in currentPagePatients" :key="patient.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {{ patient.firstName }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.lastName }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.symptoms }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.appointmentTime }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="getStatusClass(patient.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                    {{ patient.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button
                    v-if="patient.status === 'Pendiente'"
                    @click="markAsAttended(patient.id)"
                    class="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition"
                  >
                    Atendido
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="flex items-center justify-between mt-6">
          <div class="text-sm text-gray-700">
            Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalPatients) }} de {{ totalPatients }} pacientes
          </div>
          <div class="flex space-x-2">
            <button
              @click="previousPage"
              :disabled="currentPage === 1"
              class="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Anterior
            </button>
            <span class="px-3 py-1 text-sm text-gray-700">
              Página {{ currentPage }} de {{ totalPages }}
            </span>
            <button
              @click="nextPage"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Siguiente →
            </button>
          </div>
        </div>

        <!-- Back Button -->
        <div class="mt-6 flex justify-end">
          <button @click="returnToDoctorPanel" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
            ← Regresar al Panel del Médico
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

const itemsPerPage = 5
const currentPage = ref(1)

// Sample data for 30 patients
const pendingPatients = ref([
  { id: 1, firstName: 'Juan', lastName: 'Pérez', symptoms: 'Dolor de cabeza y fiebre', appointmentTime: '09:00 AM', status: 'Pendiente' },
  { id: 2, firstName: 'María', lastName: 'García', symptoms: 'Tos persistente', appointmentTime: '09:30 AM', status: 'Pendiente' },
  { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', symptoms: 'Dolor abdominal', appointmentTime: '10:00 AM', status: 'Pendiente' },
  { id: 4, firstName: 'Ana', lastName: 'Martínez', symptoms: 'Fatiga y mareos', appointmentTime: '10:30 AM', status: 'Pendiente' },
  { id: 5, firstName: 'Luis', lastName: 'Hernández', symptoms: 'Dolor de garganta', appointmentTime: '11:00 AM', status: 'Pendiente' },
  { id: 6, firstName: 'Carmen', lastName: 'López', symptoms: 'Náuseas', appointmentTime: '11:30 AM', status: 'Pendiente' },
  { id: 7, firstName: 'José', lastName: 'González', symptoms: 'Dolor en el pecho', appointmentTime: '12:00 PM', status: 'Pendiente' },
  { id: 8, firstName: 'Rosa', lastName: 'Morales', symptoms: 'Dificultad para respirar', appointmentTime: '12:30 PM', status: 'Pendiente' },
  { id: 9, firstName: 'Miguel', lastName: 'Ramírez', symptoms: 'Vómitos', appointmentTime: '01:00 PM', status: 'Pendiente' },
  { id: 10, firstName: 'Elena', lastName: 'Torres', symptoms: 'Dolor de espalda', appointmentTime: '01:30 PM', status: 'Pendiente' },
  { id: 11, firstName: 'Francisco', lastName: 'Flores', symptoms: 'Fiebre alta', appointmentTime: '02:00 PM', status: 'Pendiente' },
  { id: 12, firstName: 'Patricia', lastName: 'Rivera', symptoms: 'Dolor de oído', appointmentTime: '02:30 PM', status: 'Pendiente' },
  { id: 13, firstName: 'Antonio', lastName: 'Gómez', symptoms: 'Erupción cutánea', appointmentTime: '03:00 PM', status: 'Pendiente' },
  { id: 14, firstName: 'Isabel', lastName: 'Díaz', symptoms: 'Dolor articular', appointmentTime: '03:30 PM', status: 'Pendiente' },
  { id: 15, firstName: 'Manuel', lastName: 'Sánchez', symptoms: 'Pérdida de apetito', appointmentTime: '04:00 PM', status: 'Pendiente' },
  { id: 16, firstName: 'Teresa', lastName: 'Jiménez', symptoms: 'Insomnio', appointmentTime: '04:30 PM', status: 'Pendiente' },
  { id: 17, firstName: 'Jesús', lastName: 'Ruiz', symptoms: 'Dolor de estómago', appointmentTime: '05:00 PM', status: 'Pendiente' },
  { id: 18, firstName: 'Dolores', lastName: 'Fernández', symptoms: 'Congestión nasal', appointmentTime: '05:30 PM', status: 'Pendiente' },
  { id: 19, firstName: 'Rafael', lastName: 'Moreno', symptoms: 'Dolor de dientes', appointmentTime: '06:00 PM', status: 'Pendiente' },
  { id: 20, firstName: 'Lucía', lastName: 'Álvarez', symptoms: 'Fatiga crónica', appointmentTime: '06:30 PM', status: 'Pendiente' },
  { id: 21, firstName: 'Pedro', lastName: 'Romero', symptoms: 'Dolor en las piernas', appointmentTime: '07:00 PM', status: 'Pendiente' },
  { id: 22, firstName: 'Sofia', lastName: 'Navarro', symptoms: 'Mareos frecuentes', appointmentTime: '07:30 PM', status: 'Pendiente' },
  { id: 23, firstName: 'Ángel', lastName: 'Vargas', symptoms: 'Tos con flema', appointmentTime: '08:00 PM', status: 'Pendiente' },
  { id: 24, firstName: 'Cristina', lastName: 'Castro', symptoms: 'Dolor de cuello', appointmentTime: '08:30 PM', status: 'Pendiente' },
  { id: 25, firstName: 'Javier', lastName: 'Ortiz', symptoms: 'Náuseas matutinas', appointmentTime: '09:00 PM', status: 'Pendiente' },
  { id: 26, firstName: 'Beatriz', lastName: 'Delgado', symptoms: 'Dolor en los brazos', appointmentTime: '09:30 PM', status: 'Pendiente' },
  { id: 27, firstName: 'Fernando', lastName: 'Ramos', symptoms: 'Fiebre y escalofríos', appointmentTime: '10:00 PM', status: 'Pendiente' },
  { id: 28, firstName: 'Pilar', lastName: 'Gil', symptoms: 'Dolor de cabeza intenso', appointmentTime: '10:30 PM', status: 'Pendiente' },
  { id: 29, firstName: 'Sergio', lastName: 'Vega', symptoms: 'Dolor abdominal bajo', appointmentTime: '11:00 PM', status: 'Pendiente' },
  { id: 30, firstName: 'Alicia', lastName: 'Serrano', symptoms: 'Fatiga y debilidad', appointmentTime: '11:30 PM', status: 'Pendiente' }
])

const totalPatients = computed(() => pendingPatients.value.length)
const totalPages = computed(() => Math.ceil(totalPatients.value / itemsPerPage))

const currentPagePatients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return pendingPatients.value.slice(start, end)
})

const nextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

const previousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const markAsAttended = (patientId) => {
  const patient = pendingPatients.value.find(p => p.id === patientId)
  if (patient) {
    patient.status = 'Atendido'
  }
}

const getStatusClass = (status) => {
  switch (status) {
    case 'Pendiente':
      return 'bg-yellow-100 text-yellow-800'
    case 'Atendido':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const returnToDoctorPanel = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>