<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Solicitudes de Asistencia de Enfermería</h2>

    <!-- Patient Requests Table -->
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
              Pabellón Hospitalario
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Solicitud de Asistencia
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Prioridad
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Acciones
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
              {{ patient.ward }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="max-w-xs truncate" :title="patient.assistanceRequest">
                {{ patient.assistanceRequest }}
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getPriorityClass(patient.priority)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ patient.priority }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="markAsAttended(patient.id)" class="text-red-600 hover:text-red-900 mr-3">
                Atender
              </button>
              <button @click="viewDetails(patient)" class="text-blue-600 hover:text-blue-900">
                Ver Detalles
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <div class="text-sm text-gray-700">
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalPatients) }} de {{ totalPatients }} solicitudes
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
      <button @click="goBack" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
        ← Regresar al Panel de Enfermería
      </button>
    </div>

    <!-- Details Modal -->
    <div v-if="selectedPatient" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles de la Solicitud</h3>
          <div class="space-y-3">
            <div><strong>Paciente:</strong> {{ selectedPatient.firstName }} {{ selectedPatient.lastName }}</div>
            <div><strong>Pabellón:</strong> {{ selectedPatient.ward }}</div>
            <div><strong>Solicitud:</strong> {{ selectedPatient.assistanceRequest }}</div>
            <div><strong>Prioridad:</strong> {{ selectedPatient.priority }}</div>
            <div><strong>Hora de solicitud:</strong> {{ selectedPatient.requestTime }}</div>
            <div><strong>Habitación:</strong> {{ selectedPatient.room }}</div>
          </div>
          <div class="flex justify-end mt-4">
            <button @click="closeDetails" class="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const itemsPerPage = 5
const currentPage = ref(1)
const selectedPatient = ref(null)

