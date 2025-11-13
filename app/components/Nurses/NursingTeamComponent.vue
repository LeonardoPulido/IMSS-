<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Equipo de Enfermería</h2>

    <!-- Nursing Team Statistics -->
    <div class="grid md:grid-cols-4 gap-4 mb-6">
      <div class="bg-green-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-green-600">{{ onDutyCount }}</div>
        <div class="text-sm text-green-800">En Servicio</div>
      </div>
      <div class="bg-red-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-red-600">{{ unavailableCount }}</div>
        <div class="text-sm text-red-800">No Disponibles</div>
      </div>
      <div class="bg-blue-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-blue-600">{{ generalNursesCount }}</div>
        <div class="text-sm text-blue-800">Enfermeras Generales</div>
      </div>
      <div class="bg-purple-50 p-4 rounded-lg text-center">
        <div class="text-2xl font-bold text-purple-600">{{ surgicalNursesCount }}</div>
        <div class="text-sm text-purple-800">Enfermeras Quirúrgicas</div>
      </div>
    </div>

    <!-- Nursing Team Table -->
    <div class="overflow-x-auto mb-6">
      <table class="min-w-full bg-white">
        <thead class="bg-red-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Nombre
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Tipo
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Estado
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Área Actual
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Horario
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="nurse in currentPageNurses" :key="nurse.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ nurse.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getTypeClass(nurse.type)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ nurse.type }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(nurse.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ nurse.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ nurse.currentArea }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ nurse.schedule }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="viewDetails(nurse)" class="text-blue-600 hover:text-blue-900">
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
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalNurses) }} de {{ totalNurses }} enfermeras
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
        ← Regresar al Panel del Médico
      </button>
    </div>

    <!-- Nurse Details Modal -->
    <div v-if="selectedNurse" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles de la Enfermera</h3>
          <div class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div><strong>Nombre:</strong> {{ selectedNurse.name }}</div>
              <div><strong>Tipo:</strong> {{ selectedNurse.type }}</div>
              <div><strong>Estado:</strong> {{ selectedNurse.status }}</div>
              <div><strong>Área Actual:</strong> {{ selectedNurse.currentArea }}</div>
            </div>
            <div><strong>Horario:</strong> {{ selectedNurse.schedule }}</div>
            <div><strong>Especialidad:</strong> {{ selectedNurse.specialty }}</div>
            <div><strong>Años de Experiencia:</strong> {{ selectedNurse.experience }}</div>
            <div><strong>Teléfono:</strong> {{ selectedNurse.phone }}</div>
            <div><strong>Correo:</strong> {{ selectedNurse.email }}</div>
            <div><strong>Observaciones:</strong> {{ selectedNurse.notes }}</div>
            <div><strong>Próximo Turno:</strong> {{ selectedNurse.nextShift }}</div>
          </div>
          <div class="flex justify-end mt-6">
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
const itemsPerPage = 10
const currentPage = ref(1)
const selectedNurse = ref(null)

