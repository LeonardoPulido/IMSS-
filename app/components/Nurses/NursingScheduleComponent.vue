<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Horarios de Enfermería</h2>

    <!-- Staff List Table -->
    <div class="overflow-x-auto mb-6">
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
              Departamento
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Turno Actual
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
          <tr v-for="staff in currentPageStaff" :key="staff.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ staff.firstName }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ staff.lastName }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ staff.department }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ staff.currentShift }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(staff.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ staff.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="viewSchedule(staff)" class="text-blue-600 hover:text-blue-900 mr-3">
                Ver Horario
              </button>
              <button @click="findColleague(staff)" class="text-green-600 hover:text-green-900">
                Buscar Colega
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Pagination -->
    <div class="flex items-center justify-between mt-6">
      <div class="text-sm text-gray-700">
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, filteredStaff.length) }} de {{ filteredStaff.length }} enfermeras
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

    <!-- Schedule Details Modal -->
    <div v-if="selectedStaff" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeSchedule">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-4/5 lg:w-2/3 shadow-lg rounded-md bg-white max-h-96 overflow-y-auto" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Horario de {{ selectedStaff.firstName }} {{ selectedStaff.lastName }}</h3>

          <!-- Weekly Schedule Table -->
          <div class="overflow-x-auto">
            <table class="min-w-full bg-white border border-gray-300">
              <thead class="bg-red-50">
                <tr>
                  <th class="px-4 py-2 text-left text-xs font-medium text-red-900 uppercase tracking-wider border-b border-gray-300">
                    Día
                  </th>
                  <th class="px-4 py-2 text-left text-xs font-medium text-red-900 uppercase tracking-wider border-b border-gray-300">
                    Horario
                  </th>
                  <th class="px-4 py-2 text-left text-xs font-medium text-red-900 uppercase tracking-wider border-b border-gray-300">
                    Tipo de Turno
                  </th>
                </tr>
              </thead>
              <tbody class="bg-white">
                <tr v-for="day in selectedStaff.schedule" :key="day.day" class="border-b border-gray-200">
                  <td class="px-4 py-3 text-sm font-medium text-gray-900 border-r border-gray-300">
                    {{ day.day }}
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-900 border-r border-gray-300">
                    {{ day.hours }}
                  </td>
                  <td class="px-4 py-3 text-sm text-gray-900">
                    {{ day.shiftType }}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="flex justify-end mt-4">
            <button @click="closeSchedule" class="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Find Colleague Modal -->
    <div v-if="colleagueSearch" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeColleagueSearch">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Buscar Colega: {{ colleagueSearch.firstName }} {{ colleagueSearch.lastName }}</h3>

          <div class="space-y-4">
            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="font-semibold text-gray-800 mb-2">Estado Actual</h4>
              <div class="flex items-center">
                <span :class="getStatusClass(colleagueSearch.status)" class="px-3 py-1 rounded-full text-sm font-semibold mr-3">
                  {{ colleagueSearch.status }}
                </span>
                <span class="text-sm text-gray-600">
                  Turno actual: {{ colleagueSearch.currentShift }}
                </span>
              </div>
            </div>

            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="font-semibold text-gray-800 mb-2">Información de Contacto</h4>
              <p class="text-sm text-gray-700">
                <strong>Departamento:</strong> {{ colleagueSearch.department }}<br>
                <strong>Extensión:</strong> {{ colleagueSearch.extension }}<br>
                <strong>Última actividad:</strong> {{ colleagueSearch.lastActivity }}
              </p>
            </div>

            <div class="bg-gray-50 p-4 rounded-lg">
              <h4 class="font-semibold text-gray-800 mb-2">Ubicación Actual</h4>
              <p class="text-sm text-gray-700">{{ colleagueSearch.currentLocation }}</p>
            </div>
          </div>

          <div class="flex justify-end mt-4">
            <button @click="closeColleagueSearch" class="px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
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
const selectedStaff = ref(null)
const colleagueSearch = ref(null)

