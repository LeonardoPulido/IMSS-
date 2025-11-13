<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Cirugías Pendientes</h2>

    <!-- Pending Surgeries Table -->
    <div class="overflow-x-auto mb-6">
      <table class="min-w-full bg-white">
        <thead class="bg-red-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Paciente
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Tipo de Cirugía
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Médico Cirujano
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Hora Programada
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Duración Estimada
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Tratamiento Actual
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Quirófano
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="surgery in currentPageSurgeries" :key="surgery.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ surgery.patientName }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="font-medium">{{ surgery.surgeryType }}</div>
              <div class="text-xs text-gray-500">{{ surgery.specialty }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.surgeon }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.scheduledTime }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.duration }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              {{ surgery.currentTreatment }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ surgery.operatingRoom }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="viewDetails(surgery)" class="text-blue-600 hover:text-blue-900">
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
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalSurgeries) }} de {{ totalSurgeries }} cirugías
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

    <!-- Surgery Details Modal -->
    <div v-if="selectedSurgery" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles de la Cirugía Pendiente</h3>
          <div class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div><strong>Paciente:</strong> {{ selectedSurgery.patientName }}</div>
              <div><strong>Edad:</strong> {{ selectedSurgery.patientAge }} años</div>
              <div><strong>Género:</strong> {{ selectedSurgery.patientGender }}</div>
              <div><strong>Fecha de Programación:</strong> {{ selectedSurgery.scheduledDate }}</div>
            </div>
            <div><strong>Tipo de Cirugía:</strong> {{ selectedSurgery.surgeryType }}</div>
            <div><strong>Especialidad:</strong> {{ selectedSurgery.specialty }}</div>
            <div><strong>Médico Cirujano:</strong> {{ selectedSurgery.surgeon }}</div>
            <div><strong>Hora Programada:</strong> {{ selectedSurgery.scheduledTime }}</div>
            <div><strong>Duración Estimada:</strong> {{ selectedSurgery.duration }}</div>
            <div><strong>Quirófano Asignado:</strong> {{ selectedSurgery.operatingRoom }}</div>
            <div><strong>Tratamiento Preoperatorio:</strong> {{ selectedSurgery.currentTreatment }}</div>
            <div><strong>Equipo Requerido:</strong> {{ selectedSurgery.equipment }}</div>
            <div><strong>Observaciones:</strong> {{ selectedSurgery.notes }}</div>
            <div><strong>Riesgo Quirúrgico:</strong> {{ selectedSurgery.riskLevel }}</div>
            <div><strong>Preparación del Paciente:</strong> {{ selectedSurgery.patientPreparation }}</div>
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
const itemsPerPage = 5
const currentPage = ref(1)
const selectedSurgery = ref(null)

