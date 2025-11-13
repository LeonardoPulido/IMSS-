<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Soporte de Quirófano - Pendiente</h2>

    <!-- Operating Room Status Summary -->
    <div class="grid md:grid-cols-4 gap-4 mb-6">
      <div class="bg-green-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-green-600">{{ availableRooms }}</div>
        <div class="text-sm text-green-800">Quirófanos Disponibles</div>
      </div>
      <div class="bg-red-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-red-600">{{ occupiedRooms }}</div>
        <div class="text-sm text-red-800">Quirófanos Ocupados</div>
      </div>
      <div class="bg-yellow-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-yellow-600">{{ pendingSurgeries }}</div>
        <div class="text-sm text-yellow-800">Cirugías Pendientes</div>
      </div>
      <div class="bg-blue-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-blue-600">{{ totalRooms }}</div>
        <div class="text-sm text-blue-800">Total Quirófanos</div>
      </div>
    </div>

    <!-- Current Time Display -->
    <div class="bg-red-50 p-4 rounded-lg mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-red-900">Hora Actual</h3>
          <p class="text-2xl font-bold text-red-800">{{ currentTime }}</p>
        </div>
        <div class="text-right">
          <p class="text-sm text-gray-600">Próxima cirugía</p>
          <p class="text-lg font-semibold text-red-900">{{ nextSurgeryTime }}</p>
        </div>
      </div>
    </div>

    <!-- Pending Surgeries Table -->
    <div class="overflow-x-auto mb-6">
      <table class="min-w-full bg-white">
        <thead class="bg-red-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Quirófano
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Cirugía
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Paciente
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Cirujano
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Hora Programada
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Preparación (30 min antes)
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Estado
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="surgery in currentPageSurgeries" :key="surgery.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ surgery.roomNumber }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="font-medium">{{ surgery.surgeryType }}</div>
              <div class="text-xs text-gray-500">{{ surgery.specialty }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.patientName }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.surgeon }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.scheduledTime }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.preparationTime }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(surgery.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ surgery.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button
                v-if="surgery.status === 'Preparación pendiente'"
                @click="startPreparation(surgery.id)"
                class="text-red-600 hover:text-red-900 mr-3"
              >
                Iniciar Preparación
              </button>
              <button @click="viewDetails(surgery)" class="text-blue-600 hover:text-blue-900">
                Detalles
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <div class="text-sm text-gray-700">
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalSurgeries) }} de {{ totalSurgeries }} cirugías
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

    <!-- Surgery Details Modal -->
    <div v-if="selectedSurgery" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles de la Cirugía</h3>
          <div class="space-y-3">
            <div><strong>Quirófano:</strong> {{ selectedSurgery.roomNumber }}</div>
            <div><strong>Tipo de Cirugía:</strong> {{ selectedSurgery.surgeryType }}</div>
            <div><strong>Especialidad:</strong> {{ selectedSurgery.specialty }}</div>
            <div><strong>Paciente:</strong> {{ selectedSurgery.patientName }}</div>
            <div><strong>Cirujano:</strong> {{ selectedSurgery.surgeon }}</div>
            <div><strong>Hora programada:</strong> {{ selectedSurgery.scheduledTime }}</div>
            <div><strong>Hora de preparación:</strong> {{ selectedSurgery.preparationTime }}</div>
            <div><strong>Duración estimada:</strong> {{ selectedSurgery.duration }}</div>
            <div><strong>Equipo requerido:</strong> {{ selectedSurgery.equipment }}</div>
            <div><strong>Observaciones:</strong> {{ selectedSurgery.notes }}</div>
            <div><strong>Estado:</strong> {{ selectedSurgery.status }}</div>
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
const selectedSurgery = ref(null)
const currentTime = ref('')
const nextSurgeryTime = ref('')

// Hospital has 13 operating rooms (between 11-15 as specified)
const totalRooms = 13

// Update current time every minute
const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })

  // Find next surgery time
  const nextSurgery = surgeries.value
    .filter(s => s.status === 'Preparación pendiente')
    .sort((a, b) => {
      const timeA = new Date(`2024-01-01 ${a.preparationTime}`)
      const timeB = new Date(`2024-01-01 ${b.preparationTime}`)
      return timeA - timeB
    })[0]

  if (nextSurgery) {
    nextSurgeryTime.value = nextSurgery.preparationTime
  } else {
    nextSurgeryTime.value = 'Sin cirugías pendientes'
  }
}

onMounted(() => {
  updateTime()
  setInterval(updateTime, 60000) // Update every minute
})

