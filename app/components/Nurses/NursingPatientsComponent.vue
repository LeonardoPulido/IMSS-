<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Pacientes</h2>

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
              Pabellón Hospitalario
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Estado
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
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(patient.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ patient.status }}
              </span>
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
      <button @click="goBack" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
        ← Regresar al Panel de Enfermería
      </button>
    </div>
  </div>
</template>

<script setup>
const itemsPerPage = 5
const currentPage = ref(1)

// Mock patient data - 30 patients total
const patients = ref([
  { id: 1, firstName: 'Juan', lastName: 'Pérez', ward: 'Medicina Interna A', status: 'Estable' },
  { id: 2, firstName: 'María', lastName: 'García', ward: 'Cirugía General', status: 'Crítico' },
  { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', ward: 'Pediatría', status: 'Estable' },
  { id: 4, firstName: 'Ana', lastName: 'Martínez', ward: 'Ginecología', status: 'En observación' },
  { id: 5, firstName: 'Luis', lastName: 'Hernández', ward: 'Cardiología', status: 'Estable' },
  { id: 6, firstName: 'Carmen', lastName: 'López', ward: 'Neurología', status: 'Crítico' },
  { id: 7, firstName: 'José', lastName: 'González', ward: 'Oncología', status: 'En tratamiento' },
  { id: 8, firstName: 'Isabel', lastName: 'Díaz', ward: 'Medicina Interna B', status: 'Estable' },
  { id: 9, firstName: 'Miguel', lastName: 'Morales', ward: 'Urología', status: 'En recuperación' },
  { id: 10, firstName: 'Rosa', lastName: 'Ortiz', ward: 'Oftalmología', status: 'Estable' },
  { id: 11, firstName: 'Antonio', lastName: 'Ramírez', ward: 'Traumatología', status: 'Crítico' },
  { id: 12, firstName: 'Elena', lastName: 'Torres', ward: 'Endocrinología', status: 'Estable' },
  { id: 13, firstName: 'Francisco', lastName: 'Flores', ward: 'Nefrología', status: 'En diálisis' },
  { id: 14, firstName: 'Patricia', lastName: 'Rivera', ward: 'Psiquiatría', status: 'En observación' },
  { id: 15, firstName: 'Manuel', lastName: 'Gutiérrez', ward: 'Dermatología', status: 'Estable' },
  { id: 16, firstName: 'Dolores', lastName: 'Sánchez', ward: 'Reumatología', status: 'En tratamiento' },
  { id: 17, firstName: 'Jesús', lastName: 'Ruiz', ward: 'Hematología', status: 'Crítico' },
  { id: 18, firstName: 'Teresa', lastName: 'Jiménez', ward: 'Infectología', status: 'En aislamiento' },
  { id: 19, firstName: 'Ángel', lastName: 'Moreno', ward: 'Neumología', status: 'Estable' },
  { id: 20, firstName: 'Pilar', lastName: 'Alvarez', ward: 'Gastroenterología', status: 'En recuperación' },
  { id: 21, firstName: 'Fernando', lastName: 'Romero', ward: 'Cirugía Plástica', status: 'Post-operatorio' },
  { id: 22, firstName: 'Cristina', lastName: 'Navarro', ward: 'Medicina Interna C', status: 'Estable' },
  { id: 23, firstName: 'Rafael', lastName: 'Vargas', ward: 'Otorrinolaringología', status: 'En observación' },
  { id: 24, firstName: 'Lucía', lastName: 'Castro', ward: 'Medicina del Deporte', status: 'En rehabilitación' },
  { id: 25, firstName: 'Alberto', lastName: 'Mendoza', ward: 'Geriatría', status: 'Estable' },
  { id: 26, firstName: 'Mercedes', lastName: 'Delgado', ward: 'Medicina Familiar', status: 'En consulta' },
  { id: 27, firstName: 'Roberto', lastName: 'Pardo', ward: 'Cirugía Vascular', status: 'Crítico' },
  { id: 28, firstName: 'Silvia', lastName: 'Gil', ward: 'Anestesiología', status: 'Pre-operatorio' },
  { id: 29, firstName: 'Diego', lastName: 'Vega', ward: 'Radiología', status: 'En estudio' },
  { id: 30, firstName: 'Beatriz', lastName: 'Serrano', ward: 'Medicina Nuclear', status: 'En tratamiento' }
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

const getStatusClass = (status) => {
  switch (status) {
    case 'Estable':
      return 'bg-green-100 text-green-800'
    case 'Crítico':
      return 'bg-red-100 text-red-800'
    case 'En observación':
      return 'bg-yellow-100 text-yellow-800'
    case 'En tratamiento':
      return 'bg-blue-100 text-blue-800'
    case 'En recuperación':
      return 'bg-purple-100 text-purple-800'
    case 'En diálisis':
      return 'bg-indigo-100 text-indigo-800'
    case 'En aislamiento':
      return 'bg-orange-100 text-orange-800'
    case 'Post-operatorio':
      return 'bg-pink-100 text-pink-800'
    case 'En rehabilitación':
      return 'bg-teal-100 text-teal-800'
    case 'En consulta':
      return 'bg-cyan-100 text-cyan-800'
    case 'Pre-operatorio':
      return 'bg-lime-100 text-lime-800'
    case 'En estudio':
      return 'bg-amber-100 text-amber-800'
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