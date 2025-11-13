<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Personal de Enfermería - Disponibilidad</h2>

    <!-- Staff Summary -->
    <div class="grid md:grid-cols-4 gap-4 mb-6">
      <div class="bg-green-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-green-600">{{ availableCount }}</div>
        <div class="text-sm text-green-800">Disponibles</div>
      </div>
      <div class="bg-yellow-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-yellow-600">{{ occupiedCount }}</div>
        <div class="text-sm text-yellow-800">Ocupados</div>
      </div>
      <div class="bg-blue-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-blue-600">{{ breakCount }}</div>
        <div class="text-sm text-blue-800">En Descanso</div>
      </div>
      <div class="bg-red-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-red-600">{{ totalStaff }}</div>
        <div class="text-sm text-red-800">Total</div>
      </div>
    </div>

    <!-- Filters -->
    <div class="mb-6 flex flex-wrap gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Filtrar por Departamento</label>
        <select v-model="selectedDepartment" @change="filterStaff" class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
          <option value="">Todos los Departamentos</option>
          <option value="Medicina Interna">Medicina Interna</option>
          <option value="Cirugía General">Cirugía General</option>
          <option value="Pediatría">Pediatría</option>
          <option value="Ginecología">Ginecología</option>
          <option value="Cardiología">Cardiología</option>
          <option value="Neurología">Neurología</option>
          <option value="Oncología">Oncología</option>
          <option value="Urología">Urología</option>
          <option value="Oftalmología">Oftalmología</option>
          <option value="Traumatología">Traumatología</option>
          <option value="Endocrinología">Endocrinología</option>
          <option value="Psiquiatría">Psiquiatría</option>
          <option value="Nefrología">Nefrología</option>
          <option value="Reumatología">Reumatología</option>
          <option value="Infectología">Infectología</option>
          <option value="Neumología">Neumología</option>
          <option value="Gastroenterología">Gastroenterología</option>
          <option value="Otorrinolaringología">Otorrinolaringología</option>
          <option value="Dermatología">Dermatología</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Filtrar por Disponibilidad</label>
        <select v-model="selectedAvailability" @change="filterStaff" class="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
          <option value="">Todas las Disponibilidades</option>
          <option value="Disponible">Disponible</option>
          <option value="Ocupado">Ocupado</option>
          <option value="En descanso">En descanso</option>
        </select>
      </div>
    </div>

    <!-- Staff List Table -->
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
              Departamento
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Disponibilidad
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Ocupación Actual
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
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getAvailabilityClass(staff.availability)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ staff.availability }}
              </span>
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="max-w-xs truncate" :title="staff.currentOccupation">
                {{ staff.currentOccupation }}
              </div>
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
  </div>
</template>

<script setup>
const itemsPerPage = 5
const currentPage = ref(1)
const selectedDepartment = ref('')
const selectedAvailability = ref('')

