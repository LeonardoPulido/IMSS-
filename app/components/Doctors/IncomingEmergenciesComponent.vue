<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Emergencias Entrantes</h1>

      <!-- Emergency Rooms List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Salas de Emergencia</h2>

        <!-- Emergency List Table -->
        <div class="overflow-x-auto">
          <table class="min-w-full bg-white">
            <thead class="bg-red-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Sala Hospitalaria
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Tipo de Emergencia
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Detalles de Lesiones
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Personal Médico Atendiendo
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  En Cirugía
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="emergency in currentPageEmergencies" :key="emergency.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {{ emergency.hospitalRoom }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ emergency.emergencyType }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ emergency.injuryDetails }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ emergency.attendingStaff }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="emergency.inSurgery ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                    {{ emergency.inSurgery ? 'Sí' : 'No' }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button
                    @click="viewDetails(emergency)"
                    class="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition"
                  >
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
            Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalEmergencies) }} de {{ totalEmergencies }} emergencias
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

      <!-- Details Modal -->
      <div v-if="selectedEmergency" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
        <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
          <div class="mt-3">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles de la Emergencia</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Sala Hospitalaria</label>
                <p class="text-gray-900">{{ selectedEmergency.hospitalRoom }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Tipo de Emergencia</label>
                <p class="text-gray-900">{{ selectedEmergency.emergencyType }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-bold mb-2">Detalles de Lesiones</label>
                <p class="text-gray-900">{{ selectedEmergency.injuryDetails }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Personal Médico Atendiendo</label>
                <p class="text-gray-900">{{ selectedEmergency.attendingStaff }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">En Cirugía</label>
                <p class="text-gray-900">{{ selectedEmergency.inSurgery ? 'Sí' : 'No' }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-bold mb-2">¿Requiere Asistencia Médica?</label>
                <p :class="selectedEmergency.needsMedicalAssistance ? 'text-red-600 font-semibold' : 'text-green-600'" class="text-lg">
                  {{ selectedEmergency.needsMedicalAssistance ? 'SÍ - Requiere asistencia inmediata' : 'NO - Estable' }}
                </p>
              </div>
            </div>
            <div class="flex justify-end mt-6">
              <button @click="closeDetails" class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">
                Cerrar
              </button>
            </div>
          </div>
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
const selectedEmergency = ref(null)

// Sample emergency data
const emergencies = ref([
  { id: 1, hospitalRoom: 'Sala 101', emergencyType: 'Accidente de tránsito', injuryDetails: 'Fractura múltiple en pierna derecha, contusiones', attendingStaff: 'Dr. Carlos Mendoza, Enfermera Ana López', inSurgery: true, needsMedicalAssistance: true },
  { id: 2, hospitalRoom: 'Sala 102', emergencyType: 'Infarto agudo', injuryDetails: 'Dolor en pecho intenso, dificultad respiratoria', attendingStaff: 'Dra. María González, Enfermero Roberto Díaz', inSurgery: false, needsMedicalAssistance: true },
  { id: 3, hospitalRoom: 'Sala 103', emergencyType: 'Intoxicación', injuryDetails: 'Ingestión de sustancias químicas, vómitos persistentes', attendingStaff: 'Dr. Luis Ramírez, Enfermera Carmen Torres', inSurgery: false, needsMedicalAssistance: true },
  { id: 4, hospitalRoom: 'Sala 104', emergencyType: 'Herida por arma blanca', injuryDetails: 'Corte profundo en abdomen, pérdida de sangre', attendingStaff: 'Dra. Patricia Flores, Enfermero Miguel Sánchez', inSurgery: true, needsMedicalAssistance: true },
  { id: 5, hospitalRoom: 'Sala 105', emergencyType: 'Ataque epiléptico', injuryDetails: 'Convulsiones, pérdida de conciencia temporal', attendingStaff: 'Dr. Antonio Jiménez, Enfermera Rosa Morales', inSurgery: false, needsMedicalAssistance: false },
  { id: 6, hospitalRoom: 'Sala 106', emergencyType: 'Quemadura grave', injuryDetails: 'Quemadura de segundo grado en brazo izquierdo', attendingStaff: 'Dra. Isabel Ruiz, Enfermero Francisco Vega', inSurgery: false, needsMedicalAssistance: true },
  { id: 7, hospitalRoom: 'Sala 107', emergencyType: 'Caída desde altura', injuryDetails: 'Posible fractura de columna vertebral', attendingStaff: 'Dr. Javier Ortega, Enfermera Dolores Castro', inSurgery: false, needsMedicalAssistance: true },
  { id: 8, hospitalRoom: 'Sala 108', emergencyType: 'Atragantamiento', injuryDetails: 'Dificultad para respirar, cianosis', attendingStaff: 'Dra. Elena Navarro, Enfermero Sergio Gil', inSurgery: false, needsMedicalAssistance: true },
  { id: 9, hospitalRoom: 'Sala 109', emergencyType: 'Sobredosis', injuryDetails: 'Pérdida de conciencia, respiración irregular', attendingStaff: 'Dr. Rafael Delgado, Enfermera Pilar Moreno', inSurgery: false, needsMedicalAssistance: true },
  { id: 10, hospitalRoom: 'Sala 110', emergencyType: 'Hemorragia interna', injuryDetails: 'Dolor abdominal intenso, hipotensión', attendingStaff: 'Dra. Cristina Ramos, Enfermero Ángel Soto', inSurgery: true, needsMedicalAssistance: true },
  { id: 11, hospitalRoom: 'Sala 111', emergencyType: 'Asma aguda', injuryDetails: 'Dificultad respiratoria severa', attendingStaff: 'Dr. Manuel Herrera, Enfermera Beatriz León', inSurgery: false, needsMedicalAssistance: false },
  { id: 12, hospitalRoom: 'Sala 112', emergencyType: 'Traumatismo craneoencefálico', injuryDetails: 'Golpe en cabeza, posible conmoción cerebral', attendingStaff: 'Dra. Silvia Peña, Enfermero Diego Medina', inSurgery: false, needsMedicalAssistance: true },
  { id: 13, hospitalRoom: 'Sala 113', emergencyType: 'Apendicitis', injuryDetails: 'Dolor en fosa ilíaca derecha, fiebre', attendingStaff: 'Dr. Fernando Guerrero, Enfermera Alicia Blanco', inSurgery: true, needsMedicalAssistance: true },
  { id: 14, hospitalRoom: 'Sala 114', emergencyType: 'Paro cardíaco', injuryDetails: 'Pérdida de pulso, inconsciencia', attendingStaff: 'Dra. Teresa Rubio, Enfermero Marcos Aguilar', inSurgery: false, needsMedicalAssistance: true },
  { id: 15, hospitalRoom: 'Sala 115', emergencyType: 'Deshidratación severa', injuryDetails: 'Vómitos intensos, debilidad extrema', attendingStaff: 'Dr. Hugo Salinas, Enfermera Laura Mendoza', inSurgery: false, needsMedicalAssistance: false },
  { id: 16, hospitalRoom: 'Sala 116', emergencyType: 'Hipoglucemia', injuryDetails: 'Sudoración profusa, confusión', attendingStaff: 'Dra. Nora Castillo, Enfermero Pablo Reyes', inSurgery: false, needsMedicalAssistance: false },
  { id: 17, hospitalRoom: 'Sala 117', emergencyType: 'Luxación de hombro', injuryDetails: 'Dolor intenso en hombro derecho, inmovilidad', attendingStaff: 'Dr. Vicente Luna, Enfermera Susana Flores', inSurgery: false, needsMedicalAssistance: false },
  { id: 18, hospitalRoom: 'Sala 118', emergencyType: 'Reacción alérgica', injuryDetails: 'Hinchazón facial, dificultad respiratoria', attendingStaff: 'Dra. Gabriela Cortés, Enfermero Eduardo Vargas', inSurgery: false, needsMedicalAssistance: true },
  { id: 19, hospitalRoom: 'Sala 119', emergencyType: 'Golpe de calor', injuryDetails: 'Temperatura corporal elevada, deshidratación', attendingStaff: 'Dr. Omar Silva, Enfermera Marina Torres', inSurgery: false, needsMedicalAssistance: false },
  { id: 20, hospitalRoom: 'Sala 120', emergencyType: 'Intento de suicidio', injuryDetails: 'Cortes en muñecas, pérdida de sangre', attendingStaff: 'Dra. Regina Muñoz, Enfermero Héctor Díaz', inSurgery: false, needsMedicalAssistance: true }
])

const totalEmergencies = computed(() => emergencies.value.length)
const totalPages = computed(() => Math.ceil(totalEmergencies.value / itemsPerPage))

const currentPageEmergencies = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return emergencies.value.slice(start, end)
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

const viewDetails = (emergency) => {
  selectedEmergency.value = emergency
}

const closeDetails = () => {
  selectedEmergency.value = null
}

const returnToDoctorPanel = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>