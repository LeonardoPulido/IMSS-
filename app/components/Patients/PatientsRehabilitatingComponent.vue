<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Pacientes en Rehabilitación</h2>

    <!-- Rehabilitation Patients Table -->
    <div class="overflow-x-auto mb-6">
      <table class="min-w-full bg-white">
        <thead class="bg-red-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Paciente
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Edad
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Tipo de Rehabilitación
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Duración
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Estado
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Fecha de Inicio
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Especialista
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Acciones
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="patient in currentPagePatients" :key="patient.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ patient.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.age }} años
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="font-medium">{{ patient.rehabilitationType }}</div>
              <div class="text-xs text-gray-500">{{ patient.specialty }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.duration }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(patient.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ patient.status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.startDate }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.specialist }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
              <button @click="viewDetails(patient)" class="text-blue-600 hover:text-blue-900">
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
      <button @click="goBack" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
        ← Regresar al Panel del Médico
      </button>
    </div>

    <!-- Patient Details Modal -->
    <div v-if="selectedPatient" class="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50" @click="closeDetails">
      <div class="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white" @click.stop>
        <div class="mt-3">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles del Paciente en Rehabilitación</h3>
          <div class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div><strong>Nombre:</strong> {{ selectedPatient.name }}</div>
              <div><strong>Edad:</strong> {{ selectedPatient.age }} años</div>
              <div><strong>Género:</strong> {{ selectedPatient.gender }}</div>
              <div><strong>Diagnóstico Principal:</strong> {{ selectedPatient.diagnosis }}</div>
            </div>
            <div><strong>Tipo de Rehabilitación:</strong> {{ selectedPatient.rehabilitationType }}</div>
            <div><strong>Especialidad:</strong> {{ selectedPatient.specialty }}</div>
            <div><strong>Duración Estimada:</strong> {{ selectedPatient.duration }}</div>
            <div><strong>Fecha de Inicio:</strong> {{ selectedPatient.startDate }}</div>
            <div><strong>Especialista a Cargo:</strong> {{ selectedPatient.specialist }}</div>
            <div><strong>Estado Actual:</strong> {{ selectedPatient.status }}</div>
            <div><strong>Objetivos de Rehabilitación:</strong> {{ selectedPatient.goals }}</div>
            <div><strong>Observaciones:</strong> {{ selectedPatient.notes }}</div>
            <div><strong>Próxima Sesión:</strong> {{ selectedPatient.nextSession }}</div>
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
const selectedPatient = ref(null)

