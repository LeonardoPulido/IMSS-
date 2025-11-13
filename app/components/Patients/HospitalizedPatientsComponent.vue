<template>
  <div class="bg-white rounded-lg shadow-md p-6">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Lista de Pacientes Hospitalizados</h2>

    <!-- Hospitalized Patients Table -->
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
              Motivo de Hospitalización
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Tratamiento
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-red-900 uppercase tracking-wider">
              Médico Tratante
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
          <tr v-for="patient in currentPagePatients" :key="patient.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {{ patient.name }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.age }} años
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <div class="font-medium">{{ patient.hospitalizationReason }}</div>
              <div class="text-xs text-gray-500">{{ patient.specialty }}</div>
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              {{ patient.treatment }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
              {{ patient.attendingPhysician }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="getStatusClass(patient.status)" class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full">
                {{ patient.status }}
              </span>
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
          <h3 class="text-lg font-medium text-gray-900 mb-4">Detalles del Paciente Hospitalizado</h3>
          <div class="space-y-4">
            <div class="grid md:grid-cols-2 gap-4">
              <div><strong>Nombre:</strong> {{ selectedPatient.name }}</div>
              <div><strong>Edad:</strong> {{ selectedPatient.age }} años</div>
              <div><strong>Género:</strong> {{ selectedPatient.gender }}</div>
              <div><strong>Fecha de Ingreso:</strong> {{ selectedPatient.admissionDate }}</div>
              <div><strong>Habitación:</strong> {{ selectedPatient.room }}</div>
              <div><strong>Cama:</strong> {{ selectedPatient.bed }}</div>
            </div>
            <div><strong>Motivo de Hospitalización:</strong> {{ selectedPatient.hospitalizationReason }}</div>
            <div><strong>Especialidad:</strong> {{ selectedPatient.specialty }}</div>
            <div><strong>Tratamiento Actual:</strong> {{ selectedPatient.treatment }}</div>
            <div><strong>Médico Tratante:</strong> {{ selectedPatient.attendingPhysician }}</div>
            <div><strong>Estado Actual:</strong> {{ selectedPatient.status }}</div>
            <div><strong>Diagnóstico Principal:</strong> {{ selectedPatient.primaryDiagnosis }}</div>
            <div><strong>Observaciones:</strong> {{ selectedPatient.notes }}</div>
            <div><strong>Próxima Evaluación:</strong> {{ selectedPatient.nextEvaluation }}</div>
            <div><strong>Plan de Alta:</strong> {{ selectedPatient.dischargePlan }}</div>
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

// Mock hospitalized patients data
const hospitalizedPatients = ref([
  {
    id: 1,
    name: 'María Elena Rodríguez',
    age: 45,
    gender: 'Femenino',
    hospitalizationReason: 'Infarto agudo al miocardio',
    specialty: 'Cardiología',
    treatment: 'Angioplastia coronaria, antiagregantes plaquetarios, beta-bloqueantes',
    attendingPhysician: 'Dr. Carlos Mendoza',
    status: 'Estable',
    admissionDate: '15/10/2024',
    room: '201',
    bed: 'A',
    primaryDiagnosis: 'IAM anteroseptal',
    notes: 'Paciente estable post-angioplastia. Control de dolor torácico adecuado.',
    nextEvaluation: '18/10/2024',
    dischargePlan: 'Alta en 48-72 horas si evolución favorable'
  },
  {
    id: 2,
    name: 'José Antonio García',
    age: 67,
    gender: 'Masculino',
    hospitalizationReason: 'Neumonía adquirida en la comunidad',
    specialty: 'Neumología',
    treatment: 'Antibióticos intravenosos, oxigenoterapia, fisioterapia respiratoria',
    attendingPhysician: 'Dra. Ana María López',
    status: 'Mejorando',
    admissionDate: '18/10/2024',
    room: '305',
    bed: 'B',
    primaryDiagnosis: 'Neumonía lobar inferior derecha',
    notes: 'Buena respuesta antibiótica. Saturación de oxígeno estable.',
    nextEvaluation: '20/10/2024',
    dischargePlan: 'Alta cuando saturación >95% en aire ambiente'
  },
  {
    id: 3,
    name: 'Carmen Rosa Martínez',
    age: 52,
    gender: 'Femenino',
    hospitalizationReason: 'Colecistitis aguda',
    specialty: 'Cirugía General',
    treatment: 'Antibióticos, analgesia, colecistectomía laparoscópica programada',
    attendingPhysician: 'Dr. Javier Hernández',
    status: 'Pre-quirúrgico',
    admissionDate: '20/10/2024',
    room: '401',
    bed: 'C',
    primaryDiagnosis: 'Colecistitis aguda litiásica',
    notes: 'Síntomas controlados con medicación. Programar cirugía en 24-48h.',
    nextEvaluation: '22/10/2024',
    dischargePlan: 'Alta post-quirúrgica en 2-3 días'
  },
  {
    id: 4,
    name: 'Francisco Javier López',
    age: 38,
    gender: 'Masculino',
    hospitalizationReason: 'Traumatismo craneoencefálico moderado',
    specialty: 'Neurocirugía',
    treatment: 'Observación neurológica, analgesia, manejo de TEC',
    attendingPhysician: 'Dr. Roberto Díaz',
    status: 'Estable',
    admissionDate: '22/10/2024',
    room: '102',
    bed: 'A',
    primaryDiagnosis: 'TEC moderado sin lesiones focales',
    notes: 'Glasgow 14/15. TAC craneal normal. Sin déficit focal.',
    nextEvaluation: '24/10/2024',
    dischargePlan: 'Alta en 48 horas si evolución neurológica favorable'
  },
  {
    id: 5,
    name: 'Isabel Cristina Sánchez',
    age: 29,
    gender: 'Femenino',
    hospitalizationReason: 'Preeclampsia severa',
    specialty: 'Obstetricia',
    treatment: 'Control tensión arterial, sulfato de magnesio, evaluación fetal',
    attendingPhysician: 'Dra. Patricia Morales',
    status: 'Crítico',
    admissionDate: '25/10/2024',
    room: '501',
    bed: 'A',
    primaryDiagnosis: 'Preeclampsia severa con HELLP',
    notes: 'Tensión 180/110. Plaquetas 80.000. Riesgo de eclampsia.',
    nextEvaluation: '26/10/2024',
    dischargePlan: 'Inducción del parto o cesárea según evolución'
  },
  {
    id: 6,
    name: 'Miguel Ángel Torres',
    age: 61,
    gender: 'Masculino',
    hospitalizationReason: 'Insuficiencia cardíaca descompensada',
    specialty: 'Cardiología',
    treatment: 'Diuréticos, IECA, digoxina, oxigenoterapia',
    attendingPhysician: 'Dr. Luis Alberto Peña',
    status: 'Mejorando',
    admissionDate: '28/10/2024',
    room: '203',
    bed: 'B',
    primaryDiagnosis: 'ICFE clase III-IV NYHA',
    notes: 'Disnea mejorada. Peso corporal disminuido 3kg.',
    nextEvaluation: '30/10/2024',
    dischargePlan: 'Alta con ajuste de medicación oral'
  },
  {
    id: 7,
    name: 'Rosa María Flores',
    age: 73,
    gender: 'Femenino',
    hospitalizationReason: 'Fractura de cadera',
    specialty: 'Traumatología',
    treatment: 'Analgesia, antibióticos profilácticos, cirugía programada',
    attendingPhysician: 'Dr. Andrés Silva',
    status: 'Pre-quirúrgico',
    admissionDate: '30/10/2024',
    room: '402',
    bed: 'A',
    primaryDiagnosis: 'Fractura subcapital de fémur izquierdo',
    notes: 'Paciente con osteoporosis. Dolor controlado.',
    nextEvaluation: '01/11/2024',
    dischargePlan: 'Cirugía y rehabilitación post-operatoria'
  },
  {
    id: 8,
    name: 'Antonio José Ramírez',
    age: 44,
    gender: 'Masculino',
    hospitalizationReason: 'Apendicitis aguda',
    specialty: 'Cirugía General',
    treatment: 'Antibióticos, analgesia, apendicectomía urgente',
    attendingPhysician: 'Dra. María José Ruiz',
    status: 'Post-quirúrgico',
    admissionDate: '02/11/2024',
    room: '403',
    bed: 'C',
    primaryDiagnosis: 'Apendicitis aguda perforada',
    notes: 'Cirugía realizada. Evolución favorable.',
    nextEvaluation: '04/11/2024',
    dischargePlan: 'Alta en 48 horas'
  },
  {
    id: 9,
    name: 'Elena Cristina Vargas',
    age: 35,
    gender: 'Femenino',
    hospitalizationReason: 'Diabetes descompensada con cetoacidosis',
    specialty: 'Endocrinología',
    treatment: 'Insulina intravenosa, fluidos, corrección electrolítica',
    attendingPhysician: 'Dr. Pablo Enrique Soto',
    status: 'Mejorando',
    admissionDate: '05/11/2024',
    room: '304',
    bed: 'A',
    primaryDiagnosis: 'CAD con DM1 descompensada',
    notes: 'Glucemia controlada. Cetonas negativas.',
    nextEvaluation: '07/11/2024',
    dischargePlan: 'Educación diabetológica y alta'
  },
  {
    id: 10,
    name: 'Diego Alejandro Castro',
    age: 58,
    gender: 'Masculino',
    hospitalizationReason: 'Ulcera péptica perforada',
    specialty: 'Cirugía General',
    treatment: 'Antibióticos, IPP, cirugía de urgencia',
    attendingPhysician: 'Dr. Cristóbal Aguirre',
    status: 'Post-quirúrgico',
    admissionDate: '08/11/2024',
    room: '404',
    bed: 'B',
    primaryDiagnosis: 'Úlcera duodenal perforada',
    notes: 'Reparación quirúrgica exitosa. Signos vitales estables.',
    nextEvaluation: '10/11/2024',
    dischargePlan: 'Alta en 5-7 días con tratamiento erradicador H. pylori'
  },
  {
    id: 11,
    name: 'Valentina Paz González',
    age: 26,
    gender: 'Femenino',
    hospitalizationReason: 'Anemia severa por sangrado menstrual',
    specialty: 'Ginecología',
    treatment: 'Transfusión sanguínea, hierro intravenoso, evaluación ginecológica',
    attendingPhysician: 'Dra. Antonia Loreto Vega',
    status: 'Mejorando',
    admissionDate: '10/11/2024',
    room: '502',
    bed: 'B',
    primaryDiagnosis: 'Anemia ferropénica severa',
    notes: 'Hemoglobina 6.8 g/dL. Transfundida 2 unidades.',
    nextEvaluation: '12/11/2024',
    dischargePlan: 'Seguimiento ambulatorio con ginecólogo'
  },
  {
    id: 12,
    name: 'Sebastián Ignacio Flores',
    age: 49,
    gender: 'Masculino',
    hospitalizationReason: 'Neumonía nosocomial',
    specialty: 'Neumología',
    treatment: 'Antibióticos de amplio espectro, oxigenoterapia, aislamiento',
    attendingPhysician: 'Dr. Benjamín Rodrigo Poblete',
    status: 'Estable',
    admissionDate: '12/11/2024',
    room: '306',
    bed: 'C',
    primaryDiagnosis: 'Neumonía asociada a ventilación mecánica',
    notes: 'Paciente en UCI post-quirúrgico. Cultivos pendientes.',
    nextEvaluation: '14/11/2024',
    dischargePlan: 'Alta de UCI cuando extubado y estable'
  },
  {
    id: 13,
    name: 'Camila Andrea Rojas',
    age: 41,
    gender: 'Femenino',
    hospitalizationReason: 'Crisis hipertensiva',
    specialty: 'Medicina Interna',
    treatment: 'Antihipertensivos intravenosos, monitoreo continuo',
    attendingPhysician: 'Dra. Javiera Paz Rodríguez',
    status: 'Estable',
    admissionDate: '15/11/2024',
    room: '202',
    bed: 'C',
    primaryDiagnosis: 'Crisis hipertensiva urémica',
    notes: 'Tensión controlada. Función renal evaluando.',
    nextEvaluation: '17/11/2024',
    dischargePlan: 'Alta con ajuste de medicación antihipertensiva'
  },
  {
    id: 14,
    name: 'Matías Andrés Rivera',
    age: 33,
    gender: 'Masculino',
    hospitalizationReason: 'Traumatismo abdominal cerrado',
    specialty: 'Cirugía General',
    treatment: 'Observación, analgesia, evaluación por imágenes',
    attendingPhysician: 'Dr. Nicolás Andrés Valdés',
    status: 'Estable',
    admissionDate: '18/11/2024',
    room: '103',
    bed: 'B',
    primaryDiagnosis: 'Traumatismo abdominal sin lesiones viscerales',
    notes: 'TAC abdominal normal. Dolor abdominal leve.',
    nextEvaluation: '20/11/2024',
    dischargePlan: 'Alta en 24-48 horas'
  },
  {
    id: 15,
    name: 'Francisca Antonia Sánchez',
    age: 55,
    gender: 'Femenino',
    hospitalizationReason: 'Accidente cerebrovascular isquémico',
    specialty: 'Neurología',
    treatment: 'Antiagregantes, rehabilitación precoz, prevención secundaria',
    attendingPhysician: 'Dra. Carolina Paz Espinoza',
    status: 'En rehabilitación',
    admissionDate: '20/11/2024',
    room: '101',
    bed: 'A',
    primaryDiagnosis: 'ACV isquémico de territorio medio cerebral',
    notes: 'Déficit motor leve en hemicuerpo derecho. Glasgow 15.',
    nextEvaluation: '22/11/2024',
    dischargePlan: 'Traslado a unidad de rehabilitación'
  },
  {
    id: 16,
    name: 'Leonardo Gabriel Fuentes',
    age: 62,
    gender: 'Masculino',
    hospitalizationReason: 'Insuficiencia renal aguda',
    specialty: 'Nefrología',
    treatment: 'Diálisis, manejo de causa subyacente, fluidos',
    attendingPhysician: 'Dr. Felipe Andrés González',
    status: 'En diálisis',
    admissionDate: '22/11/2024',
    room: '301',
    bed: 'A',
    primaryDiagnosis: 'IRA por rabdomiólisis',
    notes: 'Creatinina 8.5 mg/dL. Iniciada hemodiálisis.',
    nextEvaluation: '24/11/2024',
    dischargePlan: 'Recuperación de función renal'
  },
  {
    id: 17,
    name: 'Bianca Valentina Navarro',
    age: 48,
    gender: 'Femenino',
    hospitalizationReason: 'Colelitiasis con colangitis',
    specialty: 'Gastroenterología',
    treatment: 'Antibióticos, analgesia, CPRE urgente',
    attendingPhysician: 'Dr. Vicente Antonio Medina',
    status: 'Post-procedimiento',
    admissionDate: '25/11/2024',
    room: '405',
    bed: 'A',
    primaryDiagnosis: 'Colangitis aguda por coledocolitiasis',
    notes: 'CPRE realizada exitosamente. Drenaje biliar adecuado.',
    nextEvaluation: '27/11/2024',
    dischargePlan: 'Colecistectomía electiva posterior'
  },
  {
    id: 18,
    name: 'Tomás Eduardo Vargas',
    age: 39,
    gender: 'Masculino',
    hospitalizationReason: 'Sepsis de origen urinario',
    specialty: 'Urología',
    treatment: 'Antibióticos intravenosos, soporte hemodinámico, urocultivo',
    attendingPhysician: 'Dra. Constanza Isabel Lagos',
    status: 'Crítico',
    admissionDate: '28/11/2024',
    room: 'ICU-02',
    bed: 'A',
    primaryDiagnosis: 'Sepsis por ITU complicada',
    notes: 'Paciente en UCI. Vasopresores iniciados.',
    nextEvaluation: '29/11/2024',
    dischargePlan: 'Alta de UCI cuando hemodinámicamente estable'
  },
  {
    id: 19,
    name: 'Isidora Paz González',
    age: 31,
    gender: 'Femenino',
    hospitalizationReason: 'Embarazo ectópico roto',
    specialty: 'Ginecología',
    treatment: 'Cirugía de urgencia, transfusión, analgesia',
    attendingPhysician: 'Dr. Cristián Andrés Muñoz',
    status: 'Post-quirúrgico',
    admissionDate: '30/11/2024',
    room: '503',
    bed: 'C',
    primaryDiagnosis: 'Embarazo ectópico tubárico roto',
    notes: 'Salpingectomía derecha realizada. Hemodinámicamente estable.',
    nextEvaluation: '02/12/2024',
    dischargePlan: 'Alta en 48 horas con anticoncepción'
  },
  {
    id: 20,
    name: 'Maximiliano José Torres',
    age: 54,
    gender: 'Masculino',
    hospitalizationReason: 'Descompensación diabética hiperosmolar',
    specialty: 'Endocrinología',
    treatment: 'Insulina, fluidos, corrección electrolítica',
    attendingPhysician: 'Dra. Francisca Elena Reyes',
    status: 'Mejorando',
    admissionDate: '02/12/2024',
    room: '303',
    bed: 'B',
    primaryDiagnosis: 'Estado hiperosmolar hiperglucémico',
    notes: 'Glucemia 800 mg/dL. Osmolalidad elevada.',
    nextEvaluation: '04/12/2024',
    dischargePlan: 'Educación diabetológica intensiva'
  },
  {
    id: 21,
    name: 'Catalina Andrea Rojas',
    age: 27,
    gender: 'Femenino',
    hospitalizationReason: 'Alergia grave a medicamentos',
    specialty: 'Alergología',
    treatment: 'Adrenalina, corticoides, antihistamínicos, observación',
    attendingPhysician: 'Dr. Matías Alejandro Palma',
    status: 'Estable',
    admissionDate: '05/12/2024',
    room: '204',
    bed: 'A',
    primaryDiagnosis: 'Anafilaxia grado IV',
    notes: 'Reacción a penicilina. Tratamiento inmediato efectivo.',
    nextEvaluation: '07/12/2024',
    dischargePlan: 'Alta con prescripción de adrenalina autoinyectable'
  },
  {
    id: 22,
    name: 'Agustín Felipe Herrera',
    age: 46,
    gender: 'Masculino',
    hospitalizationReason: 'Hernia inguinal incarcerada',
    specialty: 'Cirugía General',
    treatment: 'Cirugía de urgencia, analgesia, antibióticos',
    attendingPhysician: 'Dra. Trinidad Paz Guzmán',
    status: 'Post-quirúrgico',
    admissionDate: '08/12/2024',
    room: '406',
    bed: 'B',
    primaryDiagnosis: 'Hernia inguinal derecha incarcerada',
    notes: 'Herniorrafia realizada. Sin complicaciones.',
    nextEvaluation: '10/12/2024',
    dischargePlan: 'Alta en 24-48 horas'
  },
  {
    id: 23,
    name: 'Valentina Paz Cortés',
    age: 59,
    gender: 'Femenino',
    hospitalizationReason: 'Bronquitis crónica agudizada',
    specialty: 'Neumología',
    treatment: 'Broncodilatadores, corticoides, oxigenoterapia',
    attendingPhysician: 'Dr. Sebastián Ignacio Flores',
    status: 'Mejorando',
    admissionDate: '10/12/2024',
    room: '307',
    bed: 'A',
    primaryDiagnosis: 'EPOC agudizada',
    notes: 'Paciente con EPOC conocido. Buena respuesta a tratamiento.',
    nextEvaluation: '12/12/2024',
    dischargePlan: 'Alta con plan de manejo ambulatorio'
  },
  {
    id: 24,
    name: 'Diego Patricio Morales',
    age: 37,
    gender: 'Masculino',
    hospitalizationReason: 'Traumatismo de tobillo',
    specialty: 'Traumatología',
    specialty: 'Traumatología',
    treatment: 'Inmovilización, analgesia, evaluación radiológica',
    attendingPhysician: 'Dra. Antonia Loreto Vega',
    status: 'Estable',
    admissionDate: '12/12/2024',
    room: '407',
    bed: 'C',
    primaryDiagnosis: 'Fractura bimaleolar de tobillo derecho',
    notes: 'Fractura cerrada. Programar reducción y osteosíntesis.',
    nextEvaluation: '14/12/2024',
    dischargePlan: 'Cirugía programada en 48 horas'
  },
  {
    id: 25,
    name: 'Amanda Carolina Silva',
    age: 43,
    gender: 'Femenino',
    hospitalizationReason: 'Endocarditis infecciosa',
    specialty: 'Cardiología',
    treatment: 'Antibióticos intravenosos prolongados, ecocardiograma',
    attendingPhysician: 'Dr. Cristóbal Aguirre',
    status: 'En tratamiento',
    admissionDate: '15/12/2024',
    room: '205',
    bed: 'B',
    primaryDiagnosis: 'Endocarditis sobre válvula nativa',
    notes: 'Hemocultivos positivos. Tratamiento antibiótico por 6 semanas.',
    nextEvaluation: '17/12/2024',
    dischargePlan: 'Tratamiento ambulatorio prolongado'
  },
  {
    id: 26,
    name: 'Joaquín Ignacio Morales',
    age: 51,
    gender: 'Masculino',
    hospitalizationReason: 'Úlcera gástrica sangrante',
    specialty: 'Gastroenterología',
    treatment: 'Hemostasia endoscópica, IPP, transfusión',
    attendingPhysician: 'Dra. Javiera Paz Rodríguez',
    status: 'Estable',
    admissionDate: '18/12/2024',
    room: '408',
    bed: 'A',
    primaryDiagnosis: 'Úlcera gástrica Forrest IIa',
    notes: 'Endoscopia realizada. Hemostasia exitosa.',
    nextEvaluation: '20/12/2024',
    dischargePlan: 'Alta en 48-72 horas'
  },
  {
    id: 27,
    name: 'Pilar Andrea Sánchez',
    age: 65,
    gender: 'Femenino',
    hospitalizationReason: 'Fibrilación auricular rápida',
    specialty: 'Cardiología',
    treatment: 'Anticoagulación, control de frecuencia, cardioversión',
    attendingPhysician: 'Dr. Nicolás Andrés Valdés',
    status: 'Estable',
    admissionDate: '20/12/2024',
    room: '206',
    bed: 'C',
    primaryDiagnosis: 'FA de reciente inicio',
    notes: 'Ritmo sinusal recuperado. Anticoagulación iniciada.',
    nextEvaluation: '22/12/2024',
    dischargePlan: 'Seguimiento cardiológico ambulatorio'
  },
  {
    id: 28,
    name: 'Matías Andrés Rivera',
    age: 29,
    gender: 'Masculino',
    hospitalizationReason: 'Absceso periamigdalino',
    specialty: 'Otorrinolaringología',
    treatment: 'Antibióticos, analgesia, drenaje quirúrgico',
    attendingPhysician: 'Dra. Carolina Paz Espinoza',
    status: 'Post-quirúrgico',
    admissionDate: '22/12/2024',
    room: '409',
    bed: 'B',
    primaryDiagnosis: 'Absceso periamigdalino izquierdo',
    notes: 'Drenaje realizado. Fiebre controlada.',
    nextEvaluation: '24/12/2024',
    dischargePlan: 'Alta en 48 horas con antibióticos orales'
  },
  {
    id: 29,
    name: 'Francisca Antonia Sánchez',
    age: 72,
    gender: 'Femenino',
    hospitalizationReason: 'Deshidratación severa',
    specialty: 'Medicina Interna',
    treatment: 'Rehidratación intravenosa, corrección electrolítica',
    attendingPhysician: 'Dr. Felipe Andrés González',
    status: 'Mejorando',
    admissionDate: '25/12/2024',
    room: '207',
    bed: 'A',
    primaryDiagnosis: 'Deshidratación hiponatrémica',
    notes: 'Sodio 125 mEq/L. Rehidratación gradual.',
    nextEvaluation: '27/12/2024',
    dischargePlan: 'Alta cuando electrolitos normales'
  },
  {
    id: 30,
    name: 'Leonardo Gabriel Fuentes',
    age: 56,
    gender: 'Masculino',
    hospitalizationReason: 'Obstrucción intestinal',
    specialty: 'Cirugía General',
    treatment: 'Ayuno, sonda nasogástrica, evaluación quirúrgica',
    attendingPhysician: 'Dr. Vicente Antonio Medina',
    status: 'Pre-quirúrgico',
    admissionDate: '28/12/2024',
    room: '410',
    bed: 'C',
    primaryDiagnosis: 'Íleo paralítico post-quirúrgico',
    notes: 'Paciente post-apendicectomía. Distensión abdominal.',
    nextEvaluation: '30/12/2024',
    dischargePlan: 'Resolución médica o quirúrgica según evolución'
  }
])

const totalPatients = computed(() => hospitalizedPatients.value.length)
const totalPages = computed(() => Math.ceil(totalPatients.value / itemsPerPage))

const currentPagePatients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return hospitalizedPatients.value.slice(start, end)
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
    case 'Mejorando':
      return 'bg-blue-100 text-blue-800'
    case 'Crítico':
      return 'bg-red-100 text-red-800'
    case 'Pre-quirúrgico':
      return 'bg-yellow-100 text-yellow-800'
    case 'Post-quirúrgico':
      return 'bg-purple-100 text-purple-800'
    case 'En tratamiento':
      return 'bg-indigo-100 text-indigo-800'
    case 'En rehabilitación':
      return 'bg-teal-100 text-teal-800'
    case 'En diálisis':
      return 'bg-orange-100 text-orange-800'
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