// Mock pending surgeries data
const pendingSurgeries = ref([
  {
    id: 1,
    patientName: 'María Elena Rodríguez',
    patientAge: 45,
    patientGender: 'Femenino',
    surgeryType: 'Colecistectomía laparoscópica',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Javier Hernández',
    scheduledDate: '15/11/2024',
    scheduledTime: '08:00',
    duration: '75 minutos',
    operatingRoom: 'Quirófano 3',
    currentTreatment: 'Antibióticos IV, analgesia, dieta líquida',
    equipment: 'Torre laparoscópica, electrobisturí',
    notes: 'Paciente con colelitiasis sintomática. Vesícula alitiásica confirmada.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno desde medianoche, profilaxis antibiótica'
  },
  {
    id: 2,
    patientName: 'Carlos Alberto Mendoza',
    patientAge: 32,
    patientGender: 'Masculino',
    surgeryType: 'Artroscopia de rodilla',
    specialty: 'Traumatología',
    surgeon: 'Dr. Andrés Silva',
    scheduledDate: '16/11/2024',
    scheduledTime: '09:30',
    duration: '90 minutos',
    operatingRoom: 'Quirófano 4',
    currentTreatment: 'Analgesia, fisioterapia preoperatoria',
    equipment: 'Artroscopio, bomba de irrigación',
    notes: 'Lesión meniscal medial. RMN confirma diagnóstico.',
    riskLevel: 'ASA I',
    patientPreparation: 'Rasurado de miembro inferior derecho'
  },
  {
    id: 3,
    patientName: 'Ana Patricia García',
    patientAge: 58,
    patientGender: 'Femenino',
    surgeryType: 'Artroplastia total de cadera',
    specialty: 'Traumatología',
    surgeon: 'Dr. Roberto Díaz',
    scheduledDate: '17/11/2024',
    scheduledTime: '07:00',
    duration: '150 minutos',
    operatingRoom: 'Quirófano 1',
    currentTreatment: 'Anticoagulantes, analgesia, preparación cutánea',
    equipment: 'Prótesis de cadera, instrumental ortopédico mayor',
    notes: 'Coxartrosis severa bilateral. Cirugía programada para lado derecho.',
    riskLevel: 'ASA III',
    patientPreparation: 'Flebotomía terapéutica, preparación intestinal'
  },
  {
    id: 4,
    patientName: 'Luis Fernando Sánchez',
    patientAge: 29,
    patientGender: 'Masculino',
    surgeryType: 'Apendicectomía abierta',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Pablo Enrique Soto',
    scheduledDate: '18/11/2024',
    scheduledTime: '14:00',
    duration: '60 minutos',
    operatingRoom: 'Quirófano 2',
    currentTreatment: 'Antibióticos IV, hidratación, analgesia',
    equipment: 'Instrumental básico de cirugía general',
    notes: 'Apendicitis aguda perforada. TAC confirma absceso.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, sonda vesical'
  },
  {
    id: 5,
    patientName: 'Rosa María Flores',
    patientAge: 67,
    patientGender: 'Femenino',
    surgeryType: 'Herniorrafia inguinal con malla',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Cristóbal Aguirre',
    scheduledDate: '19/11/2024',
    scheduledTime: '10:00',
    duration: '45 minutos',
    operatingRoom: 'Quirófano 5',
    currentTreatment: 'Analgesia, preparación cutánea',
    equipment: 'Malla protésica, instrumental herniario',
    notes: 'Hernia inguinal derecha incarcerada. Reducible manualmente.',
    riskLevel: 'ASA II',
    patientPreparation: 'Rasurado inguinal derecho'
  },
  {
    id: 6,
    patientName: 'Miguel Ángel Torres',
    patientAge: 41,
    patientGender: 'Masculino',
    surgeryType: 'Tiroidectomía total',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Benjamín Rodrigo Poblete',
    scheduledDate: '20/11/2024',
    scheduledTime: '08:30',
    duration: '120 minutos',
    operatingRoom: 'Quirófano 3',
    currentTreatment: 'Hormona tiroidea, beta-bloqueantes',
    equipment: 'Bisturí armónico, neuromonitoring',
    notes: 'Bocio multinodular tóxico. Biopsia confirma neoplasia folicular.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, laringoscopia indirecta'
  },
  {
    id: 7,
    patientName: 'Elena Cristina Vargas',
    patientAge: 35,
    patientGender: 'Femenino',
    surgeryType: 'Cesárea segmentaria transversa',
    specialty: 'Ginecología',
    surgeon: 'Dra. Patricia Morales',
    scheduledDate: '21/11/2024',
    scheduledTime: '16:00',
    duration: '60 minutos',
    operatingRoom: 'Quirófano 6',
    currentTreatment: 'Control prenatal, corticoides antenatales',
    equipment: 'Instrumental obstétrico, incubadora neonatal',
    notes: 'Embarazo de 38 semanas. Presentación podálica.',
    riskLevel: 'ASA I',
    patientPreparation: 'Ayuno, preparación abdominal'
  },
  {
    id: 8,
    patientName: 'Francisco Javier López',
    patientAge: 52,
    patientGender: 'Masculino',
    surgeryType: 'Resección transuretral de próstata',
    specialty: 'Urología',
    surgeon: 'Dr. Vicente Antonio Medina',
    scheduledDate: '22/11/2024',
    scheduledTime: '11:00',
    duration: '90 minutos',
    operatingRoom: 'Quirófano 4',
    currentTreatment: 'Alfa-bloqueantes, antibióticos profilácticos',
    equipment: 'Resectoscopio, torre endourológica',
    notes: 'Hiperplasia prostática benigna. PSA 8.5 ng/mL.',
    riskLevel: 'ASA III',
    patientPreparation: 'Enema evacuante, ayuno'
  },
  {
    id: 9,
    patientName: 'Isabel Cristina Sánchez',
    patientAge: 28,
    patientGender: 'Femenino',
    surgeryType: 'Mastectomía radical modificada',
    specialty: 'Cirugía Oncológica',
    surgeon: 'Dra. Antonia Loreto Vega',
    scheduledDate: '23/11/2024',
    scheduledTime: '09:00',
    duration: '180 minutos',
    operatingRoom: 'Quirófano 1',
    currentTreatment: 'Quimioterapia neoadyuvante, tamoxifeno',
    equipment: 'Bisturí eléctrico, drenajes, instrumental oncológico',
    notes: 'Cáncer de mama estadio IIB. Receptores hormonales positivos.',
    riskLevel: 'ASA II',
    patientPreparation: 'Marcaje preoperatorio, ayuno'
  },
  {
    id: 10,
    patientName: 'Antonio José Ramírez',
    patientAge: 44,
    patientGender: 'Masculino',
    surgeryType: 'Colecistectomía laparoscópica',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Matías Alejandro Palma',
    scheduledDate: '24/11/2024',
    scheduledTime: '13:00',
    duration: '80 minutos',
    operatingRoom: 'Quirófano 2',
    currentTreatment: 'Antibióticos IV, analgesia, dieta absoluta',
    equipment: 'Torre laparoscópica, electrobisturí',
    notes: 'Colecistitis crónica. Antecedentes de pancreatitis biliar.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno prolongado, preparación intestinal'
  },
  {
    id: 11,
    patientName: 'Teresa del Carmen López',
    patientAge: 49,
    patientGender: 'Femenino',
    surgeryType: 'Histerectomía abdominal total',
    specialty: 'Ginecología',
    surgeon: 'Dra. Javiera Paz Rodríguez',
    scheduledDate: '25/11/2024',
    scheduledTime: '08:00',
    duration: '120 minutos',
    operatingRoom: 'Quirófano 5',
    currentTreatment: 'Anticonceptivos, hierro oral',
    equipment: 'Instrumental ginecológico, electrobisturí',
    notes: 'Miomatosis uterina múltiple. Sangrado menstrual abundante.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, preparación vaginal'
  },
  {
    id: 12,
    patientName: 'Diego Alejandro Castro',
    patientAge: 36,
    patientGender: 'Masculino',
    surgeryType: 'Herniorrafia umbilical laparoscópica',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Nicolás Andrés Valdés',
    scheduledDate: '26/11/2024',
    scheduledTime: '15:00',
    duration: '50 minutos',
    operatingRoom: 'Quirófano 3',
    currentTreatment: 'Analgesia, preparación cutánea',
    equipment: 'Torre laparoscópica, malla intraperitoneal',
    notes: 'Hernia umbilical congénita. Defecto de 3 cm.',
    riskLevel: 'ASA I',
    patientPreparation: 'Rasurado abdominal'
  },
  {
    id: 13,
    patientName: 'Valentina Paz González',
    patientAge: 31,
    patientGender: 'Femenino',
    surgeryType: 'Artroscopia de hombro',
    specialty: 'Traumatología',
    surgeon: 'Dr. Felipe Andrés González',
    scheduledDate: '27/11/2024',
    scheduledTime: '10:30',
    duration: '75 minutos',
    operatingRoom: 'Quirófano 4',
    currentTreatment: 'Fisioterapia, antiinflamatorios',
    equipment: 'Artroscopio, anclajes, bomba de irrigación',
    notes: 'Lesión del manguito rotador. RMN confirma ruptura.',
    riskLevel: 'ASA I',
    patientPreparation: 'Bloqueo interescalénico'
  },
  {
    id: 14,
    patientName: 'Sebastián Ignacio Flores',
    patientAge: 55,
    patientGender: 'Masculino',
    surgeryType: 'Endarterectomía carotídea',
    specialty: 'Cirugía Vascular',
    surgeon: 'Dr. Cristóbal Aguirre',
    scheduledDate: '28/11/2024',
    scheduledTime: '07:30',
    duration: '140 minutos',
    operatingRoom: 'Quirófano 1',
    currentTreatment: 'Antiagregantes, estatinas, control tensión',
    equipment: 'Microscopio quirúrgico, shunt temporal',
    notes: 'Estenosis carotídea 80% izquierda. Antecedentes de AIT.',
    riskLevel: 'ASA III',
    patientPreparation: 'Ayuno, monitoreo invasivo'
  },
  {
    id: 15,
    patientName: 'Camila Andrea Rojas',
    patientAge: 42,
    patientGender: 'Femenino',
    surgeryType: 'Laparotomía exploradora',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Benjamín Rodrigo Poblete',
    scheduledDate: '29/11/2024',
    scheduledTime: '12:00',
    duration: '180 minutos',
    operatingRoom: 'Quirófano 2',
    currentTreatment: 'Antibióticos de amplio espectro, soporte nutricional',
    equipment: 'Instrumental de cirugía general mayor',
    notes: 'Abdomen agudo. Sospecha de perforación intestinal.',
    riskLevel: 'ASA IV',
    patientPreparation: 'Ayuno, acceso venoso central'
  },
  {
    id: 16,
    patientName: 'Matías Andrés Rivera',
    patientAge: 38,
    patientGender: 'Masculino',
    surgeryType: 'Fijación interna de fémur',
    specialty: 'Traumatología',
    surgeon: 'Dr. Pablo Enrique Soto',
    scheduledDate: '30/11/2024',
    scheduledTime: '06:00',
    duration: '160 minutos',
    operatingRoom: 'Quirófano 6',
    currentTreatment: 'Analgesia, antibióticos, inmovilización',
    equipment: 'Clavo intramedular, instrumental de traumatología',
    notes: 'Fractura diafisaria de fémur. Traumatismo de alta energía.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, tromboprofilaxis'
  },
  {
    id: 17,
    patientName: 'Francisca Antonia Sánchez',
    patientAge: 63,
    patientGender: 'Femenino',
    surgeryType: 'Cirugía de catarata',
    specialty: 'Oftalmología',
    surgeon: 'Dr. Vicente Antonio Medina',
    scheduledDate: '01/12/2024',
    scheduledTime: '09:00',
    duration: '45 minutos',
    operatingRoom: 'Quirófano 7',
    currentTreatment: 'Midriáticos, antibióticos tópicos',
    equipment: 'Microscopio oftalmológico, facoemulsificador',
    notes: 'Catarata nuclear madura. Visión 20/200.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno relativo'
  },
  {
    id: 18,
    patientName: 'Leonardo Gabriel Fuentes',
    patientAge: 47,
    patientGender: 'Masculino',
    surgeryType: 'Lobectomía pulmonar',
    specialty: 'Cirugía Torácica',
    surgeon: 'Dr. Matías Alejandro Palma',
    scheduledDate: '02/12/2024',
    scheduledTime: '08:00',
    duration: '240 minutos',
    operatingRoom: 'Quirófano 1',
    currentTreatment: 'Quimioterapia neoadyuvante, fisioterapia',
    equipment: 'Torre videotoracoscópica, grapadora endoscópica',
    notes: 'Cáncer de pulmón estadio IB. Lobectomía superior derecha.',
    riskLevel: 'ASA III',
    patientPreparation: 'Ayuno, preparación pulmonar'
  },
  {
    id: 19,
    patientName: 'Bianca Valentina Navarro',
    patientAge: 29,
    patientGender: 'Femenino',
    surgeryType: 'Cirugía bariátrica',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Nicolás Andrés Valdés',
    scheduledDate: '03/12/2024',
    scheduledTime: '10:00',
    duration: '120 minutos',
    operatingRoom: 'Quirófano 3',
    currentTreatment: 'Dieta proteica, educación nutricional',
    equipment: 'Torre laparoscópica, grapadora lineal',
    notes: 'Obesidad mórbida. IMC 42. Bypass gástrico programado.',
    riskLevel: 'ASA III',
    patientPreparation: 'Ayuno prolongado, preparación intestinal'
  },
  {
    id: 20,
    patientName: 'Tomás Eduardo Vargas',
    patientAge: 51,
    patientGender: 'Masculino',
    surgeryType: 'Cirugía de válvula aórtica',
    specialty: 'Cirugía Cardiovascular',
    surgeon: 'Dr. Felipe Andrés González',
    scheduledDate: '04/12/2024',
    scheduledTime: '07:00',
    duration: '300 minutos',
    operatingRoom: 'Quirófano 1',
    currentTreatment: 'Diuréticos, IECA, anticoagulantes',
    notes: 'Estenosis aórtica severa. Válvula bicúspide.',
    riskLevel: 'ASA IV',
    patientPreparation: 'Ayuno, circulación extracorpórea preparada'
  },
  {
    id: 21,
    patientName: 'Isidora Paz González',
    patientAge: 35,
    patientGender: 'Femenino',
    surgeryType: 'Tiroidectomía parcial',
    specialty: 'Cirugía General',
    surgeon: 'Dra. Antonia Loreto Vega',
    scheduledDate: '05/12/2024',
    scheduledTime: '11:00',
    duration: '90 minutos',
    operatingRoom: 'Quirófano 4',
    currentTreatment: 'Hormona tiroidea, beta-bloqueantes',
    equipment: 'Bisturí armónico, neuromonitoring',
    notes: 'Nódulo tiroideo solitario. Citología Bethesda IV.',
    riskLevel: 'ASA I',
    patientPreparation: 'Ayuno, laringoscopia'
  },
  {
    id: 22,
    patientName: 'Maximiliano José Torres',
    patientAge: 39,
    patientGender: 'Masculino',
    surgeryType: 'Artroplastia de rodilla',
    specialty: 'Traumatología',
    surgeon: 'Dr. Cristóbal Aguirre',
    scheduledDate: '06/12/2024',
    scheduledTime: '08:30',
    duration: '140 minutos',
    operatingRoom: 'Quirófano 2',
    currentTreatment: 'Analgesia, preparación cutánea',
    equipment: 'Prótesis de rodilla, instrumental ortopédico',
    notes: 'Gonartrosis severa. Cirugía electiva.',
    riskLevel: 'ASA II',
    patientPreparation: 'Rasurado de miembro inferior'
  },
  {
    id: 23,
    patientName: 'Catalina Andrea Rojas',
    patientAge: 46,
    patientGender: 'Femenino',
    surgeryType: 'Cirugía de vesícula biliar',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Benjamín Rodrigo Poblete',
    scheduledDate: '07/12/2024',
    scheduledTime: '14:00',
    duration: '70 minutos',
    operatingRoom: 'Quirófano 5',
    currentTreatment: 'Antibióticos, analgesia, dieta líquida',
    equipment: 'Torre laparoscópica, electrobisturí',
    notes: 'Colelitiasis sintomática. Antecedentes de cólico biliar.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, preparación intestinal'
  },
  {
    id: 24,
    patientName: 'Agustín Felipe Herrera',
    patientAge: 33,
    patientGender: 'Masculino',
    surgeryType: 'Cirugía de varices',
    specialty: 'Cirugía Vascular',
    surgeon: 'Dr. Pablo Enrique Soto',
    scheduledDate: '08/12/2024',
    scheduledTime: '13:30',
    duration: '100 minutos',
    operatingRoom: 'Quirófano 6',
    currentTreatment: 'Medias de compresión, anticoagulantes',
    equipment: 'Stripping venoso, escleroterapia intraoperatoria',
    notes: 'Insuficiencia venosa crónica. Venas varicosas de miembros inferiores.',
    riskLevel: 'ASA I',
    patientPreparation: 'Ayuno relativo'
  },
  {
    id: 25,
    patientName: 'Valentina Paz Cortés',
    patientAge: 57,
    patientGender: 'Femenino',
    surgeryType: 'Cirugía de mama conservadora',
    specialty: 'Cirugía Oncológica',
    surgeon: 'Dra. Javiera Paz Rodríguez',
    scheduledDate: '09/12/2024',
    scheduledTime: '09:30',
    duration: '150 minutos',
    operatingRoom: 'Quirófano 3',
    currentTreatment: 'Quimioterapia neoadyuvante',
    equipment: 'Bisturí eléctrico, biopsia selectiva de ganglio centinela',
    notes: 'Cáncer de mama estadio IIA. Tratamiento conservador.',
    riskLevel: 'ASA II',
    patientPreparation: 'Marcaje con tecnecio, ayuno'
  },
  {
    id: 26,
    patientName: 'Diego Patricio Morales',
    patientAge: 41,
    patientGender: 'Masculino',
    surgeryType: 'Cirugía de hernia inguinal',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Vicente Antonio Medina',
    scheduledDate: '10/12/2024',
    scheduledTime: '10:00',
    duration: '55 minutos',
    operatingRoom: 'Quirófano 4',
    currentTreatment: 'Analgesia, preparación cutánea',
    equipment: 'Malla protésica, instrumental herniario',
    notes: 'Hernia inguinal izquierda. Defecto de 4 cm.',
    riskLevel: 'ASA I',
    patientPreparation: 'Rasurado inguinal'
  },
  {
    id: 27,
    patientName: 'Amanda Carolina Silva',
    patientAge: 48,
    patientGender: 'Femenino',
    surgeryType: 'Cirugía de úlcera gástrica',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Matías Alejandro Palma',
    scheduledDate: '11/12/2024',
    scheduledTime: '11:30',
    duration: '85 minutos',
    operatingRoom: 'Quirófano 2',
    currentTreatment: 'IPP, antibióticos erradicadores H. pylori',
    equipment: 'Endoscopio, instrumental de cirugía gástrica',
    notes: 'Úlcera gástrica perforada. Tratamiento quirúrgico.',
    riskLevel: 'ASA III',
    patientPreparation: 'Ayuno, preparación intestinal'
  },
  {
    id: 28,
    patientName: 'Joaquín Ignacio Morales',
    patientAge: 44,
    patientGender: 'Masculino',
    surgeryType: 'Cirugía de próstata',
    specialty: 'Urología',
    surgeon: 'Dr. Nicolás Andrés Valdés',
    scheduledDate: '12/12/2024',
    scheduledTime: '08:00',
    duration: '110 minutos',
    operatingRoom: 'Quirófano 5',
    currentTreatment: 'Alfa-bloqueantes, antibióticos',
    equipment: 'Resectoscopio, torre endourológica',
    notes: 'Hiperplasia prostática. RTU programada.',
    riskLevel: 'ASA II',
    patientPreparation: 'Enema, ayuno'
  },
  {
    id: 29,
    patientName: 'Pilar Andrea Sánchez',
    patientAge: 52,
    patientGender: 'Femenino',
    surgeryType: 'Cirugía de tiroides',
    specialty: 'Cirugía General',
    surgeon: 'Dr. Felipe Andrés González',
    scheduledDate: '13/12/2024',
    scheduledTime: '09:00',
    duration: '95 minutos',
    operatingRoom: 'Quirófano 3',
    currentTreatment: 'Hormona tiroidea, beta-bloqueantes',
    equipment: 'Bisturí armónico, neuromonitoring',
    notes: 'Bocio multinodular. Tiroidectomía subtotal.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, laringoscopia'
  },
  {
    id: 30,
    patientName: 'Matías Andrés Rivera',
    patientAge: 36,
    patientGender: 'Masculino',
    surgeryType: 'Cirugía ortopédica',
    specialty: 'Traumatología',
    surgeon: 'Dr. Cristóbal Aguirre',
    scheduledDate: '14/12/2024',
    scheduledTime: '07:00',
    duration: '130 minutos',
    operatingRoom: 'Quirófano 1',
    currentTreatment: 'Analgesia, antibióticos profilácticos',
    equipment: 'Prótesis articular, instrumental ortopédico',
    notes: 'Artroplastia de hombro. Rotura masiva del manguito.',
    riskLevel: 'ASA II',
    patientPreparation: 'Ayuno, preparación cutánea'
  }
])

const totalSurgeries = computed(() => pendingSurgeries.value.length)
const totalPages = computed(() => Math.ceil(totalSurgeries.value / itemsPerPage))

const currentPageSurgeries = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return pendingSurgeries.value.slice(start, end)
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

const viewDetails = (surgery) => {
  selectedSurgery.value = surgery
}

const closeDetails = () => {
  selectedSurgery.value = null
}

const goBack = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>