// Mock surgery data
const surgeries = ref([
  {
    id: 1,
    roomNumber: 'Quirófano 1',
    surgeryType: 'Apendicectomía',
    specialty: 'Cirugía General',
    patientName: 'Carlos Rodríguez',
    surgeon: 'Dr. López',
    scheduledTime: '08:00',
    preparationTime: '07:30',
    duration: '45 minutos',
    equipment: 'Equipo laparoscópico básico',
    notes: 'Paciente estable, ayuno desde medianoche',
    status: 'En preparación'
  },
  {
    id: 2,
    roomNumber: 'Quirófano 2',
    surgeryType: 'Artroscopia de rodilla',
    specialty: 'Traumatología',
    patientName: 'Ana Martínez',
    surgeon: 'Dr. Hernández',
    scheduledTime: '09:00',
    preparationTime: '08:30',
    duration: '90 minutos',
    equipment: 'Artroscopio, equipo de traumatología',
    notes: 'Lesión meniscal, paciente con anticoagulantes',
    status: 'Preparación pendiente'
  },
  {
    id: 3,
    roomNumber: 'Quirófano 3',
    surgeryType: 'Cesárea',
    specialty: 'Ginecología',
    patientName: 'María García',
    surgeon: 'Dra. Sánchez',
    scheduledTime: '10:00',
    preparationTime: '09:30',
    duration: '60 minutos',
    equipment: 'Equipo obstétrico, incubadora neonatal',
    notes: 'Embarazo de 39 semanas, presentación cefálica',
    status: 'Preparación pendiente'
  },
  {
    id: 4,
    roomNumber: 'Quirófano 4',
    surgeryType: 'Colecistectomía',
    specialty: 'Cirugía General',
    patientName: 'Luis Hernández',
    surgeon: 'Dr. Ramírez',
    scheduledTime: '11:00',
    preparationTime: '10:30',
    duration: '75 minutos',
    equipment: 'Equipo laparoscópico avanzado',
    notes: 'Cólico biliar recurrente, vesícula alitiásica',
    status: 'Preparación pendiente'
  },
  {
    id: 5,
    roomNumber: 'Quirófano 5',
    surgeryType: 'Herniorrafia inguinal',
    specialty: 'Cirugía General',
    patientName: 'José González',
    surgeon: 'Dr. Torres',
    scheduledTime: '12:00',
    preparationTime: '11:30',
    duration: '55 minutos',
    equipment: 'Equipo laparoscópico básico',
    notes: 'Hernia inguinal derecha, paciente ASA II',
    status: 'Preparación pendiente'
  },
  {
    id: 6,
    roomNumber: 'Quirófano 6',
    surgeryType: 'Extracción dental múltiple',
    specialty: 'Cirugía Maxilofacial',
    patientName: 'Rosa Ortiz',
    surgeon: 'Dra. Morales',
    scheduledTime: '13:00',
    preparationTime: '12:30',
    duration: '120 minutos',
    equipment: 'Equipo odontológico, anestesia general',
    notes: 'Paciente con enfermedad periodontal avanzada',
    status: 'En preparación'
  },
  {
    id: 7,
    roomNumber: 'Quirófano 7',
    surgeryType: 'Tiroidectomía',
    specialty: 'Cirugía General',
    patientName: 'Elena Torres',
    surgeon: 'Dr. Castro',
    scheduledTime: '14:00',
    preparationTime: '13:30',
    duration: '85 minutos',
    equipment: 'Equipo endocrino, neuromonitoring',
    notes: 'Bocio multinodular, estudio preoperatorio completo',
    status: 'Preparación pendiente'
  },
  {
    id: 8,
    roomNumber: 'Quirófano 8',
    surgeryType: 'Artroplastia de cadera',
    specialty: 'Traumatología',
    patientName: 'Francisco Flores',
    surgeon: 'Dr. Delgado',
    scheduledTime: '15:00',
    preparationTime: '14:30',
    duration: '150 minutos',
    equipment: 'Prótesis de cadera, equipo de traumatología mayor',
    notes: 'Artrosis severa, paciente con anticoagulación',
    status: 'Preparación pendiente'
  }
])

const totalSurgeries = computed(() => surgeries.value.length)
const occupiedRooms = computed(() => surgeries.value.filter(s => s.status === 'En preparación' || s.status === 'En cirugía').length)
const availableRooms = computed(() => totalRooms - occupiedRooms.value)
const pendingSurgeries = computed(() => surgeries.value.filter(s => s.status === 'Preparación pendiente').length)

const totalPages = computed(() => Math.ceil(totalSurgeries.value / itemsPerPage))

const currentPageSurgeries = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return surgeries.value.slice(start, end)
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

const getStatusClass = (status) => {
  switch (status) {
    case 'En preparación':
      return 'bg-yellow-100 text-yellow-800'
    case 'Preparación pendiente':
      return 'bg-blue-100 text-blue-800'
    case 'En cirugía':
      return 'bg-red-100 text-red-800'
    case 'Completada':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const startPreparation = (surgeryId) => {
  // In a real app, this would update the surgery status
  const surgery = surgeries.value.find(s => s.id === surgeryId)
  if (surgery) {
    surgery.status = 'En preparación'
    console.log('Iniciando preparación para cirugía:', surgery)
  }
}

const viewDetails = (surgery) => {
  selectedSurgery.value = surgery
}

const closeDetails = () => {
  selectedSurgery.value = null
}

const goBack = () => {
  navigateTo('/nursing')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>