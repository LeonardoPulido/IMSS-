<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Administración de Medicamentos</h2>

    <!-- Current Time Display -->
    <div class="bg-red-50 p-4 rounded-lg mb-6">
      <div class="flex items-center justify-between">
        <div>
          <h3 class="text-lg font-semibold text-red-900">Hora Actual</h3>
          <p class="text-2xl font-bold text-red-800">{{ currentTime }}</p>
        </div>
        <div class="text-right">
          <p class="text-sm text-gray-600">Próxima administración</p>
          <p class="text-lg font-semibold text-red-900">{{ nextAdministration }}</p>
        </div>
      </div>
    </div>

    <!-- Medication Schedule Table -->
    <div class="overflow-x-auto">
      <table class="min-w-full bg-white">
        <thead class="bg-red-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Paciente
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Pabellón
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Medicamento
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Dosis
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Horario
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
          <tr v-for="medication in currentPageMedications" :key="medication.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="text-sm font-medium text-gray-900">
                {{ medication.patientName }}
              </div>
              <div class="text-sm text-gray-500">
                Habitación {{ medication.room }}
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ medication.ward }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="font-medium">{{ medication.medicationName }}</div>
              <div class="text-xs text-gray-500">{{ medication.indication }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ medication.dosage }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ medication.scheduledTime }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(medication.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ medication.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button
                v-if="medication.status === 'Pendiente'"
                @click="administerMedication(medication.id)"
                class="text-red-600 hover:text-red-900 mr-3"
              >
                Administrar
              </button>
              <button @click="viewDetails(medication)" class="text-blue-600 hover:text-blue-900">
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
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalMedications) }} de {{ totalMedications }} medicamentos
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

    <!-- Medication Details Modal -->
    <div v-if="selectedMedication" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles del Medicamento</h3>
          <div class="space-y-3">
            <div><strong>Paciente:</strong> {{ selectedMedication.patientName }}</div>
            <div><strong>Habitación:</strong> {{ selectedMedication.room }}</div>
            <div><strong>Pabellón:</strong> {{ selectedMedication.ward }}</div>
            <div><strong>Medicamento:</strong> {{ selectedMedication.medicationName }}</div>
            <div><strong>Dosis:</strong> {{ selectedMedication.dosage }}</div>
            <div><strong>Horario programado:</strong> {{ selectedMedication.scheduledTime }}</div>
            <div><strong>Indicación:</strong> {{ selectedMedication.indication }}</div>
            <div><strong>Vía de administración:</strong> {{ selectedMedication.administrationRoute }}</div>
            <div><strong>Frecuencia:</strong> {{ selectedMedication.frequency }}</div>
            <div><strong>Observaciones:</strong> {{ selectedMedication.notes }}</div>
            <div><strong>Estado:</strong> {{ selectedMedication.status }}</div>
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
const selectedMedication = ref(null)
const currentTime = ref('')
const nextAdministration = ref('')