// Mock rehabilitation patients data
const rehabilitationPatients = ref([
  {
    id: 1,
    name: 'María Elena Rodríguez',
    age: 45,
    gender: 'Femenino',
    diagnosis: 'Accidente cerebrovascular isquémico',
    rehabilitationType: 'Rehabilitación Neurológica',
    specialty: 'Fisioterapia Neurológica',
    duration: '12 semanas',
    status: 'En progreso',
    startDate: '15/10/2024',
    specialist: 'Dra. Ana María López',
    goals: 'Recuperar movilidad en extremidad superior derecha, mejorar equilibrio',
    notes: 'Buen progreso en las primeras 4 semanas. Continuar con ejercicios diarios.',
    nextSession: '25/11/2024'
  },
  {
    id: 2,
    name: 'Carlos Alberto Mendoza',
    age: 32,
    gender: 'Masculino',
    diagnosis: 'Fractura de fémur con osteosíntesis',
    rehabilitationType: 'Rehabilitación Ortopédica',
    specialty: 'Fisioterapia Traumatológica',
    duration: '8 semanas',
    status: 'En progreso',
    startDate: '22/10/2024',
    specialist: 'Dr. Javier Hernández',
    goals: 'Recuperar fuerza muscular, mejorar marcha sin apoyo',
    notes: 'Paciente motivado. Dolor controlado con medicación.',
    nextSession: '28/11/2024'
  },
  {
    id: 3,
    name: 'Ana Patricia García',
    age: 58,
    gender: 'Femenino',
    diagnosis: 'Artroplastia total de cadera',
    rehabilitationType: 'Rehabilitación Post-quirúrgica',
    specialty: 'Fisioterapia Ortopédica',
    duration: '6 semanas',
    status: 'En progreso',
    startDate: '28/10/2024',
    specialist: 'Dra. Carmen Torres',
    goals: 'Recuperar rango de movimiento, fortalecer musculatura',
    notes: 'Excelente evolución post-operatoria. Independiente para AVD.',
    nextSession: '30/11/2024'
  },
  {
    id: 4,
    name: 'Luis Fernando Sánchez',
    age: 29,
    gender: 'Masculino',
    diagnosis: 'Lesión medular incompleta C5-C6',
    rehabilitationType: 'Rehabilitación Neurológica Avanzada',
    specialty: 'Fisioterapia Neurológica',
    duration: '24 semanas',
    status: 'En progreso',
    startDate: '03/11/2024',
    specialist: 'Dr. Roberto Díaz',
    goals: 'Recuperar función de extremidades superiores, independencia funcional',
    notes: 'Progreso lento pero constante. Requiere apoyo psicológico.',
    nextSession: '02/12/2024'
  },
  {
    id: 5,
    name: 'Rosa María Flores',
    age: 67,
    gender: 'Femenino',
    diagnosis: 'Reemplazo total de rodilla bilateral',
    rehabilitationType: 'Rehabilitación Ortopédica',
    specialty: 'Fisioterapia Articular',
    duration: '10 semanas',
    status: 'En progreso',
    startDate: '08/11/2024',
    specialist: 'Dra. Patricia Morales',
    goals: 'Recuperar movilidad articular, eliminar dolor',
    notes: 'Paciente con osteoartritis severa. Buen cumplimiento terapéutico.',
    nextSession: '05/12/2024'
  },
  {
    id: 6,
    name: 'Miguel Ángel Ramírez',
    age: 41,
    gender: 'Masculino',
    diagnosis: 'Infarto agudo al miocardio con rehabilitación cardíaca',
    rehabilitationType: 'Rehabilitación Cardíaca',
    specialty: 'Fisioterapia Cardiovascular',
    duration: '12 semanas',
    status: 'En progreso',
    startDate: '12/11/2024',
    specialist: 'Dr. Francisco Castro',
    goals: 'Mejorar capacidad funcional, controlar factores de riesgo',
    notes: 'Paciente estable cardiovascularmente. Incorporar ejercicio gradual.',
    nextSession: '08/12/2024'
  },
  {
    id: 7,
    name: 'Elena Cristina Vargas',
    age: 35,
    gender: 'Femenino',
    diagnosis: 'Lesión de ligamento cruzado anterior',
    rehabilitationType: 'Rehabilitación Deportiva',
    specialty: 'Fisioterapia Deportiva',
    duration: '16 semanas',
    status: 'En progreso',
    startDate: '18/11/2024',
    specialist: 'Dr. Andrés Silva',
    goals: 'Recuperar estabilidad articular, retornar a actividad deportiva',
    notes: 'Atleta profesional. Protocolo acelerado de rehabilitación.',
    nextSession: '12/12/2024'
  },
  {
    id: 8,
    name: 'José Antonio González',
    age: 52,
    gender: 'Masculino',
    diagnosis: 'Neumonía grave con debilidad muscular',
    rehabilitationType: 'Rehabilitación Respiratoria',
    specialty: 'Fisioterapia Respiratoria',
    duration: '8 semanas',
    status: 'En progreso',
    startDate: '25/11/2024',
    specialist: 'Dra. María José Ruiz',
    goals: 'Mejorar capacidad respiratoria, fortalecer musculatura',
    notes: 'Recuperación de COVID-19 prolongado. Requirió ventilación mecánica.',
    nextSession: '15/12/2024'
  },
  {
    id: 9,
    name: 'Isabel Cristina Herrera',
    age: 28,
    gender: 'Femenino',
    diagnosis: 'Parálisis facial periférica',
    rehabilitationType: 'Rehabilitación Neurológica',
    specialty: 'Fisioterapia Craneofacial',
    duration: '6 semanas',
    status: 'En progreso',
    startDate: '02/12/2024',
    specialist: 'Dra. Carolina Jiménez',
    goals: 'Recuperar simetría facial, mejorar función masticatoria',
    notes: 'Parálisis de Bell idiopática. Tratamiento con prednisona completado.',
    nextSession: '18/12/2024'
  },
  {
    id: 10,
    name: 'Francisco Javier Morales',
    age: 63,
    gender: 'Masculino',
    diagnosis: 'Amputación transtibial derecha',
    rehabilitationType: 'Rehabilitación Protésica',
    specialty: 'Fisioterapia Protésica',
    duration: '20 semanas',
    status: 'En progreso',
    startDate: '08/12/2024',
    specialist: 'Dr. Pablo Enrique Soto',
    goals: 'Adaptación a prótesis, marcha independiente',
    notes: 'Amputación por diabetes mellitus. Candidato a prótesis.',
    nextSession: '22/12/2024'
  },
  {
    id: 11,
    name: 'Teresa del Carmen López',
    age: 49,
    gender: 'Femenino',
    diagnosis: 'Esguince cervical whiplash',
    rehabilitationType: 'Rehabilitación Traumatológica',
    specialty: 'Fisioterapia Cervical',
    duration: '4 semanas',
    status: 'Completado',
    startDate: '15/12/2024',
    specialist: 'Dr. Cristóbal Aguirre',
    goals: 'Eliminar dolor cervical, recuperar movilidad',
    notes: 'Accidente de tránsito. Recuperación completa lograda.',
    nextSession: 'Completado'
  },
  {
    id: 12,
    name: 'Diego Alejandro Castro',
    age: 36,
    gender: 'Masculino',
    diagnosis: 'Hernia discal lumbar con radiculopatía',
    rehabilitationType: 'Rehabilitación del Raquis',
    specialty: 'Fisioterapia Vertebral',
    duration: '10 semanas',
    status: 'En progreso',
    startDate: '22/12/2024',
    specialist: 'Dra. Antonia Loreto Vega',
    goals: 'Eliminar dolor radicular, fortalecer musculatura paravertebral',
    notes: 'Tratamiento conservador exitoso. Evitar cirugía por ahora.',
    nextSession: '28/12/2024'
  },
  {
    id: 13,
    name: 'Valentina Paz González',
    age: 24,
    gender: 'Femenino',
    diagnosis: 'Quemadura de segundo grado en extremidad superior',
    rehabilitationType: 'Rehabilitación de Quemaduras',
    specialty: 'Fisioterapia Dermatológica',
    duration: '8 semanas',
    status: 'En progreso',
    startDate: '28/12/2024',
    specialist: 'Dra. Javiera Paz Rodríguez',
    goals: 'Prevenir contracturas, recuperar funcionalidad',
    notes: 'Quemadura por accidente doméstico. Cicatrización adecuada.',
    nextSession: '02/01/2025'
  },
  {
    id: 14,
    name: 'Sebastián Ignacio Flores',
    age: 31,
    gender: 'Masculino',
    diagnosis: 'Lesión del manguito rotador',
    rehabilitationType: 'Rehabilitación Ortopédica',
    specialty: 'Fisioterapia del Hombro',
    duration: '12 semanas',
    status: 'En progreso',
    startDate: '05/01/2025',
    specialist: 'Dr. Nicolás Andrés Valdés',
    goals: 'Recuperar arco de movimiento, fortalecer rotadores',
    notes: 'Lesión deportiva. Tratamiento conservador inicialmente.',
    nextSession: '08/01/2025'
  },
  {
    id: 15,
    name: 'Camila Andrea Rojas',
    age: 42,
    gender: 'Femenino',
    diagnosis: 'Fibromialgia con debilidad generalizada',
    rehabilitationType: 'Rehabilitación del Dolor Crónico',
    specialty: 'Fisioterapia del Dolor',
    duration: '16 semanas',
    status: 'En progreso',
    startDate: '12/01/2025',
    specialist: 'Dra. Carolina Paz Espinoza',
    goals: 'Mejorar tolerancia al ejercicio, reducir dolor',
    notes: 'Síndrome de dolor crónico. Enfoque multidisciplinario.',
    nextSession: '15/01/2025'
  },
  {
    id: 16,
    name: 'Matías Andrés Rivera',
    age: 55,
    gender: 'Masculino',
    diagnosis: 'Artroplastia total de rodilla',
    rehabilitationType: 'Rehabilitación Post-quirúrgica',
    specialty: 'Fisioterapia Articular',
    duration: '8 semanas',
    status: 'En progreso',
    startDate: '18/01/2025',
    specialist: 'Dr. Felipe Andrés González',
    goals: 'Recuperar movilidad, fortalecer cuádriceps',
    notes: 'Cirugía electiva por gonartrosis severa.',
    nextSession: '22/01/2025'
  },
  {
    id: 17,
    name: 'Francisca Antonia Sánchez',
    age: 39,
    gender: 'Femenino',
    diagnosis: 'Lesión del tendón de Aquiles',
    rehabilitationType: 'Rehabilitación Traumatológica',
    specialty: 'Fisioterapia del Tobillo',
    duration: '14 semanas',
    status: 'En progreso',
    startDate: '25/01/2025',
    specialist: 'Dra. Antonia Loreto Vega',
    goals: 'Recuperar fuerza del gastrocnemio, mejorar propiocepción',
    notes: 'Ruptura completa tratada quirúrgicamente.',
    nextSession: '28/01/2025'
  },
  {
    id: 18,
    name: 'Leonardo Gabriel Fuentes',
    age: 47,
    gender: 'Masculino',
    diagnosis: 'Accidente cerebrovascular hemorrágico',
    rehabilitationType: 'Rehabilitación Neurológica Intensiva',
    specialty: 'Fisioterapia Neurológica',
    duration: '20 semanas',
    status: 'En progreso',
    startDate: '02/02/2025',
    specialist: 'Dr. Cristóbal Aguirre',
    goals: 'Recuperar función motora, mejorar comunicación',
    notes: 'Afectación hemisférica derecha. Rehabilitación intensiva.',
    nextSession: '05/02/2025'
  },
  {
    id: 19,
    name: 'Bianca Valentina Navarro',
    age: 33,
    gender: 'Femenino',
    diagnosis: 'Fractura de tobillo trimalleolar',
    rehabilitationType: 'Rehabilitación Ortopédica',
    specialty: 'Fisioterapia del Tobillo',
    duration: '10 semanas',
    status: 'En progreso',
    startDate: '09/02/2025',
    specialist: 'Dr. Pablo Enrique Soto',
    goals: 'Recuperar estabilidad articular, marcha normal',
    notes: 'Fractura compleja tratada con osteosíntesis.',
    nextSession: '12/02/2025'
  },
  {
    id: 20,
    name: 'Tomás Eduardo Vargas',
    age: 61,
    gender: 'Masculino',
    diagnosis: 'Enfermedad pulmonar obstructiva crónica',
    rehabilitationType: 'Rehabilitación Respiratoria',
    specialty: 'Fisioterapia Respiratoria',
    duration: '12 semanas',
    status: 'En progreso',
    startDate: '15/02/2025',
    specialist: 'Dra. Javiera Paz Rodríguez',
    goals: 'Mejorar tolerancia al ejercicio, técnica de respiración',
    notes: 'EPOC severa. Incorporar ejercicio físico supervisado.',
    nextSession: '18/02/2025'
  },
  {
    id: 21,
    name: 'Isidora Paz González',
    age: 27,
    gender: 'Femenino',
    diagnosis: 'Lesión meniscal medial',
    rehabilitationType: 'Rehabilitación Artroscópica',
    specialty: 'Fisioterapia Articular',
    duration: '6 semanas',
    status: 'Completado',
    startDate: '22/02/2025',
    specialist: 'Dr. Nicolás Andrés Valdés',
    goals: 'Recuperar rango articular, fortalecer isquiotibiales',
    notes: 'Artroscopía exitosa. Recuperación completa lograda.',
    nextSession: 'Completado'
  },
  {
    id: 22,
    name: 'Maximiliano José Torres',
    age: 44,
    gender: 'Masculino',
    diagnosis: 'Tendinitis calcificante del hombro',
    rehabilitationType: 'Rehabilitación del Hombro',
    specialty: 'Fisioterapia Musculoesquelética',
    duration: '8 semanas',
    status: 'En progreso',
    startDate: '28/02/2025',
    specialist: 'Dra. Carolina Paz Espinoza',
    goals: 'Eliminar dolor, recuperar movilidad completa',
    notes: 'Tratamiento conservador con ondas de choque.',
    nextSession: '02/03/2025'
  },
  {
    id: 23,
    name: 'Catalina Andrea Rojas',
    age: 51,
    gender: 'Femenino',
    diagnosis: 'Rehabilitación post COVID-19',
    rehabilitationType: 'Rehabilitación Post-Infecciosa',
    specialty: 'Fisioterapia Respiratoria',
    duration: '10 semanas',
    status: 'En progreso',
    startDate: '05/03/2025',
    specialist: 'Dr. Felipe Andrés González',
    goals: 'Recuperar capacidad funcional, fortalecer musculatura',
    notes: 'Secuelas de COVID-19 grave. Debilidad generalizada.',
    nextSession: '08/03/2025'
  },
  {
    id: 24,
    name: 'Agustín Felipe Herrera',
    age: 38,
    gender: 'Masculino',
    diagnosis: 'Síndrome del túnel carpiano',
    rehabilitationType: 'Rehabilitación de la Mano',
    specialty: 'Fisioterapia de Miembros Superiores',
    duration: '6 semanas',
    status: 'En progreso',
    startDate: '12/03/2025',
    specialist: 'Dra. Antonia Loreto Vega',
    goals: 'Eliminar parestesias, recuperar fuerza de pinza',
    notes: 'Tratamiento conservador inicialmente. Evaluar cirugía.',
    nextSession: '15/03/2025'
  },
  {
    id: 25,
    name: 'Valentina Paz Cortés',
    age: 29,
    gender: 'Femenino',
    diagnosis: 'Distensión de ligamentos laterales de tobillo',
    rehabilitationType: 'Rehabilitación Traumatológica',
    specialty: 'Fisioterapia del Tobillo',
    duration: '4 semanas',
    status: 'Completado',
    startDate: '18/03/2025',
    specialist: 'Dr. Cristóbal Aguirre',
    goals: 'Recuperar estabilidad, prevenir recidiva',
    notes: 'Lesión deportiva grado II. Recuperación exitosa.',
    nextSession: 'Completado'
  },
  {
    id: 26,
    name: 'Diego Patricio Morales',
    age: 53,
    gender: 'Masculino',
    diagnosis: 'Artroplastia parcial de cadera',
    rehabilitationType: 'Rehabilitación Post-quirúrgica',
    specialty: 'Fisioterapia Ortopédica',
    duration: '8 semanas',
    status: 'En progreso',
    startDate: '25/03/2025',
    specialist: 'Dr. Pablo Enrique Soto',
    goals: 'Recuperar marcha independiente, fortalecer glúteos',
    notes: 'Cirugía por necrosis avascular. Evolución favorable.',
    nextSession: '28/03/2025'
  },
  {
    id: 27,
    name: 'Amanda Carolina Silva',
    age: 46,
    gender: 'Femenino',
    diagnosis: 'Fibrosis pulmonar idiopática',
    rehabilitationType: 'Rehabilitación Respiratoria Avanzada',
    specialty: 'Fisioterapia Respiratoria',
    duration: 'Indefinida',
    status: 'En mantenimiento',
    startDate: '02/04/2025',
    specialist: 'Dra. Javiera Paz Rodríguez',
    goals: 'Mantener capacidad funcional, mejorar calidad de vida',
    notes: 'Enfermedad progresiva. Rehabilitación de mantenimiento.',
    nextSession: '05/04/2025'
  },
  {
    id: 28,
    name: 'Joaquín Ignacio Morales',
    age: 34,
    gender: 'Masculino',
    diagnosis: 'Lesión del cartílago articular de rodilla',
    rehabilitationType: 'Rehabilitación Articular',
    specialty: 'Fisioterapia Deportiva',
    duration: '12 semanas',
    status: 'En progreso',
    startDate: '09/04/2025',
    specialist: 'Dr. Nicolás Andrés Valdés',
    goals: 'Regenerar cartílago, recuperar función articular',
    notes: 'Lesión condral. Tratamiento con plasma rico en plaquetas.',
    nextSession: '12/04/2025'
  },
  {
    id: 29,
    name: 'Pilar Andrea Sánchez',
    age: 59,
    gender: 'Femenino',
    diagnosis: 'Parkinson con freezing de marcha',
    rehabilitationType: 'Rehabilitación Neurológica',
    specialty: 'Fisioterapia Neurológica',
    duration: 'Indefinida',
    status: 'En mantenimiento',
    startDate: '15/04/2025',
    specialist: 'Dra. Carolina Paz Espinoza',
    goals: 'Mejorar marcha, prevenir caídas, mantener independencia',
    notes: 'Enfermedad de Parkinson estadio III. Terapia multidisciplinaria.',
    nextSession: '18/04/2025'
  },
  {
    id: 30,
    name: 'Matías Andrés Rivera',
    age: 37,
    gender: 'Masculino',
    diagnosis: 'Rehabilitación post-traumática craneal',
    rehabilitationType: 'Rehabilitación Neurológica Intensiva',
    specialty: 'Fisioterapia Neurológica',
    duration: '16 semanas',
    status: 'En progreso',
    startDate: '22/04/2025',
    specialist: 'Dr. Felipe Andrés González',
    goals: 'Recuperar funciones cognitivas, mejorar coordinación',
    notes: 'Traumatismo craneoencefálico moderado. Rehabilitación integral.',
    nextSession: '25/04/2025'
  }
])

const totalPatients = computed(() => rehabilitationPatients.value.length)
const totalPages = computed(() => Math.ceil(totalPatients.value / itemsPerPage))

const currentPagePatients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return rehabilitationPatients.value.slice(start, end)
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
    case 'En progreso':
      return 'bg-blue-100 text-blue-800'
    case 'Completado':
      return 'bg-green-100 text-green-800'
    case 'En mantenimiento':
      return 'bg-yellow-100 text-yellow-800'
    case 'Pendiente':
      return 'bg-gray-100 text-gray-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

const viewDetails = (patient) => {
  selectedPatient.value = patient
}

const closeDetails = () => {
  selectedPatient.value = null
}

const goBack = () => {
  navigateTo('/doctors')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>