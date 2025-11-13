<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Casos Clínicos Especiales</h2>

    <!-- Clinical Cases Table -->
    <div class="overflow-x-auto mb-6">
      <table class="min-w-full bg-white">
        <thead class="bg-red-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Caso ID
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Paciente
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Enfermedad
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Médico Tratante
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Fecha de Hospitalización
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
          <tr v-for="clinicalCase in currentPageCases" :key="clinicalCase.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ clinicalCase.caseId }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ clinicalCase.patientName }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="font-medium">{{ clinicalCase.illness }}</div>
              <div class="text-xs text-gray-500">{{ clinicalCase.specialty }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ clinicalCase.attendingPhysician }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ clinicalCase.hospitalizationDate }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(clinicalCase.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ clinicalCase.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="viewDetails(clinicalCase)" class="text-blue-600 hover:text-blue-900">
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
        Mostrando {{ (currentPage - 1) * itemsPerPage + 1 }} a {{ Math.min(currentPage * itemsPerPage, totalCases) }} de {{ totalCases }} casos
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

    <!-- Clinical Case Details Modal -->
    <div v-if="selectedCase" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles del Caso Clínico</h3>
          <div class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div><strong>Caso ID:</strong> {{ selectedCase.caseId }}</div>
              <div><strong>Paciente:</strong> {{ selectedCase.patientName }}</div>
              <div><strong>Edad:</strong> {{ selectedCase.patientAge }} años</div>
              <div><strong>Género:</strong> {{ selectedCase.patientGender }}</div>
            </div>
            <div><strong>Enfermedad:</strong> {{ selectedCase.illness }}</div>
            <div><strong>Especialidad:</strong> {{ selectedCase.specialty }}</div>
            <div><strong>Tratamiento:</strong> {{ selectedCase.treatment }}</div>
            <div><strong>Médico Tratante:</strong> {{ selectedCase.attendingPhysician }}</div>
            <div><strong>Fecha de Hospitalización:</strong> {{ selectedCase.hospitalizationDate }}</div>
            <div><strong>Estado del Paciente:</strong> {{ selectedCase.status }}</div>
            <div><strong>Observaciones:</strong> {{ selectedCase.notes }}</div>
            <div><strong>Resultado Esperado:</strong> {{ selectedCase.expectedOutcome }}</div>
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
const selectedCase = ref(null)

// Mock clinical cases data - rare and complex medical cases
const clinicalCases = ref([
  {
    id: 1,
    caseId: 'CC-2024-001',
    patientName: 'María Elena Vargas',
    patientAge: 34,
    patientGender: 'Femenino',
    illness: 'Síndrome de Guillain-Barré variante Miller-Fisher',
    specialty: 'Neurología',
    treatment: 'Inmunoglobulina intravenosa, plasmaféresis, soporte ventilatorio',
    attendingPhysician: 'Dr. Roberto Mendoza',
    hospitalizationDate: '15/10/2024',
    status: 'En tratamiento intensivo',
    notes: 'Caso extremadamente raro con afectación de nervios craneales. Paciente presenta oftalmoplejía, ataxia y arreflexia.',
    expectedOutcome: 'Recuperación completa en 3-6 meses'
  },
  {
    id: 2,
    caseId: 'CC-2024-002',
    patientName: 'Carlos Alberto Ruiz',
    patientAge: 28,
    patientGender: 'Masculino',
    illness: 'Enfermedad de Fabry con afectación cardíaca',
    specialty: 'Genética Médica',
    treatment: 'Enzima reemplazo (agalsidasa beta), manejo cardiológico especializado',
    attendingPhysician: 'Dra. Ana María Torres',
    hospitalizationDate: '22/10/2024',
    status: 'Estable',
    notes: 'Deficiencia de alfa-galactosidasa A. Primer caso identificado en la familia.',
    expectedOutcome: 'Manejo crónico con terapia enzimática'
  },
  {
    id: 3,
    caseId: 'CC-2024-003',
    patientName: 'Lucía Fernanda Gómez',
    patientAge: 45,
    patientGender: 'Femenino',
    illness: 'Síndrome de Churg-Strauss con afectación renal',
    specialty: 'Reumatología',
    treatment: 'Corticosteroides, ciclofosfamida, diálisis temporal',
    attendingPhysician: 'Dr. Javier Hernández',
    hospitalizationDate: '28/10/2024',
    status: 'Crítico',
    notes: 'Vasculitis necrotizante con granulomas. Afectación multiorgánica severa.',
    expectedOutcome: 'Pronóstico reservado'
  },
  {
    id: 4,
    caseId: 'CC-2024-004',
    patientName: 'Miguel Ángel Sánchez',
    patientAge: 52,
    patientGender: 'Masculino',
    illness: 'Amiloidosis sistémica AL con afectación cardíaca',
    specialty: 'Hematología',
    treatment: 'Quimioterapia (bortezomib, ciclofosfamida, dexametasona), trasplante autólogo',
    attendingPhysician: 'Dra. Patricia López',
    hospitalizationDate: '03/11/2024',
    status: 'En evaluación',
    notes: 'Acumulación de cadenas ligeras de inmunoglobulinas. Caso de presentación atípica.',
    expectedOutcome: 'Trasplante de células madre hematopoyéticas'
  },
  {
    id: 5,
    caseId: 'CC-2024-005',
    patientName: 'Isabella Cristina Morales',
    patientAge: 19,
    patientGender: 'Femenino',
    illness: 'Síndrome de Ehlers-Danlos tipo vascular',
    specialty: 'Genética Médica',
    treatment: 'Manejo conservador, celiprolol, soporte multidisciplinario',
    attendingPhysician: 'Dr. Fernando García',
    hospitalizationDate: '08/11/2024',
    status: 'Estable',
    notes: 'Mutación en COL3A1. Alto riesgo de ruptura arterial espontánea.',
    expectedOutcome: 'Seguimiento de por vida'
  },
  {
    id: 6,
    caseId: 'CC-2024-006',
    patientName: 'Diego Alejandro Castro',
    patientAge: 31,
    patientGender: 'Masculino',
    illness: 'Enfermedad de Wilson con crisis neurológicas',
    specialty: 'Hepatología',
    treatment: 'Quelantes de cobre (trientina), zinc, manejo de crisis neurológicas',
    attendingPhysician: 'Dra. Carolina Jiménez',
    hospitalizationDate: '12/11/2024',
    status: 'En tratamiento',
    notes: 'Acumulación de cobre. Presentación neurológica severa con distonía.',
    expectedOutcome: 'Estabilización neurológica'
  },
  {
    id: 7,
    caseId: 'CC-2024-007',
    patientName: 'Valentina Sofía Ortega',
    patientAge: 67,
    patientGender: 'Femenino',
    illness: 'Paraproteinemia monoclonal de significado renal',
    specialty: 'Nefrología',
    treatment: 'Bortezomib, dexametasona, hemodiálisis, evaluación para trasplante',
    attendingPhysician: 'Dr. Luis Alberto Peña',
    hospitalizationDate: '18/11/2024',
    status: 'En diálisis',
    notes: 'Daño renal por cadenas ligeras. Caso refractario a tratamientos convencionales.',
    expectedOutcome: 'Trasplante renal'
  },
  {
    id: 8,
    caseId: 'CC-2024-008',
    patientName: 'Sebastián Nicolás Vega',
    patientAge: 23,
    patientGender: 'Masculino',
    illness: 'Síndrome de Marfan con disección aórtica',
    specialty: 'Cardiología',
    treatment: 'Cirugía de aorta ascendente, beta-bloqueantes, seguimiento genético',
    attendingPhysician: 'Dr. Mariana Álvarez',
    hospitalizationDate: '25/11/2024',
    status: 'Post-operatorio',
    notes: 'Mutación en FBN1. Disección de aorta tipo A. Caso familiar.',
    expectedOutcome: 'Recuperación completa'
  },
  {
    id: 9,
    caseId: 'CC-2024-009',
    patientName: 'Camila Andrea Flores',
    patientAge: 38,
    patientGender: 'Femenino',
    illness: 'Esclerosis lateral amiotrófica con inicio bulbar',
    specialty: 'Neurología',
    treatment: 'Riluzol, soporte nutricional, ventilación no invasiva',
    attendingPhysician: 'Dr. Andrés Felipe Rojas',
    hospitalizationDate: '02/12/2024',
    status: 'En manejo paliativo',
    notes: 'Progresión rápida. Dificultad para deglutir y hablar.',
    expectedOutcome: 'Manejo sintomático'
  },
  {
    id: 10,
    caseId: 'CC-2024-010',
    patientName: 'Mateo José Ramírez',
    patientAge: 41,
    patientGender: 'Masculino',
    illness: 'Hemocromatosis hereditaria con cirrosis',
    specialty: 'Hepatología',
    treatment: 'Flebotomías terapéuticas, quelantes de hierro, evaluación para trasplante',
    attendingPhysician: 'Dra. Gabriela Silva',
    hospitalizationDate: '09/12/2024',
    status: 'En tratamiento',
    notes: 'Sobrecarga férrica severa. Mutación homocigota C282Y.',
    expectedOutcome: 'Estabilización hepática'
  },
  {
    id: 11,
    caseId: 'CC-2024-011',
    patientName: 'Antonia Isabel Delgado',
    patientAge: 55,
    patientGender: 'Femenino',
    illness: 'Síndrome de Sjögren con afectación pulmonar',
    specialty: 'Reumatología',
    treatment: 'Rituximab, corticoides, oxigenoterapia, rehabilitación pulmonar',
    attendingPhysician: 'Dr. Pablo Enrique Soto',
    hospitalizationDate: '15/12/2024',
    status: 'En rehabilitación',
    notes: 'Enfermedad autoinmune con fibrosis pulmonar intersticial.',
    expectedOutcome: 'Mejoría funcional'
  },
  {
    id: 12,
    caseId: 'CC-2024-012',
    patientName: 'Emiliano David Herrera',
    patientAge: 29,
    patientGender: 'Masculino',
    illness: 'Porfiria aguda intermitente',
    specialty: 'Hematología',
    treatment: 'Hemoarginato, glucosa intravenosa, analgesia, soporte multidisciplinario',
    attendingPhysician: 'Dra. Valentina Muñoz',
    hospitalizationDate: '22/12/2024',
    status: 'En recuperación',
    notes: 'Crisis porfirica severa con parálisis. Deficiencia de PBG desaminasa.',
    expectedOutcome: 'Recuperación neurológica completa'
  },
  {
    id: 13,
    caseId: 'CC-2024-013',
    patientName: 'Renata Carolina Paredes',
    patientAge: 33,
    patientGender: 'Femenino',
    illness: 'Síndrome de Goodpasture',
    specialty: 'Nefrología',
    treatment: 'Plasmaféresis, corticoides, ciclofosfamida, diálisis',
    attendingPhysician: 'Dr. Cristóbal Aguirre',
    hospitalizationDate: '28/12/2024',
    status: 'Crítico',
    notes: 'Glomerulonefritis rápidamente progresiva con hemorragia pulmonar.',
    expectedOutcome: 'Pronóstico reservado'
  },
  {
    id: 14,
    caseId: 'CC-2024-014',
    patientName: 'Thiago Andrés Molina',
    patientAge: 26,
    patientGender: 'Masculino',
    illness: 'Enfermedad de Gaucher tipo 1 con afectación ósea',
    specialty: 'Genética Médica',
    treatment: 'Enzima reemplazo (imiglucerasa), manejo del dolor óseo',
    attendingPhysician: 'Dra. Francisca Elena Reyes',
    hospitalizationDate: '05/01/2025',
    status: 'Estable',
    notes: 'Deficiencia de glucocerebrosidasa. Dolor óseo severo refractario.',
    expectedOutcome: 'Control sintomático'
  },
  {
    id: 15,
    caseId: 'CC-2024-015',
    patientName: 'Juliana Paz Contreras',
    patientAge: 47,
    patientGender: 'Femenino',
    illness: 'Mastocitosis sistémica agresiva',
    specialty: 'Hematología',
    treatment: 'Inhibidores de tirosina quinasa, cladribina, soporte transfusional',
    attendingPhysician: 'Dr. Ignacio Benjamín Cortés',
    hospitalizationDate: '12/01/2025',
    status: 'En tratamiento',
    notes: 'Proliferación clonal de mastocitos. Presentación agresiva.',
    expectedOutcome: 'Control de la enfermedad'
  },
  {
    id: 16,
    caseId: 'CC-2024-016',
    patientName: 'Leonardo Gabriel Fuentes',
    patientAge: 35,
    patientGender: 'Masculino',
    illness: 'Síndrome de Alport con sordera',
    specialty: 'Nefrología',
    treatment: 'Manejo conservador, evaluación para trasplante renal, audífonos',
    attendingPhysician: 'Dra. Antonia Loreto Vega',
    hospitalizationDate: '18/01/2025',
    status: 'En seguimiento',
    notes: 'Nefropatía hereditaria con sordera neurosensorial.',
    expectedOutcome: 'Trasplante renal eventual'
  },
  {
    id: 17,
    caseId: 'CC-2024-017',
    patientName: 'Bianca Valentina Navarro',
    patientAge: 22,
    patientGender: 'Femenino',
    illness: 'Enfermedad de Huntington juvenil',
    specialty: 'Neurología',
    treatment: 'Manejo sintomático, tetrabenazina, soporte psicológico',
    attendingPhysician: 'Dr. Matías Alejandro Palma',
    hospitalizationDate: '25/01/2025',
    status: 'En manejo ambulatorio',
    notes: 'Inicio temprano de enfermedad de Huntington. Caso familiar.',
    expectedOutcome: 'Control de síntomas'
  },
  {
    id: 18,
    caseId: 'CC-2024-018',
    patientName: 'Felipe Andrés Castillo',
    patientAge: 58,
    patientGender: 'Masculino',
    illness: 'Amiloidosis ATTR con cardiomiopatía',
    specialty: 'Cardiología',
    treatment: 'Tafamidis, manejo cardiológico avanzado, evaluación para trasplante',
    attendingPhysician: 'Dra. Constanza Isabel Lagos',
    hospitalizationDate: '02/02/2025',
    status: 'En evaluación',
    notes: 'Amiloidosis por transtiretina. Afectación cardíaca severa.',
    expectedOutcome: 'Trasplante cardíaco'
  },
  {
    id: 19,
    caseId: 'CC-2024-019',
    patientName: 'Amanda Carolina Silva',
    patientAge: 39,
    patientGender: 'Femenino',
    illness: 'Síndrome de POEMS',
    specialty: 'Hematología',
    treatment: 'Radioterapia, talidomida, dexametasona, soporte multidisciplinario',
    attendingPhysician: 'Dr. Benjamín Rodrigo Poblete',
    hospitalizationDate: '09/02/2025',
    status: 'En tratamiento',
    notes: 'Síndrome paraneoplásico con mieloma. Presentación clásica.',
    expectedOutcome: 'Respuesta al tratamiento'
  },
  {
    id: 20,
    caseId: 'CC-2024-020',
    patientName: 'Joaquín Ignacio Morales',
    patientAge: 31,
    patientGender: 'Masculino',
    illness: 'Enfermedad de Fabry con accidente cerebrovascular',
    specialty: 'Neurología',
    treatment: 'Enzima reemplazo, manejo cerebrovascular secundario',
    attendingPhysician: 'Dra. Trinidad Paz Guzmán',
    hospitalizationDate: '15/02/2025',
    status: 'En rehabilitación',
    notes: 'Accidente cerebrovascular isquémico por enfermedad de Fabry.',
    expectedOutcome: 'Recuperación neurológica'
  },
  {
    id: 21,
    caseId: 'CC-2024-021',
    patientName: 'Catalina Andrea Rojas',
    patientAge: 44,
    patientGender: 'Femenino',
    illness: 'Síndrome de Churg-Strauss refractario',
    specialty: 'Reumatología',
    treatment: 'Rituximab, mepolizumab, corticoides, plasmaféresis',
    attendingPhysician: 'Dr. Vicente Antonio Medina',
    hospitalizationDate: '22/02/2025',
    status: 'En tratamiento',
    notes: 'Vasculitis refractaria a tratamientos convencionales.',
    expectedOutcome: 'Inducción de remisión'
  },
  {
    id: 22,
    caseId: 'CC-2024-022',
    patientName: 'Tomás Eduardo Vargas',
    patientAge: 27,
    patientGender: 'Masculino',
    illness: 'Porfiria cutánea tarda homocigota',
    specialty: 'Dermatología',
    treatment: 'Flebotomías, hidroxicloroquina, protección solar estricta',
    attendingPhysician: 'Dra. Macarena Paz Quintana',
    hospitalizationDate: '28/02/2025',
    status: 'Estable',
    notes: 'Forma homocigota rara de porfiria cutánea tarda.',
    expectedOutcome: 'Control de síntomas'
  },
  {
    id: 23,
    caseId: 'CC-2024-023',
    patientName: 'Isidora Paz González',
    patientAge: 51,
    patientGender: 'Femenino',
    illness: 'Amiloidosis AL con macroglosia',
    specialty: 'Hematología',
    treatment: 'Bortezomib, ciclofosfamida, dexametasona, evaluación para trasplante',
    attendingPhysician: 'Dr. Cristián Andrés Muñoz',
    hospitalizationDate: '05/03/2025',
    status: 'En tratamiento',
    notes: 'Amiloidosis con afectación lingual prominente.',
    expectedOutcome: 'Trasplante autólogo'
  },
  {
    id: 24,
    caseId: 'CC-2024-024',
    patientName: 'Maximiliano José Torres',
    patientAge: 36,
    patientGender: 'Masculino',
    illness: 'Síndrome de Marfan con neumonectomía previa',
    specialty: 'Cirugía Torácica',
    treatment: 'Seguimiento post-neumonectomía, manejo cardiovascular',
    attendingPhysician: 'Dr. Rodrigo Sebastián Araya',
    hospitalizationDate: '12/03/2025',
    status: 'En seguimiento',
    notes: 'Neumonectomía por hemoptisis masiva en paciente con Marfan.',
    expectedOutcome: 'Estabilización cardiovascular'
  },
  {
    id: 25,
    caseId: 'CC-2024-025',
    patientName: 'Francisca Antonia López',
    patientAge: 42,
    patientGender: 'Femenino',
    illness: 'Enfermedad de Wilson con crisis hepática',
    specialty: 'Hepatología',
    treatment: 'Trientina, zinc, soporte hepático, evaluación para trasplante',
    attendingPhysician: 'Dra. Javiera Paz Rodríguez',
    hospitalizationDate: '18/03/2025',
    status: 'En lista de trasplante',
    notes: 'Descompensación hepática aguda en enfermedad de Wilson.',
    expectedOutcome: 'Trasplante hepático'
  },
  {
    id: 26,
    caseId: 'CC-2024-026',
    patientName: 'Agustín Felipe Herrera',
    patientAge: 24,
    patientGender: 'Masculino',
    illness: 'Hemofilia A severa con inhibidores',
    specialty: 'Hematología',
    treatment: 'Bypassing agents, inmunotolerancia, profilaxis',
    attendingPhysician: 'Dr. Nicolás Andrés Valdés',
    hospitalizationDate: '25/03/2025',
    status: 'En tratamiento',
    notes: 'Desarrollo de inhibidores contra factor VIII.',
    expectedOutcome: 'Eliminación de inhibidores'
  },
  {
    id: 27,
    caseId: 'CC-2024-027',
    patientName: 'Pilar Andrea Sánchez',
    patientAge: 49,
    patientGender: 'Femenino',
    illness: 'Síndrome de Sjögren con linfoma MALT',
    specialty: 'Reumatología',
    treatment: 'Rituximab, evaluación oncológica, manejo multidisciplinario',
    attendingPhysician: 'Dra. Carolina Paz Espinoza',
    hospitalizationDate: '02/04/2025',
    status: 'En evaluación',
    notes: 'Linfoma MALT asociado a Sjögren. Caso complejo.',
    expectedOutcome: 'Tratamiento oncológico'
  },
  {
    id: 28,
    caseId: 'CC-2024-028',
    patientName: 'Diego Patricio Morales',
    patientAge: 33,
    patientGender: 'Masculino',
    illness: 'Enfermedad de Gaucher tipo 3',
    specialty: 'Genética Médica',
    treatment: 'Enzima reemplazo, manejo neurológico, soporte multidisciplinario',
    attendingPhysician: 'Dr. Sebastián Ignacio Flores',
    hospitalizationDate: '09/04/2025',
    status: 'En seguimiento',
    notes: 'Forma neurológica de Gaucher. Caso pediátrico tardío.',
    expectedOutcome: 'Estabilización neurológica'
  },
  {
    id: 29,
    caseId: 'CC-2024-029',
    patientName: 'Valentina Paz Cortés',
    patientAge: 37,
    patientGender: 'Femenino',
    illness: 'Amiloidosis ATTRm con polineuropatía',
    specialty: 'Neurología',
    treatment: 'Patisirán, manejo sintomático del dolor, rehabilitación',
    attendingPhysician: 'Dra. Antonia Loreto Vega',
    hospitalizationDate: '15/04/2025',
    status: 'En tratamiento',
    notes: 'Amiloidosis familiar con afectación neurológica severa.',
    expectedOutcome: 'Estabilización neurológica'
  },
  {
    id: 30,
    caseId: 'CC-2024-030',
    patientName: 'Matías Andrés Rivera',
    patientAge: 29,
    patientGender: 'Masculino',
    illness: 'Porfiria variegata con ataques agudos',
    specialty: 'Hematología',
    treatment: 'Hemoarginato, glucosa, analgesia, profilaxis',
    attendingPhysician: 'Dr. Felipe Andrés González',
    hospitalizationDate: '22/04/2025',
    status: 'En recuperación',
    notes: 'Crisis porfírica severa. Mutación R59W.',
    expectedOutcome: 'Prevención de crisis'
  }
])

const totalCases = computed(() => clinicalCases.value.length)
const totalPages = computed(() => Math.ceil(totalCases.value / itemsPerPage))

const currentPageCases = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return clinicalCases.value.slice(start, end)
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
    case 'En tratamiento':
      return 'bg-blue-100 text-blue-800'
    case 'Crítico':
      return 'bg-red-100 text-red-800'
    case 'En recuperación':
      return 'bg-yellow-100 text-yellow-800'
    case 'En evaluación':
      return 'bg-purple-100 text-purple-800'
    case 'En seguimiento':
      return 'bg-indigo-100 text-indigo-800'
    case 'Post-operatorio':
      return 'bg-pink-100 text-pink-800'
    case 'En rehabilitación':
      return 'bg-teal-100 text-teal-800'
    case 'En manejo paliativo':
      return 'bg-gray-100 text-gray-800'
    case 'En diálisis':
      return 'bg-orange-100 text-orange-800'
    case 'En lista de trasplante':
      return 'bg-cyan-100 text-cyan-800'
    case 'En tratamiento intensivo':
      return 'bg-red-200 text-red-900'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const viewDetails = (clinicalCase) => {
  selectedCase.value = clinicalCase
}

const closeDetails = () => {
  selectedCase.value = null
}

const goBack = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>