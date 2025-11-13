<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <h1 class="text-3xl font-bold text-red-900 mb-8">Horarios Médicos</h1>

      <!-- Medical Schedule List -->
      <div class="bg-white rounded-lg shadow-md p-6">
        <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Médicos y sus Horarios</h2>

        <!-- Doctor List Table -->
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
                  Estado
                </th>
                <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
                  Acción
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="doctor in currentPageDoctors" :key="doctor.id" class="hover:bg-gray-50">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {{ doctor.firstName }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ doctor.lastName }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {{ doctor.department }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span :class="getStatusClass(doctor.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                    {{ doctor.status }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  <button
                    @click="viewSchedule(doctor)"
                    class="bg-blue-600 text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition"
                  >
                    Ver Horario
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Pagination -->
        <div class="flex items-center justify-between mt-6">
          <div class="text-sm text-gray-700">
            Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalDoctors) }} de {{ totalDoctors }} médicos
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

      <!-- Schedule Details Modal -->
      <div v-if="selectedDoctor" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeSchedule">
        <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
          <div class="mt-3">
            <h3 class="text-lg font-medium text-gray-900 mb-4">Horario de {{ selectedDoctor.firstName }} {{ selectedDoctor.lastName }}</h3>
            <div class="space-y-4">
              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Horarios de Trabajo</h4>
                <div class="bg-gray-50 p-4 rounded">
                  <div v-for="schedule in selectedDoctor.schedule" :key="schedule.day" class="flex justify-between items-center py-1">
                    <span class="font-medium">{{ schedule.day }}:</span>
                    <span>{{ schedule.hours }}</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 class="font-semibold text-gray-800 mb-2">Información Adicional</h4>
                <div class="bg-gray-50 p-4 rounded space-y-2">
                  <p><span class="font-medium">Departamento:</span> {{ selectedDoctor.department }}</p>
                  <p><span class="font-medium">Especialidad:</span> {{ selectedDoctor.specialty }}</p>
                  <p><span class="font-medium">Teléfono:</span> {{ selectedDoctor.phone }}</p>
                  <p><span class="font-medium">Correo:</span> {{ selectedDoctor.email }}</p>
                </div>
              </div>
            </div>
            <div class="flex justify-end mt-6">
              <button @click="closeSchedule" class="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 transition">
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
const selectedDoctor = ref(null)