// Update current time every minute
const updateTime = () => {
  const now = new Date()
  currentTime.value = now.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  })

  // Calculate next administration time (next hour)
  const nextHour = new Date(now)
  nextHour.setHours(nextHour.getHours() + 1, 0, 0, 0)
  nextAdministration.value = nextHour.toLocaleTimeString('es-MX', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

onMounted(() => {
  updateTime()
  setInterval(updateTime, 60000) // Update every minute
})

// Mock medication data for patients
const medications = ref([
  {
    id: 1,
    patientName: 'Juan Pérez',
    room: '201',
    ward: 'Medicina Interna A',
    medicationName: 'Enalapril',
    dosage: '10 mg',
    scheduledTime: '08:00',
    indication: 'Hipertensión arterial',
    administrationRoute: 'Oral',
    frequency: 'Cada 24 horas',
    notes: 'Tomar con el desayuno',
    status: 'Administrado'
  },
  {
    id: 2,
    patientName: 'María García',
    room: '305',
    ward: 'Cirugía General',
    medicationName: 'Morfina',
    dosage: '2 mg IV',
    scheduledTime: '09:00',
    indication: 'Dolor post-quirúrgico',
    administrationRoute: 'Intravenosa',
    frequency: 'Cada 4 horas prn',
    notes: 'Solo si dolor > 7/10',
    status: 'Pendiente'
  },
  {
    id: 3,
    patientName: 'Carlos Rodríguez',
    room: '102',
    ward: 'Pediatría',
    medicationName: 'Amoxicilina',
    dosage: '250 mg',
    scheduledTime: '10:00',
    indication: 'Infección respiratoria',
    administrationRoute: 'Oral',
    frequency: 'Cada 8 horas',
    notes: 'Suspensión pediátrica',
    status: 'Pendiente'
  },
  {
    id: 4,
    patientName: 'Ana Martínez',
    room: '401',
    ward: 'Ginecología',
    medicationName: 'Heparina',
    dosage: '5000 UI SC',
    scheduledTime: '11:00',
    indication: 'Profilaxis trombosis',
    administrationRoute: 'Subcutánea',
    frequency: 'Cada 12 horas',
    notes: 'Rotar sitios de inyección',
    status: 'Administrado'
  },
  {
    id: 5,
    patientName: 'Luis Hernández',
    room: '501',
    ward: 'Cardiología',
    medicationName: 'Aspirina',
    dosage: '100 mg',
    scheduledTime: '12:00',
    indication: 'Profilaxis cardiovascular',
    administrationRoute: 'Oral',
    frequency: 'Cada 24 horas',
    notes: 'Tomar con alimentos',
    status: 'Pendiente'
  },
  {
    id: 6,
    patientName: 'Carmen López',
    room: '203',
    ward: 'Neurología',
    medicationName: 'Levetiracetam',
    dosage: '500 mg',
    scheduledTime: '13:00',
    indication: 'Convulsiones',
    administrationRoute: 'Oral',
    frequency: 'Cada 12 horas',
    notes: 'Monitorear niveles séricos',
    status: 'Administrado'
  },
  {
    id: 7,
    patientName: 'José González',
    room: '601',
    ward: 'Oncología',
    medicationName: 'Ondansetrón',
    dosage: '8 mg IV',
    scheduledTime: '14:00',
    indication: 'Náuseas y vómito',
    administrationRoute: 'Intravenosa',
    frequency: '30 min antes de quimioterapia',
    notes: 'Administrar lentamente',
    status: 'Pendiente'
  },
  {
    id: 8,
    patientName: 'Isabel Díaz',
    room: '302',
    ward: 'Medicina Interna B',
    medicationName: 'Insulina Glargina',
    dosage: '20 UI SC',
    scheduledTime: '15:00',
    indication: 'Diabetes mellitus tipo 2',
    administrationRoute: 'Subcutánea',
    frequency: 'Cada 24 horas',
    notes: 'Aplicar en abdomen',
    status: 'Pendiente'
  },
  {
    id: 9,
    patientName: 'Miguel Morales',
    room: '403',
    ward: 'Urología',
    medicationName: 'Ciprofloxacina',
    dosage: '500 mg IV',
    scheduledTime: '16:00',
    indication: 'Infección urinaria',
    administrationRoute: 'Intravenosa',
    frequency: 'Cada 12 horas',
    notes: 'Infusión en 30 minutos',
    status: 'Administrado'
  },
  {
    id: 10,
    patientName: 'Rosa Ortiz',
    room: '104',
    ward: 'Oftalmología',
    medicationName: 'Dexametasona',
    dosage: '1 gota',
    scheduledTime: '17:00',
    indication: 'Inflamación ocular',
    administrationRoute: 'Tópica ocular',
    frequency: 'Cada 6 horas',
    notes: 'Aplicar en ojo derecho',
    status: 'Pendiente'
  }
])

const totalMedications = computed(() => medications.value.length)
const totalPages = computed(() => Math.ceil(totalMedications.value / itemsPerPage))

const currentPageMedications = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return medications.value.slice(start, end)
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
    case 'Administrado':
      return 'bg-green-100 text-green-800'
    case 'Pendiente':
      return 'bg-yellow-100 text-yellow-800'
    case 'Vencido':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const administerMedication = (medicationId) => {
  // In a real app, this would update the medication status and record administration
  const medication = medications.value.find(m => m.id === medicationId)
  if (medication) {
    medication.status = 'Administrado'
    console.log('Medicamento administrado:', medication)
  }
}

const viewDetails = (medication) => {
  selectedMedication.value = medication
}

const closeDetails = () => {
  selectedMedication.value = null
}

const goBack = () => {
  navigateTo('/nursing')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>