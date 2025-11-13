<template>
  <div class="min-h-screen flex flex-col">
    <ImssHeader />
    <main class="flex-1 bg-gray-50 py-16">
      <div class="container mx-auto px-4">
        <h1 class="text-3xl font-bold text-red-900 mb-8">Pre-Selección Hospitalaria</h1>
        <p class="text-gray-700 mb-4">
          Selecciona un hospital para continuar con el registro.
        </p>
        <div class="bg-white rounded-lg shadow-md p-6">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Buscar hospital..."
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
          >
          <div class="max-h-64 overflow-y-auto">
            <div
              v-for="hospital in filteredHospitals"
              :key="hospital.id"
              class="bg-gray-50 p-3 rounded-lg shadow-sm mb-2 flex justify-between items-center"
            >
              <div>
                <h5 class="font-semibold">{{ hospital.name }}</h5>
                <p class="text-sm text-gray-600">{{ hospital.location }}</p>
              </div>
              <button
                @click="selectHospital(hospital)"
                class="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition text-sm"
              >
                Seleccionar
              </button>
            </div>
          </div>
          <NuxtLink to="/procedures" class="text-red-600 hover:text-red-800 font-medium mt-4 inline-block">
            Regresar a Procedimientos
          </NuxtLink>
        </div>

        <!-- Modal -->
        <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div class="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
            <h3 class="text-lg font-semibold mb-4">Crear Cuenta Requerida</h3>
            <p class="text-gray-700 mb-4">
              Para registrarte en el hospital seleccionado, necesitas crear una cuenta con el IMSS.
            </p>
            <div class="flex gap-4">
              <NuxtLink to="/register" class="bg-red-800 text-white px-4 py-2 rounded-lg hover:bg-red-900 transition">
                Crear Cuenta
              </NuxtLink>
              <button @click="closeModal" class="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition">
                Cancelar
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

const searchQuery = ref('')
const showModal = ref(false)

const hospitals = ref([
  { id: 1, name: 'Hospital General de México', location: 'Centro Histórico, CDMX' },
  { id: 2, name: 'Hospital Juárez de México', location: 'Centro, CDMX' },
  { id: 3, name: 'Hospital de la Mujer', location: 'Polanco, CDMX' },
  { id: 4, name: 'Hospital Infantil de México', location: 'Coyoacán, CDMX' },
  { id: 5, name: 'Hospital de Especialidades', location: 'Tlalpan, CDMX' },
  { id: 6, name: 'Hospital Regional de Guadalajara', location: 'Guadalajara, Jalisco' },
  { id: 7, name: 'Hospital Civil de Guadalajara', location: 'Guadalajara, Jalisco' },
  { id: 8, name: 'Hospital Universitario de Monterrey', location: 'Monterrey, Nuevo León' },
  { id: 9, name: 'Hospital Ángeles Puebla', location: 'Puebla, Puebla' },
  { id: 10, name: 'Hospital Star Médica Mérida', location: 'Mérida, Yucatán' }
])

const filteredHospitals = computed(() => {
  if (!searchQuery.value) return hospitals.value
  return hospitals.value.filter(hospital =>
    hospital.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
    hospital.location.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const selectHospital = (hospital) => {
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
}
</script>

<style scoped>
/* Additional styles if needed */
</style>