// Mock nursing staff data - 30 nurses
const allStaff = ref([
  { id: 1, firstName: 'María', lastName: 'González', department: 'Medicina Interna', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 2, firstName: 'Ana', lastName: 'Rodríguez', department: 'Cirugía General', availability: 'Ocupado', currentOccupation: 'Atención post-operatoria paciente habitación 305' },
  { id: 3, firstName: 'Carmen', lastName: 'Fernández', department: 'Pediatría', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 4, firstName: 'Isabel', lastName: 'López', department: 'Ginecología', availability: 'En descanso', currentOccupation: 'Pausa para almorzar' },
  { id: 5, firstName: 'Dolores', lastName: 'Martínez', department: 'Cardiología', availability: 'Ocupado', currentOccupation: 'Monitoreo paciente cardíaco habitación 501' },
  { id: 6, firstName: 'Pilar', lastName: 'Sánchez', department: 'Neurología', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 7, firstName: 'Teresa', lastName: 'Pérez', department: 'Oncología', availability: 'Ocupado', currentOccupation: 'Administración de quimioterapia' },
  { id: 8, firstName: 'Cristina', lastName: 'Gómez', department: 'Medicina Interna', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 9, firstName: 'Lucía', lastName: 'Jiménez', department: 'Urología', availability: 'En descanso', currentOccupation: 'Descanso programado' },
  { id: 10, firstName: 'Mercedes', lastName: 'Ruiz', department: 'Oftalmología', availability: 'Ocupado', currentOccupation: 'Curaciones oftalmológicas' },
  { id: 11, firstName: 'Rosa', lastName: 'Hernández', department: 'Traumatología', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 12, firstName: 'Elena', lastName: 'Díaz', department: 'Endocrinología', availability: 'Ocupado', currentOccupation: 'Control glucémico paciente diabético' },
  { id: 13, firstName: 'Concepción', lastName: 'Moreno', department: 'Psiquiatría', availability: 'En descanso', currentOccupation: 'Pausa administrativa' },
  { id: 14, firstName: 'Francisca', lastName: 'Muñoz', department: 'Nefrología', availability: 'Ocupado', currentOccupation: 'Sesión de hemodiálisis' },
  { id: 15, firstName: 'Antonia', lastName: 'Álvarez', department: 'Reumatología', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 16, firstName: 'Josefa', lastName: 'Romero', department: 'Infectología', availability: 'Ocupado', currentOccupation: 'Aislamiento paciente infectado' },
  { id: 17, firstName: 'María José', lastName: 'Navarro', department: 'Neumología', availability: 'En descanso', currentOccupation: 'Descanso médico' },
  { id: 18, firstName: 'María Isabel', lastName: 'Torres', department: 'Gastroenterología', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 19, firstName: 'María Dolores', lastName: 'Gil', department: 'Otorrinolaringología', availability: 'Ocupado', currentOccupation: 'Curación post-quirúrgica' },
  { id: 20, firstName: 'María Luisa', lastName: 'Serrano', department: 'Dermatología', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 21, firstName: 'María Teresa', lastName: 'Morales', department: 'Cirugía Plástica', availability: 'En descanso', currentOccupation: 'Pausa programada' },
  { id: 22, firstName: 'María Carmen', lastName: 'Ortega', department: 'Medicina del Deporte', availability: 'Ocupado', currentOccupation: 'Rehabilitación paciente' },
  { id: 23, firstName: 'María Pilar', lastName: 'Rubio', department: 'Geriatría', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 24, firstName: 'María Ángeles', lastName: 'Santiago', department: 'Medicina Familiar', availability: 'Ocupado', currentOccupation: 'Consulta familiar' },
  { id: 25, firstName: 'María Jesús', lastName: 'Delgado', department: 'Cirugía Vascular', availability: 'En descanso', currentOccupation: 'Descanso administrativo' },
  { id: 26, firstName: 'María Rosario', lastName: 'Castro', department: 'Anestesiología', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 27, firstName: 'María Antonia', lastName: 'Ortiz', department: 'Radiología', availability: 'Ocupado', currentOccupation: 'Traslado para estudio' },
  { id: 28, firstName: 'María Rosario', lastName: 'Ramos', department: 'Medicina Nuclear', availability: 'En descanso', currentOccupation: 'Pausa técnica' },
  { id: 29, firstName: 'María Nieves', lastName: 'Guerrero', department: 'Emergencias', availability: 'Disponible', currentOccupation: 'Sin asignación' },
  { id: 30, firstName: 'María Rosario', lastName: 'Flores', department: 'Cuidados Intensivos', availability: 'Ocupado', currentOccupation: 'Monitoreo paciente crítico' }
])

const filteredStaff = computed(() => {
  let filtered = allStaff.value

  if (selectedDepartment.value) {
    filtered = filtered.filter(staff => staff.department === selectedDepartment.value)
  }

  if (selectedAvailability.value) {
    filtered = filtered.filter(staff => staff.availability === selectedAvailability.value)
  }

  return filtered
})

const totalStaff = computed(() => allStaff.value.length)
const availableCount = computed(() => allStaff.value.filter(staff => staff.availability === 'Disponible').length)
const occupiedCount = computed(() => allStaff.value.filter(staff => staff.availability === 'Ocupado').length)
const breakCount = computed(() => allStaff.value.filter(staff => staff.availability === 'En descanso').length)

const totalPages = computed(() => Math.ceil(filteredStaff.value.length / itemsPerPage))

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

const filterStaff = () => {
  currentPage.value = 1 // Reset to first page when filtering
}

const getAvailabilityClass = (availability) => {
  switch (availability) {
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

const goBack = () => {
  navigateTo('/nursing')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>