// Mock patient assistance requests - same 30 patients but with assistance requests
const patients = ref([
  { id: 1, firstName: 'Juan', lastName: 'Pérez', ward: 'Medicina Interna A', assistanceRequest: 'Necesito ayuda para cambiar de posición en la cama', priority: 'Media', requestTime: '14:30', room: '201' },
  { id: 2, firstName: 'María', lastName: 'García', ward: 'Cirugía General', assistanceRequest: 'Dolor intenso en la herida quirúrgica, necesito analgésicos urgentemente', priority: 'Alta', requestTime: '15:45', room: '305' },
  { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', ward: 'Pediatría', assistanceRequest: 'El niño necesita cambiar el pañal y limpieza', priority: 'Media', requestTime: '16:20', room: '102' },
  { id: 4, firstName: 'Ana', lastName: 'Martínez', ward: 'Ginecología', assistanceRequest: 'Necesito asistencia para movilización post-parto', priority: 'Baja', requestTime: '17:10', room: '401' },
  { id: 5, firstName: 'Luis', lastName: 'Hernández', ward: 'Cardiología', assistanceRequest: 'Monitoreo de signos vitales cada 15 minutos', priority: 'Alta', requestTime: '18:05', room: '501' },
  { id: 6, firstName: 'Carmen', lastName: 'López', ward: 'Neurología', assistanceRequest: 'Ayuda para alimentación, paciente con dificultad para tragar', priority: 'Media', requestTime: '19:15', room: '203' },
  { id: 7, firstName: 'José', lastName: 'González', ward: 'Oncología', assistanceRequest: 'Administración de quimioterapia programada', priority: 'Alta', requestTime: '20:30', room: '601' },
  { id: 8, firstName: 'Isabel', lastName: 'Díaz', ward: 'Medicina Interna B', assistanceRequest: 'Cambio de sonda vesical', priority: 'Media', requestTime: '21:45', room: '302' },
  { id: 9, firstName: 'Miguel', lastName: 'Morales', ward: 'Urología', assistanceRequest: 'Dolor post-operatorio, necesito medicación', priority: 'Alta', requestTime: '22:20', room: '403' },
  { id: 10, firstName: 'Rosa', lastName: 'Ortiz', ward: 'Oftalmología', assistanceRequest: 'Aplicación de colirio y curación de ojos', priority: 'Baja', requestTime: '23:10', room: '104' },
  { id: 11, firstName: 'Antonio', lastName: 'Ramírez', ward: 'Traumatología', assistanceRequest: 'Cambio de vendaje en fractura expuesta', priority: 'Alta', requestTime: '00:05', room: '503' },
  { id: 12, firstName: 'Elena', lastName: 'Torres', ward: 'Endocrinología', assistanceRequest: 'Aplicación de insulina y control de glucemia', priority: 'Media', requestTime: '01:30', room: '204' },
  { id: 13, firstName: 'Francisco', lastName: 'Flores', ward: 'Nefrología', assistanceRequest: 'Inicio de sesión de hemodiálisis', priority: 'Alta', requestTime: '02:15', room: '604' },
  { id: 14, firstName: 'Patricia', lastName: 'Rivera', ward: 'Psiquiatría', assistanceRequest: 'Administración de medicación psicotrópica', priority: 'Media', requestTime: '03:45', room: '105' },
  { id: 15, firstName: 'Manuel', lastName: 'Gutiérrez', ward: 'Dermatología', assistanceRequest: 'Cambio de apósitos en quemaduras', priority: 'Media', requestTime: '04:20', room: '305' },
  { id: 16, firstName: 'Dolores', lastName: 'Sánchez', ward: 'Reumatología', assistanceRequest: 'Ayuda para baño y movilización', priority: 'Baja', requestTime: '05:10', room: '405' },
  { id: 17, firstName: 'Jesús', lastName: 'Ruiz', ward: 'Hematología', assistanceRequest: 'Transfusión de sangre programada', priority: 'Alta', requestTime: '06:30', room: '505' },
  { id: 18, firstName: 'Teresa', lastName: 'Jiménez', ward: 'Infectología', assistanceRequest: 'Cambio de aislamiento y toma de cultivos', priority: 'Alta', requestTime: '07:45', room: '106' },
  { id: 19, firstName: 'Ángel', lastName: 'Moreno', ward: 'Neumología', assistanceRequest: 'Aspiración de secreciones y nebulización', priority: 'Media', requestTime: '08:20', room: '206' },
  { id: 20, firstName: 'Pilar', lastName: 'Alvarez', ward: 'Gastroenterología', assistanceRequest: 'Administración de nutrición parenteral', priority: 'Media', requestTime: '09:10', room: '306' },
  { id: 21, firstName: 'Fernando', lastName: 'Romero', ward: 'Cirugía Plástica', assistanceRequest: 'Cambio de drenajes post-quirúrgicos', priority: 'Media', requestTime: '10:30', room: '406' },
  { id: 22, firstName: 'Cristina', lastName: 'Navarro', ward: 'Medicina Interna C', assistanceRequest: 'Toma de signos vitales y medicación oral', priority: 'Baja', requestTime: '11:45', room: '506' },
  { id: 23, firstName: 'Rafael', lastName: 'Vargas', ward: 'Otorrinolaringología', assistanceRequest: 'Curación de oído post-operatorio', priority: 'Baja', requestTime: '12:20', room: '107' },
  { id: 24, firstName: 'Lucía', lastName: 'Castro', ward: 'Medicina del Deporte', assistanceRequest: 'Fisioterapia y ejercicios de rehabilitación', priority: 'Baja', requestTime: '13:10', room: '207' },
  { id: 25, firstName: 'Alberto', lastName: 'Mendoza', ward: 'Geriatría', assistanceRequest: 'Ayuda para alimentación y higiene personal', priority: 'Media', requestTime: '14:30', room: '307' },
  { id: 26, firstName: 'Mercedes', lastName: 'Delgado', ward: 'Medicina Familiar', assistanceRequest: 'Consulta de rutina y control de medicamentos', priority: 'Baja', requestTime: '15:45', room: '407' },
  { id: 27, firstName: 'Roberto', lastName: 'Pardo', ward: 'Cirugía Vascular', assistanceRequest: 'Monitoreo post-angioplastia', priority: 'Alta', requestTime: '16:20', room: '507' },
  { id: 28, firstName: 'Silvia', lastName: 'Gil', ward: 'Anestesiología', assistanceRequest: 'Preparación pre-anestésica', priority: 'Alta', requestTime: '17:10', room: '108' },
  { id: 29, firstName: 'Diego', lastName: 'Vega', ward: 'Radiología', assistanceRequest: 'Traslado para estudio de imagen', priority: 'Media', requestTime: '18:05', room: '208' },
  { id: 30, firstName: 'Beatriz', lastName: 'Serrano', ward: 'Medicina Nuclear', assistanceRequest: 'Administración de radiofármacos', priority: 'Alta', requestTime: '19:15', room: '308' }
])

const totalPatients = computed(() => patients.value.length)
const totalPages = computed(() => Math.ceil(totalPatients.value / itemsPerPage))

const currentPagePatients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return patients.value.slice(start, end)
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

const getPriorityClass = (priority) => {
  switch (priority) {
    case 'Alta':
      return 'bg-red-100 text-red-800'
    case 'Media':
      return 'bg-yellow-100 text-yellow-800'
    case 'Baja':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const markAsAttended = (patientId) => {
  // In a real app, this would update the patient's status
  console.log('Marcando como atendido paciente ID:', patientId)
  // You could remove from list or update status
}

const viewDetails = (patient) => {
  selectedPatient.value = patient
}

const closeDetails = () => {
  selectedPatient.value = null
}

const goBack = () => {
  navigateTo('/nursing')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>