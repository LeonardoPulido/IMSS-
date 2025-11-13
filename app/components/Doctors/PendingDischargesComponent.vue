<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Altas Médicas Pendientes</h1>

      <!-- Pending Discharges List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Pacientes Estables para Alta Médica</h2>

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
                  Pabellón
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Días Hospitalizado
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
                  {{ patient.ward }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.daysHospitalized }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Estable
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900 space-x-2">
                  <button
                    @click="viewDetails(patient)"
                    class="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition"
                  >
                    Ver Detalles
                  </button>
                  <button
                    @click="dischargePatient(patient.id)"
                    class="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition"
                  >
                    Dar Alta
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

      <!-- Details Modal -->
      <div v-if="selectedPatient" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
        <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
          <div class="mt-3">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles del Paciente: {{ selectedPatient.firstName }} {{ selectedPatient.lastName }}</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Pabellón</label>
                <p class="text-gray-900">{{ selectedPatient.ward }}</p>
              </div>
              <div>
                <label class="block text-gray-700 text-sm font-bold mb-2">Días Hospitalizado</label>
                <p class="text-gray-900">{{ selectedPatient.daysHospitalized }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-bold mb-2">Tratamiento por el que fue Hospitalizado</label>
                <p class="text-gray-900">{{ selectedPatient.admissionReason }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-bold mb-2">Tratamiento Recibido</label>
                <p class="text-gray-900">{{ selectedPatient.treatmentGiven }}</p>
              </div>
              <div class="md:col-span-2">
                <label class="block text-gray-700 text-sm font-bold mb-2">Observaciones Finales</label>
                <p class="text-gray-900">{{ selectedPatient.finalObservations }}</p>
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
const selectedPatient = ref(null)

// Sample data for stable patients ready for discharge
const patients = ref([
  { id: 1, firstName: 'Juan', lastName: 'Pérez', ward: 'Medicina Interna A', daysHospitalized: 7, admissionReason: 'Neumonía bacteriana', treatmentGiven: 'Antibióticos intravenosos, oxigenoterapia, fisioterapia respiratoria', finalObservations: 'Paciente estable, sin fiebre, radiografía de tórax normal' },
  { id: 2, firstName: 'María', lastName: 'García', ward: 'Cirugía General', daysHospitalized: 5, admissionReason: 'Apendicitis aguda', treatmentGiven: 'Apendicectomía laparoscópica, antibióticos profilácticos', finalObservations: 'Herida quirúrgica cicatrizando bien, sin complicaciones' },
  { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', ward: 'Cardiología', daysHospitalized: 4, admissionReason: 'Angina inestable', treatmentGiven: 'Medicamentos antianginosos, angiografía coronaria, colocación de stent', finalObservations: 'Signos vitales estables, sin dolor torácico' },
  { id: 4, firstName: 'Ana', lastName: 'Martínez', ward: 'Ginecología', daysHospitalized: 3, admissionReason: 'Cesárea programada', treatmentGiven: 'Cesárea, analgesia epidural, antibióticos profilácticos', finalObservations: 'Madre y recién nacido en buen estado' },
  { id: 5, firstName: 'Luis', lastName: 'Hernández', ward: 'Traumatología', daysHospitalized: 6, admissionReason: 'Fractura de fémur', treatmentGiven: 'Reducción cerrada y fijación interna, analgesia, fisioterapia', finalObservations: 'Movilización con andador, consolidación ósea en proceso' },
  { id: 6, firstName: 'Carmen', lastName: 'López', ward: 'Neurología', daysHospitalized: 8, admissionReason: 'Accidente cerebrovascular isquémico', treatmentGiven: 'Trombolisis intravenosa, anticoagulantes, rehabilitación neurológica', finalObservations: 'Déficit neurológico mínimo, recuperación funcional buena' },
  { id: 7, firstName: 'José', lastName: 'González', ward: 'Urología', daysHospitalized: 4, admissionReason: 'Litotricia renal', treatmentGiven: 'Litotricia extracorpórea por ondas de choque, analgesia', finalObservations: 'Expulsión de fragmentos calculosos, sin dolor' },
  { id: 8, firstName: 'Rosa', lastName: 'Morales', ward: 'Endocrinología', daysHospitalized: 5, admissionReason: 'Cetoacidosis diabética', treatmentGiven: 'Insulina intravenosa, fluidoterapia, corrección electrolítica', finalObservations: 'Glucemia controlada, educación diabetológica completada' },
  { id: 9, firstName: 'Miguel', lastName: 'Ramírez', ward: 'Gastroenterología', daysHospitalized: 3, admissionReason: 'Colecistitis aguda', treatmentGiven: 'Colecistectomía laparoscópica, antibióticos', finalObservations: 'Recuperación postoperatoria satisfactoria' },
  { id: 10, firstName: 'Elena', lastName: 'Torres', ward: 'Nefrología', daysHospitalized: 10, admissionReason: 'Insuficiencia renal aguda', treatmentGiven: 'Hemodiálisis, tratamiento de causa subyacente', finalObservations: 'Función renal recuperada, sin necesidad de diálisis' },
  { id: 11, firstName: 'Francisco', lastName: 'Flores', ward: 'Oncología', daysHospitalized: 12, admissionReason: 'Quimioterapia programada', treatmentGiven: 'Ciclo de quimioterapia, soporte antiemético, hidratación', finalObservations: 'Tratamiento completado, tolerancia buena' },
  { id: 12, firstName: 'Patricia', lastName: 'Rivera', ward: 'Psiquiatría', daysHospitalized: 14, admissionReason: 'Episodio depresivo mayor', treatmentGiven: 'Antidepresivos, psicoterapia, estabilización', finalObservations: 'Mejoría significativa del estado de ánimo' },
  { id: 13, firstName: 'Manuel', lastName: 'Gutiérrez', ward: 'Dermatología', daysHospitalized: 2, admissionReason: 'Celulitis extensa', treatmentGiven: 'Antibióticos intravenosos, curas locales', finalObservations: 'Infección resuelta, piel cicatrizando' },
  { id: 14, firstName: 'Dolores', lastName: 'Sánchez', ward: 'Oftalmología', daysHospitalized: 1, admissionReason: 'Cirugía de catarata', treatmentGiven: 'Facectomía con implante de lente intraocular', finalObservations: 'Recuperación visual satisfactoria' },
  { id: 15, firstName: 'Jesús', lastName: 'Ruiz', ward: 'Otorrinolaringología', daysHospitalized: 3, admissionReason: 'Sinusitis complicada', treatmentGiven: 'Antibióticos, descongestivos, irrigación nasal', finalObservations: 'Resolución completa de la infección' }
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

const viewDetails = (patient) => {
  selectedPatient.value = patient
}

const closeDetails = () => {
  selectedPatient.value = null
}

const dischargePatient = (patientId) => {
  // Remove the patient from the list when discharged
  const index = patients.value.findIndex(p => p.id === patientId)
  if (index > -1) {
    patients.value.splice(index, 1)
  }
}

const returnToDoctorPanel = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>