// Mock nursing staff data with schedules - same 30 nurses but with schedule information
const allStaff = ref([
  {
    id: 1,
    firstName: 'María',
    lastName: 'González',
    department: 'Medicina Interna',
    currentShift: 'Mañana',
    status: 'Disponible',
    extension: '101',
    lastActivity: 'Hace 5 minutos',
    currentLocation: 'Estación de enfermería - Piso 2',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Martes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Miércoles', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Jueves', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Viernes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Sábado', hours: 'Descanso', shiftType: 'Descanso' }
    ]
  },
  {
    id: 2,
    firstName: 'Ana',
    lastName: 'Rodríguez',
    department: 'Cirugía General',
    currentShift: 'Tarde',
    status: 'Ocupado',
    extension: '102',
    lastActivity: 'Hace 15 minutos',
    currentLocation: 'Quirófano 2 - Preparación pre-quirúrgica',
    schedule: [
      { day: 'Lunes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Martes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Miércoles', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Jueves', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Viernes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Sábado', hours: '07:00 - 15:00', shiftType: 'Mañana' }
    ]
  },
  {
    id: 3,
    firstName: 'Carmen',
    lastName: 'Fernández',
    department: 'Pediatría',
    currentShift: 'Mañana',
    status: 'Disponible',
    extension: '103',
    lastActivity: 'Hace 2 minutos',
    currentLocation: 'Estación de enfermería - Pediatría',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Martes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Miércoles', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Jueves', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Viernes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Sábado', hours: 'Descanso', shiftType: 'Descanso' }
    ]
  },
  {
    id: 4,
    firstName: 'Isabel',
    lastName: 'López',
    department: 'Ginecología',
    currentShift: 'Tarde',
    status: 'En descanso',
    extension: '104',
    lastActivity: 'Hace 30 minutos',
    currentLocation: 'Sala de descanso - Piso 3',
    schedule: [
      { day: 'Lunes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Martes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Miércoles', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Jueves', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Viernes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Sábado', hours: '15:00 - 23:00', shiftType: 'Tarde' }
    ]
  },
  {
    id: 5,
    firstName: 'Dolores',
    lastName: 'Martínez',
    department: 'Cardiología',
    currentShift: 'Noche',
    status: 'Ocupado',
    extension: '105',
    lastActivity: 'Hace 10 minutos',
    currentLocation: 'UCI Cardiológica - Monitoreo paciente',
    schedule: [
      { day: 'Lunes', hours: '23:00 - 07:00', shiftType: 'Noche' },
      { day: 'Martes', hours: '23:00 - 07:00', shiftType: 'Noche' },
      { day: 'Miércoles', hours: '23:00 - 07:00', shiftType: 'Noche' },
      { day: 'Jueves', hours: '23:00 - 07:00', shiftType: 'Noche' },
      { day: 'Viernes', hours: '23:00 - 07:00', shiftType: 'Noche' },
      { day: 'Sábado', hours: 'Descanso', shiftType: 'Descanso' }
    ]
  },
  {
    id: 6,
    firstName: 'Pilar',
    lastName: 'Sánchez',
    department: 'Neurología',
    currentShift: 'Mañana',
    status: 'Disponible',
    extension: '106',
    lastActivity: 'Hace 8 minutos',
    currentLocation: 'Estación de enfermería - Neurología',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Martes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Miércoles', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Jueves', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Viernes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Sábado', hours: '07:00 - 15:00', shiftType: 'Mañana' }
    ]
  },
  {
    id: 7,
    firstName: 'Teresa',
    lastName: 'Pérez',
    department: 'Oncología',
    currentShift: 'Tarde',
    status: 'Ocupado',
    extension: '107',
    lastActivity: 'Hace 20 minutos',
    currentLocation: 'Sala de quimioterapia - Administración de tratamiento',
    schedule: [
      { day: 'Lunes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Martes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Miércoles', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Jueves', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Viernes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Sábado', hours: 'Descanso', shiftType: 'Descanso' }
    ]
  },
  {
    id: 8,
    firstName: 'Cristina',
    lastName: 'Gómez',
    department: 'Medicina Interna',
    currentShift: 'Mañana',
    status: 'Disponible',
    extension: '108',
    lastActivity: 'Hace 3 minutos',
    currentLocation: 'Estación de enfermería - Piso 2',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Martes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Miércoles', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Jueves', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Viernes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Sábado', hours: 'Descanso', shiftType: 'Descanso' }
    ]
  },
  {
    id: 9,
    firstName: 'Lucía',
    lastName: 'Jiménez',
    department: 'Urología',
    currentShift: 'Tarde',
    status: 'En descanso',
    extension: '109',
    lastActivity: 'Hace 45 minutos',
    currentLocation: 'Sala de descanso - Piso 4',
    schedule: [
      { day: 'Lunes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Martes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Miércoles', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Jueves', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Viernes', hours: '15:00 - 23:00', shiftType: 'Tarde' },
      { day: 'Sábado', hours: '15:00 - 23:00', shiftType: 'Tarde' }
    ]
  },
  {
    id: 10,
    firstName: 'Mercedes',
    lastName: 'Ruiz',
    department: 'Oftalmología',
    currentShift: 'Mañana',
    status: 'Ocupado',
    extension: '110',
    lastActivity: 'Hace 12 minutos',
    currentLocation: 'Consultorio 5 - Curaciones oftalmológicas',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Martes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Miércoles', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Jueves', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Viernes', hours: '07:00 - 15:00', shiftType: 'Mañana' },
      { day: 'Sábado', hours: 'Descanso', shiftType: 'Descanso' }
    ]
  }
])

const filteredStaff = computed(() => {
  return allStaff.value // No filtering for this component, shows all staff
})

const totalStaff = computed(() => allStaff.value.length)
const totalPages = computed(() => Math.ceil(totalStaff.value / itemsPerPage))

const currentPageStaff = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredStaff.value.slice(start, end)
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
    case 'Disponible':
      return 'bg-green-100 text-green-800'
    case 'Ocupado':
      return 'bg-red-100 text-red-800'
    case 'En descanso':
      return 'bg-yellow-100 text-yellow-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const viewSchedule = (staff) => {
  selectedStaff.value = staff
}

const closeSchedule = () => {
  selectedStaff.value = null
}

const findColleague = (staff) => {
  colleagueSearch.value = staff
}

const closeColleagueSearch = () => {
  colleagueSearch.value = null
}

const goBack = () => {
  navigateTo('/nursing')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>