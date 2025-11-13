<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Citas con Especialistas</h1>

      <!-- Specialist Appointments List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Pacientes con Citas Especializadas</h2>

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
                  Síntomas
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Área de Especialidad
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Último Tratamiento
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Hora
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
                  {{ patient.symptoms }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.specialtyArea }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.lastTreatment }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ patient.time }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button
                    @click="markAsAttended(patient.id)"
                    class="bg-green-600 text-white px-3 py-1 rounded text-xs hover:bg-green-700 transition"
                  >
                    Atendido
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
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'

const itemsPerPage = 5
const currentPage = ref(1)

// Sample data for 30 patients
const specialistPatients = ref([
  { id: 1, firstName: 'Juan', lastName: 'Pérez', symptoms: 'Dolor en el pecho', specialtyArea: 'Cardiología', lastTreatment: 'Medicamentos antihipertensivos', time: '09:00 AM' },
  { id: 2, firstName: 'María', lastName: 'García', symptoms: 'Problemas respiratorios', specialtyArea: 'Neumología', lastTreatment: 'Broncodilatadores', time: '09:30 AM' },
  { id: 3, firstName: 'Carlos', lastName: 'Rodríguez', symptoms: 'Dolor articular', specialtyArea: 'Reumatología', lastTreatment: 'Antiinflamatorios', time: '10:00 AM' },
  { id: 4, firstName: 'Ana', lastName: 'Martínez', symptoms: 'Problemas de piel', specialtyArea: 'Dermatología', lastTreatment: 'Corticoides tópicos', time: '10:30 AM' },
  { id: 5, firstName: 'Luis', lastName: 'Hernández', symptoms: 'Problemas renales', specialtyArea: 'Nefrología', lastTreatment: 'Diálisis', time: '11:00 AM' },
  { id: 6, firstName: 'Carmen', lastName: 'López', symptoms: 'Problemas endocrinos', specialtyArea: 'Endocrinología', lastTreatment: 'Insulina', time: '11:30 AM' },
  { id: 7, firstName: 'José', lastName: 'González', symptoms: 'Problemas neurológicos', specialtyArea: 'Neurología', lastTreatment: 'Antiepilépticos', time: '12:00 PM' },
  { id: 8, firstName: 'Rosa', lastName: 'Morales', symptoms: 'Problemas oftalmológicos', specialtyArea: 'Oftalmología', lastTreatment: 'Gotas para los ojos', time: '12:30 PM' },
  { id: 9, firstName: 'Miguel', lastName: 'Ramírez', symptoms: 'Problemas urológicos', specialtyArea: 'Urología', lastTreatment: 'Antibióticos', time: '01:00 PM' },
  { id: 10, firstName: 'Elena', lastName: 'Torres', symptoms: 'Problemas ginecológicos', specialtyArea: 'Ginecología', lastTreatment: 'Hormonoterapia', time: '01:30 PM' },
  { id: 11, firstName: 'Francisco', lastName: 'Flores', symptoms: 'Problemas psiquiátricos', specialtyArea: 'Psiquiatría', lastTreatment: 'Antidepresivos', time: '02:00 PM' },
  { id: 12, firstName: 'Patricia', lastName: 'Rivera', symptoms: 'Problemas traumatológicos', specialtyArea: 'Traumatología', lastTreatment: 'Fisioterapia', time: '02:30 PM' },
  { id: 13, firstName: 'Antonio', lastName: 'Gómez', symptoms: 'Problemas oncológicos', specialtyArea: 'Oncología', lastTreatment: 'Quimioterapia', time: '03:00 PM' },
  { id: 14, firstName: 'Isabel', lastName: 'Díaz', symptoms: 'Problemas infecciosos', specialtyArea: 'Infectología', lastTreatment: 'Antibióticos intravenosos', time: '03:30 PM' },
  { id: 15, firstName: 'Manuel', lastName: 'Sánchez', symptoms: 'Problemas hematológicos', specialtyArea: 'Hematología', lastTreatment: 'Transfusión de sangre', time: '04:00 PM' },
  { id: 16, firstName: 'Teresa', lastName: 'Jiménez', symptoms: 'Problemas gastroenterológicos', specialtyArea: 'Gastroenterología', lastTreatment: 'Antiácidos', time: '04:30 PM' },
  { id: 17, firstName: 'Jesús', lastName: 'Ruiz', symptoms: 'Problemas otorrinolaringológicos', specialtyArea: 'Otorrinolaringología', lastTreatment: 'Cirugía nasal', time: '05:00 PM' },
  { id: 18, firstName: 'Dolores', lastName: 'Fernández', symptoms: 'Problemas pediátricos', specialtyArea: 'Pediatría', lastTreatment: 'Vacunas', time: '05:30 PM' },
  { id: 19, firstName: 'Rafael', lastName: 'Moreno', symptoms: 'Problemas odontológicos', specialtyArea: 'Odontología', lastTreatment: 'Extracción dental', time: '06:00 PM' },
  { id: 20, firstName: 'Lucía', lastName: 'Álvarez', symptoms: 'Problemas geriátricos', specialtyArea: 'Geriatría', lastTreatment: 'Medicamentos para la memoria', time: '06:30 PM' },
  { id: 21, firstName: 'Pedro', lastName: 'Romero', symptoms: 'Problemas vasculares', specialtyArea: 'Cirugía Vascular', lastTreatment: 'Angioplastia', time: '07:00 PM' },
  { id: 22, firstName: 'Sofia', lastName: 'Navarro', symptoms: 'Problemas plásticos', specialtyArea: 'Cirugía Plástica', lastTreatment: 'Cirugía reconstructiva', time: '07:30 PM' },
  { id: 23, firstName: 'Ángel', lastName: 'Vargas', symptoms: 'Problemas de medicina interna', specialtyArea: 'Medicina Interna', lastTreatment: 'Tratamiento multidisciplinario', time: '08:00 PM' },
  { id: 24, firstName: 'Cristina', lastName: 'Castro', symptoms: 'Problemas de medicina familiar', specialtyArea: 'Medicina Familiar', lastTreatment: 'Seguimiento crónico', time: '08:30 PM' },
  { id: 25, firstName: 'Javier', lastName: 'Ortiz', symptoms: 'Problemas de medicina del deporte', specialtyArea: 'Medicina del Deporte', lastTreatment: 'Rehabilitación deportiva', time: '09:00 PM' },
  { id: 26, firstName: 'Beatriz', lastName: 'Delgado', symptoms: 'Problemas de medicina nuclear', specialtyArea: 'Medicina Nuclear', lastTreatment: 'Estudios isotópicos', time: '09:30 PM' },
  { id: 27, firstName: 'Fernando', lastName: 'Ramos', symptoms: 'Problemas anestésicos', specialtyArea: 'Anestesiología', lastTreatment: 'Anestesia general', time: '10:00 PM' },
  { id: 28, firstName: 'Pilar', lastName: 'Gil', symptoms: 'Problemas radiológicos', specialtyArea: 'Radiología', lastTreatment: 'Tomografía computarizada', time: '10:30 PM' },
  { id: 29, firstName: 'Sergio', lastName: 'Vega', symptoms: 'Problemas de cirugía general', specialtyArea: 'Cirugía General', lastTreatment: 'Apéndice removido', time: '11:00 PM' },
  { id: 30, firstName: 'Alicia', lastName: 'Serrano', symptoms: 'Problemas de cirugía cardíaca', specialtyArea: 'Cirugía Cardíaca', lastTreatment: 'Bypass coronario', time: '11:30 PM' }
])

const totalPatients = computed(() => specialistPatients.value.length)
const totalPages = computed(() => Math.ceil(totalPatients.value / itemsPerPage))

const currentPagePatients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return specialistPatients.value.slice(start, end)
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

const markAsAttended = (patientId) => {
  const patient = specialistPatients.value.find(p => p.id === patientId)
  if (patient) {
    // Remove the patient from the list when marked as attended
    const index = specialistPatients.value.findIndex(p => p.id === patientId)
    if (index > -1) {
      specialistPatients.value.splice(index, 1)
    }
  }
}

const returnToDoctorPanel = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>