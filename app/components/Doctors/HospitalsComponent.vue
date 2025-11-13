<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Directorio de Instalaciones IMSS</h1>

      <p class="text-gray-700 mb-8">
        Localice la instalación que busca aquí; puede utilizar los filtros que necesite.
      </p>

      <!-- Filters Section -->
      <div class="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Filtros de Búsqueda</h2>

        <div class="grid md:grid-cols-3 gap-6 mb-6">
          <!-- State Dropdown -->
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Estado</label>
            <select v-model="selectedState" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
              <option value="">Seleccionar Estado</option>
              <option v-for="state in mexicanStates" :key="state" :value="state">{{ state }}</option>
            </select>
          </div>

          <!-- Unit Type Dropdown -->
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Tipo de Unidad</label>
            <select v-model="selectedUnitType" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500">
              <option value="">Seleccionar Tipo</option>
              <option value="IMSS Hospital">IMSS Hospital</option>
              <option value="IMSS Clinic">IMSS Clinic</option>
              <option value="IMSS Bienestar">IMSS Bienestar</option>
            </select>
          </div>

          <!-- Search by Name -->
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">Buscar por Nombre de Hospital</label>
            <div class="flex">
              <input v-model="searchName" type="text" placeholder="Nombre del hospital" class="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-red-500">
              <button @click="searchByName" class="bg-red-800 text-white px-4 py-2 rounded-r-md hover:bg-red-900 transition">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>

        <!-- Filter Buttons -->
        <div class="flex gap-4">
          <button @click="applyFilters" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
            Aplicar Filtros
          </button>
          <button @click="clearFilters" class="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition">
            Limpiar Filtros
          </button>
        </div>

        <div class="mt-4 text-sm text-gray-600">
          Mostrando {{ paginatedFacilities.length }} de {{ filteredFacilities.length }} instalaciones
        </div>
      </div>

      <!-- Facilities List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-gray-800 mb-6">Todas las Instalaciones</h2>

        <div class="space-y-4">
          <div v-for="facility in paginatedFacilities" :key="facility.id" class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <h3 class="font-semibold text-red-900">{{ facility.name }}</h3>
                <p class="text-sm text-gray-600">{{ facility.type }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-700"><strong>Dirección:</strong></p>
                <p class="text-sm text-gray-600">{{ facility.address }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-700"><strong>Estado:</strong></p>
                <p class="text-sm text-gray-600">{{ facility.state }}</p>
              </div>
              <div>
                <p class="text-sm text-gray-700"><strong>Horario:</strong></p>
                <p class="text-sm text-gray-600">{{ facility.hours }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div v-if="totalPages > 1" class="flex justify-between items-center mt-6">
          <button
            @click="previousPage"
            :disabled="currentPage === 1"
            class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Anterior
          </button>

          <span class="text-gray-700">
            Página {{ currentPage }} de {{ totalPages }}
          </span>

          <button
            @click="nextPage"
            :disabled="currentPage === totalPages"
            class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Siguiente
          </button>
        </div>

        <div v-if="filteredFacilities.length === 0" class="text-center py-8">
          <p class="text-gray-500">No se encontraron instalaciones con los filtros aplicados.</p>
        </div>
      </div>
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

// Mexican States
const mexicanStates = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua',
  'Coahuila', 'Colima', 'Ciudad de México', 'Durango', 'Guanajuato', 'Guerrero', 'Hidalgo',
  'Jalisco', 'México', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla',
  'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas',
  'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
]

// Reactive data
const selectedState = ref('')
const selectedUnitType = ref('')
const searchName = ref('')
const currentPage = ref(1)
const itemsPerPage = 5

// Mock facilities data
const facilities = ref([
  // Existing facilities
  {
    id: 1,
    name: 'Hospital General de México',
    type: 'IMSS Hospital',
    address: 'Dr. Balmis 148, Doctores, Cuauhtémoc, 06720 Ciudad de México, CDMX',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 2,
    name: 'Unidad de Medicina Familiar No. 1',
    type: 'IMSS Clinic',
    address: 'Av. Insurgentes Sur 1234, Roma Norte, Cuauhtémoc, 06700 Ciudad de México, CDMX',
    state: 'Ciudad de México',
    hours: '08:00 - 20:00'
  },
  {
    id: 3,
    name: 'Hospital Regional de Guadalajara',
    type: 'IMSS Hospital',
    address: 'Av. Federalismo 100, Lafayette, Lafayette, 44100 Guadalajara, Jal.',
    state: 'Jalisco',
    hours: '24 horas'
  },
  {
    id: 4,
    name: 'Centro de Salud Rural La Paz',
    type: 'IMSS Bienestar',
    address: 'Carretera Federal 1 Km 45, La Paz, BCS',
    state: 'Baja California Sur',
    hours: '08:00 - 16:00'
  },
  {
    id: 5,
    name: 'Hospital General de Monterrey',
    type: 'IMSS Hospital',
    address: 'Av. Gonzalitos 123, Mitras Centro, Monterrey, N.L.',
    state: 'Nuevo León',
    hours: '24 horas'
  },
  // New UMAE Hospitals - Ciudad de México (Siglo XXI)
  {
    id: 6,
    name: 'UMAE Hospital de Especialidades "Dr. Bernardo Sepúlveda Gutiérrez"',
    type: 'IMSS Hospital',
    address: 'CMN Siglo XXI, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 7,
    name: 'UMAE Hospital de Oncología',
    type: 'IMSS Hospital',
    address: 'CMN Siglo XXI, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 8,
    name: 'UMAE Hospital de Cardiología "Dr. Luis Méndez"',
    type: 'IMSS Hospital',
    address: 'CMN Siglo XXI, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 9,
    name: 'UMAE Hospital de Pediatría "Dr. Silvestre Frenk Freund"',
    type: 'IMSS Hospital',
    address: 'CMN Siglo XXI, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  // Ciudad de México (La Raza)
  {
    id: 10,
    name: 'UMAE Hospital de Especialidades "Dr. Antonio Fraga Mouret"',
    type: 'IMSS Hospital',
    address: 'CMN La Raza, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 11,
    name: 'UMAE Hospital General "Dr. Gaudencio González Garza"',
    type: 'IMSS Hospital',
    address: 'CMN La Raza, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 12,
    name: 'UMAE Hospital de Gineco Obstetricia No. 3',
    type: 'IMSS Hospital',
    address: 'CMN La Raza, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 13,
    name: 'UMAE Hospital de Gineco Obstetricia No. 4 "Luis Castelazo Ayala"',
    type: 'IMSS Hospital',
    address: 'Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  {
    id: 14,
    name: 'UMAE Hospital de Traumatología "Dr. Victorio de la Fuente Narváez"',
    type: 'IMSS Hospital',
    address: 'Magdalena de las Salinas, Ciudad de México',
    state: 'Ciudad de México',
    hours: '24 horas'
  },
  // Nuevo León
  {
    id: 15,
    name: 'UMAE Hospital de Especialidades No. 25',
    type: 'IMSS Hospital',
    address: 'Monterrey, Nuevo León',
    state: 'Nuevo León',
    hours: '24 horas'
  },
  {
    id: 16,
    name: 'UMAE Hospital de Cardiología No. 34',
    type: 'IMSS Hospital',
    address: 'Monterrey, Nuevo León',
    state: 'Nuevo León',
    hours: '24 horas'
  },
  {
    id: 17,
    name: 'UMAE Hospital de Traumatología y Ortopedia No. 21',
    type: 'IMSS Hospital',
    address: 'Monterrey, Nuevo León',
    state: 'Nuevo León',
    hours: '24 horas'
  },
  {
    id: 18,
    name: 'UMAE Hospital de Gineco Obstetricia No. 23',
    type: 'IMSS Hospital',
    address: 'Monterrey, Nuevo León',
    state: 'Nuevo León',
    hours: '24 horas'
  },
  // Jalisco
  {
    id: 19,
    name: 'UMAE Hospital de Especialidades',
    type: 'IMSS Hospital',
    address: 'CMN Occidente, Guadalajara, Jalisco',
    state: 'Jalisco',
    hours: '24 horas'
  },
  {
    id: 20,
    name: 'UMAE Hospital de Pediatría',
    type: 'IMSS Hospital',
    address: 'CMN Occidente, Guadalajara, Jalisco',
    state: 'Jalisco',
    hours: '24 horas'
  },
  {
    id: 21,
    name: 'UMAE Hospital de Gineco Obstetricia',
    type: 'IMSS Hospital',
    address: 'CMN Occidente, Guadalajara, Jalisco',
    state: 'Jalisco',
    hours: '24 horas'
  },
  // Guanajuato
  {
    id: 22,
    name: 'UMAE Hospital de Especialidades No. 1',
    type: 'IMSS Hospital',
    address: 'CMN Bajío, León, Guanajuato',
    state: 'Guanajuato',
    hours: '24 horas'
  },
  {
    id: 23,
    name: 'UMAE Hospital de Gineco Pediatría No. 48',
    type: 'IMSS Hospital',
    address: 'CMN Bajío, León, Guanajuato',
    state: 'Guanajuato',
    hours: '24 horas'
  },
  // Puebla
  {
    id: 24,
    name: 'UMAE Hospital de Especialidades "San José"',
    type: 'IMSS Hospital',
    address: 'CMN "Manuel Ávila Camacho", Puebla, Puebla',
    state: 'Puebla',
    hours: '24 horas'
  },
  {
    id: 25,
    name: 'UMAE Hospital de Traumatología y Ortopedia',
    type: 'IMSS Hospital',
    address: 'CMN "Manuel Ávila Camacho", Puebla, Puebla',
    state: 'Puebla',
    hours: '24 horas'
  },
  // Veracruz
  {
    id: 26,
    name: 'UMAE Hospital de Especialidades No. 14',
    type: 'IMSS Hospital',
    address: 'CMN "Adolfo Ruiz Cortines", Veracruz, Veracruz',
    state: 'Veracruz',
    hours: '24 horas'
  },
  {
    id: 27,
    name: 'UMAE Hospital de Traumatología y Ortopedia "Lomas Verdes"',
    type: 'IMSS Hospital',
    address: 'Naucalpan, Estado de México',
    state: 'Estado de México',
    hours: '24 horas'
  },
  // Coahuila
  {
    id: 28,
    name: 'UMAE Hospital de Especialidades No. 71',
    type: 'IMSS Hospital',
    address: 'Torreón, Coahuila',
    state: 'Coahuila',
    hours: '24 horas'
  },
  // Sonora
  {
    id: 29,
    name: 'UMAE Hospital de Especialidades No. 2 "Lic. Luis Donaldo Colosio Murrieta"',
    type: 'IMSS Hospital',
    address: 'CMN Noroeste, Ciudad Obregón, Sonora',
    state: 'Sonora',
    hours: '24 horas'
  },
  // Yucatán
  {
    id: 30,
    name: 'UMAE Hospital de Especialidades "Lic. Ignacio García Téllez"',
    type: 'IMSS Hospital',
    address: 'Mérida, Yucatán',
    state: 'Yucatán',
    hours: '24 horas'
  },
  // Additional hospital
  {
    id: 31,
    name: 'Hospital General Zona 197 IMSS Texcoco',
    type: 'IMSS Clinic',
    address: 'Texcoco, Estado de México',
    state: 'Estado de México',
    hours: '24 horas'
  }
])

// Computed filtered facilities
const filteredFacilities = computed(() => {
  let filtered = facilities.value

  if (selectedState.value) {
    filtered = filtered.filter(facility => facility.state === selectedState.value)
  }

  if (selectedUnitType.value) {
    filtered = filtered.filter(facility => facility.type === selectedUnitType.value)
  }

  if (searchName.value) {
    filtered = filtered.filter(facility =>
      facility.name.toLowerCase().includes(searchName.value.toLowerCase())
    )
  }

  return filtered
})

// Computed paginated facilities
const paginatedFacilities = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredFacilities.value.slice(start, end)
})

// Computed total pages
const totalPages = computed(() => {
  return Math.ceil(filteredFacilities.value.length / itemsPerPage)
})

// Methods
const applyFilters = () => {
  // Filters are applied automatically through computed property
  console.log('Aplicando filtros:', { selectedState: selectedState.value, selectedUnitType: selectedUnitType.value, searchName: searchName.value })
}

const clearFilters = () => {
  selectedState.value = ''
  selectedUnitType.value = ''
  searchName.value = ''
  currentPage.value = 1
}

const searchByName = () => {
  // Search is applied automatically through computed property
  currentPage.value = 1 // Reset to first page when searching
  console.log('Buscando por nombre:', searchName.value)
}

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
</script>

<style scoped>
/* Additional styles if needed */
</style>