// Mock nursing team data
const nursingTeam = ref([
  {
    id: 1,
    name: 'María Elena Rodríguez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Medicina Interna - Piso 3',
    schedule: '07:00 - 19:00',
    specialty: 'Cuidados Intensivos',
    experience: '8 años',
    phone: '+52 55 1234 1001',
    email: 'maria.rodriguez@imss.gob.mx',
    notes: 'Especialista en manejo de pacientes críticos',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 2,
    name: 'Ana Patricia García',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 2',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía General',
    experience: '12 años',
    phone: '+52 55 1234 1002',
    email: 'ana.garcia@imss.gob.mx',
    notes: 'Experta en instrumentación quirúrgica',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 3,
    name: 'Carmen Rosa Martínez',
    type: 'Enfermera General',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Pediatría',
    experience: '6 años',
    phone: '+52 55 1234 1003',
    email: 'carmen.martinez@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 4,
    name: 'Luis Fernando Sánchez',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'UCI Quirúrgica',
    schedule: '07:00 - 19:00',
    specialty: 'Cuidados Críticos',
    experience: '15 años',
    phone: '+52 55 1234 1004',
    email: 'luis.sanchez@imss.gob.mx',
    notes: 'Coordinadora de UCI',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 5,
    name: 'Rosa María Flores',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Urgencias',
    schedule: '19:00 - 07:00',
    specialty: 'Emergencias',
    experience: '10 años',
    phone: '+52 55 1234 1005',
    email: 'rosa.flores@imss.gob.mx',
    notes: 'Especialista en trauma',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 6,
    name: 'Miguel Ángel Torres',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 1',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Cardiovascular',
    experience: '14 años',
    phone: '+52 55 1234 1006',
    email: 'miguel.torres@imss.gob.mx',
    notes: 'Experta en bypass coronario',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 7,
    name: 'Elena Cristina Vargas',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Medicina Interna - Piso 2',
    schedule: '07:00 - 19:00',
    specialty: 'Geriatría',
    experience: '9 años',
    phone: '+52 55 1234 1007',
    email: 'elena.vargas@imss.gob.mx',
    notes: 'Especializada en cuidado del adulto mayor',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 8,
    name: 'Francisco Javier López',
    type: 'Enfermera Quirúrgica',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Traumatología',
    experience: '11 años',
    phone: '+52 55 1234 1008',
    email: 'francisco.lopez@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 9,
    name: 'Isabel Cristina Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Pediatría',
    schedule: '07:00 - 19:00',
    specialty: 'Neonatología',
    experience: '7 años',
    phone: '+52 55 1234 1009',
    email: 'isabel.sanchez@imss.gob.mx',
    notes: 'Especialista en cuidado neonatal',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 10,
    name: 'Antonio José Ramírez',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 3',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Oncológica',
    experience: '13 años',
    phone: '+52 55 1234 1010',
    email: 'antonio.ramirez@imss.gob.mx',
    notes: 'Experta en cirugía oncológica',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 11,
    name: 'Teresa del Carmen López',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Ginecología',
    schedule: '19:00 - 07:00',
    specialty: 'Obstetricia',
    experience: '8 años',
    phone: '+52 55 1234 1011',
    email: 'teresa.lopez@imss.gob.mx',
    notes: 'Especialista en partos',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 12,
    name: 'Diego Alejandro Castro',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'UCI Cardiovascular',
    schedule: '07:00 - 19:00',
    specialty: 'Cardiología',
    experience: '16 años',
    phone: '+52 55 1234 1012',
    email: 'diego.castro@imss.gob.mx',
    notes: 'Jefa de enfermería cardiovascular',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 13,
    name: 'Valentina Paz González',
    type: 'Enfermera General',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Psiquiatría',
    experience: '5 años',
    phone: '+52 55 1234 1013',
    email: 'valentina.gonzalez@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 14,
    name: 'Sebastián Ignacio Flores',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 4',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Plástica',
    experience: '9 años',
    phone: '+52 55 1234 1014',
    email: 'sebastian.flores@imss.gob.mx',
    notes: 'Especialista en reconstrucción',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 15,
    name: 'Camila Andrea Rojas',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Medicina Interna - Piso 1',
    schedule: '07:00 - 19:00',
    specialty: 'Infectología',
    experience: '11 años',
    phone: '+52 55 1234 1015',
    email: 'camila.rojas@imss.gob.mx',
    notes: 'Experta en control de infecciones',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 16,
    name: 'Matías Andrés Rivera',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 5',
    schedule: '19:00 - 07:00',
    specialty: 'Cirugía Pediátrica',
    experience: '10 años',
    phone: '+52 55 1234 1016',
    email: 'matias.rivera@imss.gob.mx',
    notes: 'Especialista en cirugía infantil',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 17,
    name: 'Francisca Antonia Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'UCI General',
    schedule: '07:00 - 19:00',
    specialty: 'Cuidados Intensivos',
    experience: '12 años',
    phone: '+52 55 1234 1017',
    email: 'francisca.sanchez@imss.gob.mx',
    notes: 'Coordinadora de UCI general',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 18,
    name: 'Leonardo Gabriel Fuentes',
    type: 'Enfermera Quirúrgica',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Neurocirugía',
    experience: '14 años',
    phone: '+52 55 1234 1018',
    email: 'leonardo.fuentes@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 19,
    name: 'Bianca Valentina Navarro',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Neurología',
    schedule: '07:00 - 19:00',
    specialty: 'Neurología',
    experience: '8 años',
    phone: '+52 55 1234 1019',
    email: 'bianca.navarro@imss.gob.mx',
    notes: 'Especialista en accidente cerebrovascular',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 20,
    name: 'Tomás Eduardo Vargas',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 6',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Vascular',
    experience: '11 años',
    phone: '+52 55 1234 1020',
    email: 'tomas.vargas@imss.gob.mx',
    notes: 'Experta en cirugía endovascular',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 21,
    name: 'Isidora Paz González',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Oncología',
    schedule: '19:00 - 07:00',
    specialty: 'Oncología',
    experience: '9 años',
    phone: '+52 55 1234 1021',
    email: 'isidora.gonzalez@imss.gob.mx',
    notes: 'Especialista en cuidados paliativos',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 22,
    name: 'Maximiliano José Torres',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'UCI Pediátrica',
    schedule: '07:00 - 19:00',
    specialty: 'Pediatría',
    experience: '13 años',
    phone: '+52 55 1234 1022',
    email: 'maximiliano.torres@imss.gob.mx',
    notes: 'Jefa de enfermería pediátrica',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 23,
    name: 'Catalina Andrea Rojas',
    type: 'Enfermera General',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Reumatología',
    experience: '6 años',
    phone: '+52 55 1234 1023',
    email: 'catalina.rojas@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 24,
    name: 'Agustín Felipe Herrera',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 7',
    schedule: '06:00 - 18:00',
    specialty: 'Oftalmología',
    experience: '7 años',
    phone: '+52 55 1234 1024',
    email: 'agustin.herrera@imss.gob.mx',
    notes: 'Especialista en cirugía ocular',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 25,
    name: 'Valentina Paz Cortés',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Medicina Interna - Piso 4',
    schedule: '07:00 - 19:00',
    specialty: 'Endocrinología',
    experience: '10 años',
    phone: '+52 55 1234 1025',
    email: 'valentina.cortes@imss.gob.mx',
    notes: 'Especialista en diabetes',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 26,
    name: 'Diego Patricio Morales',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 8',
    schedule: '19:00 - 07:00',
    specialty: 'Otorrinolaringología',
    experience: '12 años',
    phone: '+52 55 1234 1026',
    email: 'diego.morales@imss.gob.mx',
    notes: 'Experta en cirugía otológica',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 27,
    name: 'Amanda Carolina Silva',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'UCI Neonatal',
    schedule: '07:00 - 19:00',
    specialty: 'Neonatología',
    experience: '15 años',
    phone: '+52 55 1234 1027',
    email: 'amanda.silva@imss.gob.mx',
    notes: 'Jefa de enfermería neonatal',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 28,
    name: 'Joaquín Ignacio Morales',
    type: 'Enfermera Quirúrgica',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Urología',
    experience: '8 años',
    phone: '+52 55 1234 1028',
    email: 'joaquin.morales@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 29,
    name: 'Pilar Andrea Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Hematología',
    schedule: '07:00 - 19:00',
    specialty: 'Hematología',
    experience: '11 años',
    phone: '+52 55 1234 1029',
    email: 'pilar.sanchez@imss.gob.mx',
    notes: 'Especialista en trasplante de médula',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 30,
    name: 'Matías Andrés Rivera',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 9',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Maxilofacial',
    experience: '9 años',
    phone: '+52 55 1234 1030',
    email: 'matias.rivera2@imss.gob.mx',
    notes: 'Especialista en trauma facial',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 31,
    name: 'Francisca Antonia Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Reumatología',
    schedule: '19:00 - 07:00',
    specialty: 'Reumatología',
    experience: '7 años',
    phone: '+52 55 1234 1031',
    email: 'francisca.sanchez2@imss.gob.mx',
    notes: 'Especialista en artritis reumatoide',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 32,
    name: 'Leonardo Gabriel Fuentes',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'UCI Neurológica',
    schedule: '07:00 - 19:00',
    specialty: 'Neurología',
    experience: '14 años',
    phone: '+52 55 1234 1032',
    email: 'leonardo.fuentes2@imss.gob.mx',
    notes: 'Coordinadora de UCI neurológica',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 33,
    name: 'Bianca Valentina Navarro',
    type: 'Enfermera General',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Dermatología',
    experience: '5 años',
    phone: '+52 55 1234 1033',
    email: 'bianca.navarro2@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 34,
    name: 'Tomás Eduardo Vargas',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 10',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Torácica',
    experience: '16 años',
    phone: '+52 55 1234 1034',
    email: 'tomas.vargas2@imss.gob.mx',
    notes: 'Experta en cirugía pulmonar',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 35,
    name: 'Isidora Paz González',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Medicina Interna - Piso 5',
    schedule: '07:00 - 19:00',
    specialty: 'Nefrología',
    experience: '12 años',
    phone: '+52 55 1234 1035',
    email: 'isidora.gonzalez2@imss.gob.mx',
    notes: 'Especialista en hemodiálisis',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 36,
    name: 'Maximiliano José Torres',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 11',
    schedule: '19:00 - 07:00',
    specialty: 'Cirugía Pediátrica',
    experience: '10 años',
    phone: '+52 55 1234 1036',
    email: 'maximiliano.torres2@imss.gob.mx',
    notes: 'Especialista en cirugía neonatal',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 37,
    name: 'Catalina Andrea Rojas',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'UCI Coronaria',
    schedule: '07:00 - 19:00',
    specialty: 'Cardiología',
    experience: '13 años',
    phone: '+52 55 1234 1037',
    email: 'catalina.rojas2@imss.gob.mx',
    notes: 'Especialista en arritmias',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 38,
    name: 'Agustín Felipe Herrera',
    type: 'Enfermera Quirúrgica',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Cirugía Oncológica',
    experience: '11 años',
    phone: '+52 55 1234 1038',
    email: 'agustin.herrera2@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 39,
    name: 'Valentina Paz Cortés',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Cirugía General',
    schedule: '07:00 - 19:00',
    specialty: 'Cirugía General',
    experience: '9 años',
    phone: '+52 55 1234 1039',
    email: 'valentina.cortes2@imss.gob.mx',
    notes: 'Especialista en cuidado post-quirúrgico',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 40,
    name: 'Diego Patricio Morales',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 12',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Vascular',
    experience: '12 años',
    phone: '+52 55 1234 1040',
    email: 'diego.morales2@imss.gob.mx',
    notes: 'Experta en bypass vascular',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 41,
    name: 'Amanda Carolina Silva',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Traumatología',
    schedule: '19:00 - 07:00',
    specialty: 'Traumatología',
    experience: '8 años',
    phone: '+52 55 1234 1041',
    email: 'amanda.silva2@imss.gob.mx',
    notes: 'Especialista en trauma múltiple',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 42,
    name: 'Joaquín Ignacio Morales',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'UCI Quirúrgica',
    schedule: '07:00 - 19:00',
    specialty: 'Cuidados Críticos',
    experience: '15 años',
    phone: '+52 55 1234 1042',
    email: 'joaquin.morales2@imss.gob.mx',
    notes: 'Coordinadora de UCI quirúrgica',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 43,
    name: 'Pilar Andrea Sánchez',
    type: 'Enfermera General',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Infectología',
    experience: '6 años',
    phone: '+52 55 1234 1043',
    email: 'pilar.sanchez2@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 44,
    name: 'Matías Andrés Rivera',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 13',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Oncológica',
    experience: '13 años',
    phone: '+52 55 1234 1044',
    email: 'matias.rivera3@imss.gob.mx',
    notes: 'Especialista en cirugía oncológica avanzada',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 45,
    name: 'Francisca Antonia Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Medicina Interna - Piso 6',
    schedule: '07:00 - 19:00',
    specialty: 'Medicina Interna',
    experience: '14 años',
    phone: '+52 55 1234 1045',
    email: 'francisca.sanchez3@imss.gob.mx',
    notes: 'Jefa de piso de medicina interna',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 46,
    name: 'Leonardo Gabriel Fuentes',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 14',
    schedule: '19:00 - 07:00',
    specialty: 'Cirugía Plástica',
    experience: '9 años',
    phone: '+52 55 1234 1046',
    email: 'leonardo.fuentes3@imss.gob.mx',
    notes: 'Especialista en cirugía reconstructiva',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 47,
    name: 'Bianca Valentina Navarro',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'UCI General',
    schedule: '07:00 - 19:00',
    specialty: 'Cuidados Intensivos',
    experience: '11 años',
    phone: '+52 55 1234 1047',
    email: 'bianca.navarro3@imss.gob.mx',
    notes: 'Especialista en ventilación mecánica',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 48,
    name: 'Tomás Eduardo Vargas',
    type: 'Enfermera Quirúrgica',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Neurocirugía',
    experience: '17 años',
    phone: '+52 55 1234 1048',
    email: 'tomas.vargas3@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 49,
    name: 'Isidora Paz González',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Oncología',
    schedule: '07:00 - 19:00',
    specialty: 'Oncología',
    experience: '10 años',
    phone: '+52 55 1234 1049',
    email: 'isidora.gonzalez3@imss.gob.mx',
    notes: 'Especialista en quimioterapia',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 50,
    name: 'Maximiliano José Torres',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 15',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Cardiovascular',
    experience: '18 años',
    phone: '+52 55 1234 1050',
    email: 'maximiliano.torres3@imss.gob.mx',
    notes: 'Jefa de enfermería cardiovascular',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 51,
    name: 'Catalina Andrea Rojas',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Pediatría',
    schedule: '19:00 - 07:00',
    specialty: 'Pediatría',
    experience: '8 años',
    phone: '+52 55 1234 1051',
    email: 'catalina.rojas3@imss.gob.mx',
    notes: 'Especialista en cuidado infantil',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 52,
    name: 'Agustín Felipe Herrera',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'UCI Pediátrica',
    schedule: '07:00 - 19:00',
    specialty: 'Pediatría',
    experience: '12 años',
    phone: '+52 55 1234 1052',
    email: 'agustin.herrera3@imss.gob.mx',
    notes: 'Especialista en cuidados intensivos pediátricos',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 53,
    name: 'Valentina Paz Cortés',
    type: 'Enfermera General',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Geriatría',
    experience: '16 años',
    phone: '+52 55 1234 1053',
    email: 'valentina.cortes3@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 54,
    name: 'Diego Patricio Morales',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 16',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía General',
    experience: '14 años',
    phone: '+52 55 1234 1054',
    email: 'diego.morales3@imss.gob.mx',
    notes: 'Experta en laparoscopía avanzada',
    nextShift: 'Mañana 06:00'
  },
  {
    id: 55,
    name: 'Amanda Carolina Silva',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Neurología',
    schedule: '07:00 - 19:00',
    specialty: 'Neurología',
    experience: '13 años',
    phone: '+52 55 1234 1055',
    email: 'amanda.silva3@imss.gob.mx',
    notes: 'Especialista en epilepsia',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 56,
    name: 'Joaquín Ignacio Morales',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 17',
    schedule: '19:00 - 07:00',
    specialty: 'Traumatología',
    experience: '11 años',
    phone: '+52 55 1234 1056',
    email: 'joaquin.morales3@imss.gob.mx',
    notes: 'Especialista en cirugía ortopédica',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 57,
    name: 'Pilar Andrea Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'UCI Coronaria',
    schedule: '07:00 - 19:00',
    specialty: 'Cardiología',
    experience: '15 años',
    phone: '+52 55 1234 1057',
    email: 'pilar.sanchez3@imss.gob.mx',
    notes: 'Coordinadora de cuidados coronarios',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 58,
    name: 'Matías Andrés Rivera',
    type: 'Enfermera Quirúrgica',
    status: 'Descanso',
    currentArea: 'No asignada',
    schedule: '19:00 - 07:00',
    specialty: 'Cirugía Vascular',
    experience: '10 años',
    phone: '+52 55 1234 1058',
    email: 'matias.rivera4@imss.gob.mx',
    notes: 'En descanso programado',
    nextShift: 'Mañana 19:00'
  },
  {
    id: 59,
    name: 'Francisca Antonia Sánchez',
    type: 'Enfermera General',
    status: 'En servicio',
    currentArea: 'Hematología',
    schedule: '07:00 - 19:00',
    specialty: 'Hematología',
    experience: '12 años',
    phone: '+52 55 1234 1059',
    email: 'francisca.sanchez4@imss.gob.mx',
    notes: 'Especialista en leucemias',
    nextShift: 'Mañana 07:00'
  },
  {
    id: 60,
    name: 'Leonardo Gabriel Fuentes',
    type: 'Enfermera Quirúrgica',
    status: 'En servicio',
    currentArea: 'Quirófano 18',
    schedule: '06:00 - 18:00',
    specialty: 'Cirugía Oncológica',
    experience: '16 años',
    phone: '+52 55 1234 1060',
    email: 'leonardo.fuentes4@imss.gob.mx',
    notes: 'Experta en cirugía oncológica ginecológica',
    nextShift: 'Mañana 06:00'
  }
])