// Sample doctor data with schedules
const doctors = ref([
  {
    id: 1,
    firstName: 'María',
    lastName: 'López',
    department: 'Medicina Interna',
    specialty: 'Cardiología',
    phone: '+52 55 1234 5678',
    email: 'maria.lopez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Guardia 24h' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 2,
    firstName: 'Carlos',
    lastName: 'Rodríguez',
    department: 'Cirugía General',
    specialty: 'Cirugía Laparoscópica',
    phone: '+52 55 1234 5679',
    email: 'carlos.rodriguez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: '07:00 - 15:00' },
      { day: 'Jueves', hours: 'Cirugías programadas' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Guardia 12h' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 3,
    firstName: 'Ana',
    lastName: 'Martínez',
    department: 'Pediatría',
    specialty: 'Neonatología',
    phone: '+52 55 1234 5680',
    email: 'ana.martinez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Guardia pediátrica' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 4,
    firstName: 'Luis',
    lastName: 'Hernández',
    department: 'Traumatología',
    specialty: 'Cirugía Ortopédica',
    phone: '+52 55 1234 5681',
    email: 'luis.hernandez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '06:00 - 14:00' },
      { day: 'Martes', hours: '06:00 - 14:00' },
      { day: 'Miércoles', hours: 'Cirugías de urgencia' },
      { day: 'Jueves', hours: '06:00 - 14:00' },
      { day: 'Viernes', hours: '06:00 - 12:00' },
      { day: 'Sábado', hours: 'Guardia 24h' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 5,
    firstName: 'Carmen',
    lastName: 'García',
    department: 'Ginecología',
    specialty: 'Obstetricia',
    phone: '+52 55 1234 5682',
    email: 'carmen.garcia@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: 'Partos programados' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Guardia obstétrica' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 6,
    firstName: 'José',
    lastName: 'Morales',
    department: 'Medicina Familiar',
    specialty: 'Medicina Preventiva',
    phone: '+52 55 1234 5683',
    email: 'jose.morales@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Consultas ambulatorias' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 7,
    firstName: 'Patricia',
    lastName: 'Torres',
    department: 'Psiquiatría',
    specialty: 'Psicoterapia',
    phone: '+52 55 1234 5684',
    email: 'patricia.torres@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '09:00 - 17:00' },
      { day: 'Martes', hours: '09:00 - 17:00' },
      { day: 'Miércoles', hours: '09:00 - 17:00' },
      { day: 'Jueves', hours: '09:00 - 17:00' },
      { day: 'Viernes', hours: '09:00 - 15:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 8,
    firstName: 'Miguel',
    lastName: 'Ramírez',
    department: 'Radiología',
    specialty: 'Diagnóstico por Imagen',
    phone: '+52 55 1234 5685',
    email: 'miguel.ramirez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: '07:00 - 15:00' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Guardia radiológica' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 9,
    firstName: 'Rosa',
    lastName: 'Fernández',
    department: 'Neurología',
    specialty: 'Epilepsia',
    phone: '+52 55 1234 5686',
    email: 'rosa.fernandez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: 'Consultas especializadas' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 10,
    firstName: 'Antonio',
    lastName: 'Jiménez',
    department: 'Oftalmología',
    specialty: 'Retina',
    phone: '+52 55 1234 5687',
    email: 'antonio.jimenez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: 'Cirugías oftalmológicas' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 11,
    firstName: 'Isabel',
    lastName: 'Ruiz',
    department: 'Dermatología',
    specialty: 'Cirugía Dermatológica',
    phone: '+52 55 1234 5688',
    email: 'isabel.ruiz@imss.gob.mx',
    status: 'Fuera de servicio',
    schedule: [
      { day: 'Lunes', hours: 'Descanso por licencia' },
      { day: 'Martes', hours: 'Descanso por licencia' },
      { day: 'Miércoles', hours: 'Descanso por licencia' },
      { day: 'Jueves', hours: 'Descanso por licencia' },
      { day: 'Viernes', hours: 'Descanso por licencia' },
      { day: 'Sábado', hours: 'Descanso por licencia' },
      { day: 'Domingo', hours: 'Descanso por licencia' }
    ]
  },
  {
    id: 12,
    firstName: 'Francisco',
    lastName: 'Díaz',
    department: 'Urología',
    specialty: 'Urología Oncológica',
    phone: '+52 55 1234 5689',
    email: 'francisco.diaz@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '06:00 - 14:00' },
      { day: 'Martes', hours: '06:00 - 14:00' },
      { day: 'Miércoles', hours: 'Cirugías urológicas' },
      { day: 'Jueves', hours: '06:00 - 14:00' },
      { day: 'Viernes', hours: '06:00 - 12:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 13,
    firstName: 'Teresa',
    lastName: 'Moreno',
    department: 'Endocrinología',
    specialty: 'Diabetes',
    phone: '+52 55 1234 5690',
    email: 'teresa.moreno@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 14,
    firstName: 'Jesús',
    lastName: 'Álvarez',
    department: 'Nefrología',
    specialty: 'Hemodiálisis',
    phone: '+52 55 1234 5691',
    email: 'jesus.alvarez@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: '07:00 - 15:00' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Guardia nefrológica' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 15,
    firstName: 'Dolores',
    lastName: 'Romero',
    department: 'Reumatología',
    specialty: 'Artritis Reumatoide',
    phone: '+52 55 1234 5692',
    email: 'dolores.romero@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '09:00 - 17:00' },
      { day: 'Martes', hours: '09:00 - 17:00' },
      { day: 'Miércoles', hours: '09:00 - 17:00' },
      { day: 'Jueves', hours: '09:00 - 17:00' },
      { day: 'Viernes', hours: '09:00 - 15:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 16,
    firstName: 'Rafael',
    lastName: 'Navarro',
    department: 'Hematología',
    specialty: 'Trasplante de Médula',
    phone: '+52 55 1234 5693',
    email: 'rafael.navarro@imss.gob.mx',
    status: 'Fuera de servicio',
    schedule: [
      { day: 'Lunes', hours: 'Descanso médico' },
      { day: 'Martes', hours: 'Descanso médico' },
      { day: 'Miércoles', hours: 'Descanso médico' },
      { day: 'Jueves', hours: 'Descanso médico' },
      { day: 'Viernes', hours: 'Descanso médico' },
      { day: 'Sábado', hours: 'Descanso médico' },
      { day: 'Domingo', hours: 'Descanso médico' }
    ]
  },
  {
    id: 17,
    firstName: 'Lucía',
    lastName: 'Vargas',
    department: 'Infectología',
    specialty: 'VIH/SIDA',
    phone: '+52 55 1234 5694',
    email: 'lucia.vargas@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 18,
    firstName: 'Pedro',
    lastName: 'Castro',
    department: 'Cirugía Plástica',
    specialty: 'Reconstructiva',
    phone: '+52 55 1234 5695',
    email: 'pedro.castro@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: 'Cirugías programadas' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 19,
    firstName: 'Beatriz',
    lastName: 'Ortiz',
    department: 'Medicina del Deporte',
    specialty: 'Lesiones Deportivas',
    phone: '+52 55 1234 5696',
    email: 'beatriz.ortiz@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '06:00 - 14:00' },
      { day: 'Martes', hours: '06:00 - 14:00' },
      { day: 'Miércoles', hours: '06:00 - 14:00' },
      { day: 'Jueves', hours: '06:00 - 14:00' },
      { day: 'Viernes', hours: '06:00 - 12:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 20,
    firstName: 'Ángel',
    lastName: 'Delgado',
    department: 'Geriatría',
    specialty: 'Cuidado del Anciano',
    phone: '+52 55 1234 5697',
    email: 'angel.delgado@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 21,
    firstName: 'Mercedes',
    lastName: 'Gil',
    department: 'Anestesiología',
    specialty: 'Anestesia General',
    phone: '+52 55 1234 5698',
    email: 'mercedes.gil@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '06:00 - 14:00' },
      { day: 'Martes', hours: '06:00 - 14:00' },
      { day: 'Miércoles', hours: '06:00 - 14:00' },
      { day: 'Jueves', hours: '06:00 - 14:00' },
      { day: 'Viernes', hours: '06:00 - 12:00' },
      { day: 'Sábado', hours: 'Guardia anestésica' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 22,
    firstName: 'Fernando',
    lastName: 'Ramos',
    department: 'Medicina Nuclear',
    specialty: 'Diagnóstico Nuclear',
    phone: '+52 55 1234 5699',
    email: 'fernando.ramos@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: '07:00 - 15:00' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 23,
    firstName: 'Silvia',
    lastName: 'Serrano',
    department: 'Cirugía Vascular',
    specialty: 'Endovascular',
    phone: '+52 55 1234 5700',
    email: 'silvia.serrano@imss.gob.mx',
    status: 'Fuera de servicio',
    schedule: [
      { day: 'Lunes', hours: 'Licencia maternal' },
      { day: 'Martes', hours: 'Licencia maternal' },
      { day: 'Miércoles', hours: 'Licencia maternal' },
      { day: 'Jueves', hours: 'Licencia maternal' },
      { day: 'Viernes', hours: 'Licencia maternal' },
      { day: 'Sábado', hours: 'Licencia maternal' },
      { day: 'Domingo', hours: 'Licencia maternal' }
    ]
  },
  {
    id: 24,
    firstName: 'Roberto',
    lastName: 'Vega',
    department: 'Otorrinolaringología',
    specialty: 'Cirugía Otológica',
    phone: '+52 55 1234 5701',
    email: 'roberto.vega@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: 'Cirugías programadas' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 25,
    firstName: 'Cristina',
    lastName: 'Mendoza',
    department: 'Cirugía Oncológica',
    specialty: 'Mama',
    phone: '+52 55 1234 5702',
    email: 'cristina.mendoza@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '06:00 - 14:00' },
      { day: 'Martes', hours: '06:00 - 14:00' },
      { day: 'Miércoles', hours: 'Cirugías oncológicas' },
      { day: 'Jueves', hours: '06:00 - 14:00' },
      { day: 'Viernes', hours: '06:00 - 12:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 26,
    firstName: 'Diego',
    lastName: 'Pardo',
    department: 'Medicina Intensiva',
    specialty: 'Cuidados Críticos',
    phone: '+52 55 1234 5703',
    email: 'diego.pardo@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: 'Guardia 24h' },
      { day: 'Martes', hours: 'Descanso' },
      { day: 'Miércoles', hours: 'Guardia 24h' },
      { day: 'Jueves', hours: 'Descanso' },
      { day: 'Viernes', hours: 'Guardia 24h' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 27,
    firstName: 'Alicia',
    lastName: 'Blanco',
    department: 'Farmacología Clínica',
    specialty: 'Farmacocinética',
    phone: '+52 55 1234 5704',
    email: 'alicia.blanco@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: '08:00 - 16:00' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Descanso' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 28,
    firstName: 'Hugo',
    lastName: 'Salinas',
    department: 'Cirugía Maxilofacial',
    specialty: 'Trauma Facial',
    phone: '+52 55 1234 5705',
    email: 'hugo.salinas@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '07:00 - 15:00' },
      { day: 'Martes', hours: '07:00 - 15:00' },
      { day: 'Miércoles', hours: 'Cirugías programadas' },
      { day: 'Jueves', hours: '07:00 - 15:00' },
      { day: 'Viernes', hours: '07:00 - 13:00' },
      { day: 'Sábado', hours: 'Guardia maxilofacial' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  },
  {
    id: 29,
    firstName: 'Nora',
    lastName: 'Castillo',
    department: 'Medicina del Dolor',
    specialty: 'Manejo del Dolor Crónico',
    phone: '+52 55 1234 5706',
    email: 'nora.castillo@imss.gob.mx',
    status: 'Fuera de servicio',
    schedule: [
      { day: 'Lunes', hours: 'Capacitación externa' },
      { day: 'Martes', hours: 'Capacitación externa' },
      { day: 'Miércoles', hours: 'Capacitación externa' },
      { day: 'Jueves', hours: 'Capacitación externa' },
      { day: 'Viernes', hours: 'Capacitación externa' },
      { day: 'Sábado', hours: 'Capacitación externa' },
      { day: 'Domingo', hours: 'Capacitación externa' }
    ]
  },
  {
    id: 30,
    firstName: 'Vicente',
    lastName: 'Luna',
    department: 'Cirugía Pediátrica',
    specialty: 'Cirugía Neonatal',
    phone: '+52 55 1234 5707',
    email: 'vicente.luna@imss.gob.mx',
    status: 'En servicio',
    schedule: [
      { day: 'Lunes', hours: '08:00 - 16:00' },
      { day: 'Martes', hours: '08:00 - 16:00' },
      { day: 'Miércoles', hours: '08:00 - 16:00' },
      { day: 'Jueves', hours: 'Cirugías pediátricas' },
      { day: 'Viernes', hours: '08:00 - 14:00' },
      { day: 'Sábado', hours: 'Guardia pediátrica' },
      { day: 'Domingo', hours: 'Descanso' }
    ]
  }
])

const totalDoctors = computed(() => doctors.value.length)
const totalPages = computed(() => Math.ceil(totalDoctors.value / itemsPerPage))

const currentPageDoctors = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return doctors.value.slice(start, end)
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

const viewSchedule = (doctor) => {
  selectedDoctor.value = doctor
}

const closeSchedule = () => {
  selectedDoctor.value = null
}

const getStatusClass = (status) => {
  switch (status) {
    case 'En servicio':
      return 'bg-green-100 text-green-800'
    case 'Fuera de servicio':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const returnToDoctorPanel = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>