const totalNurses = computed(() => nursingTeam.value.length)
const totalPages = computed(() => Math.ceil(totalNurses.value / itemsPerPage))

const currentPageNurses = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return nursingTeam.value.slice(start, end)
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

const getTypeClass = (type) => {
  switch (type) {
    case 'Enfermera General':
      return 'bg-blue-100 text-blue-800'
    case 'Enfermera Quirúrgica':
      return 'bg-purple-100 text-purple-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const getStatusClass = (status) => {
  switch (status) {
    case 'En servicio':
      return 'bg-green-100 text-green-800'
    case 'Descanso':
      return 'bg-yellow-100 text-yellow-800'
    case 'No disponible':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const onDutyCount = computed(() => nursingTeam.value.filter(n => n.status === 'En servicio').length)
const unavailableCount = computed(() => nursingTeam.value.filter(n => n.status === 'Descanso' || n.status === 'No disponible').length)
const generalNursesCount = computed(() => nursingTeam.value.filter(n => n.type === 'Enfermera General').length)
const surgicalNursesCount = computed(() => nursingTeam.value.filter(n => n.type === 'Enfermera Quirúrgica').length)

const viewDetails = (nurse) => {
  selectedNurse.value = nurse
}

const closeDetails = () => {
  selectedNurse.value = null
}

const goBack = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>