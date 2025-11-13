<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-red-900">Historia Clínica</h1>
        <button @click="goBack" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
          ← Regresar
        </button>
      </div>

      <PatientBasicInfo :medical-history="medicalHistory" />

      <!-- Divider -->
      <div class="my-8">
        <hr class="border-t-2 border-red-200">
        <div class="flex items-center justify-center my-4">
          <span class="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold">ANTECEDENTES MÉDICOS</span>
        </div>
        <hr class="border-t-2 border-red-200">
      </div>

      <PatientMedicalHistory :medical-history="medicalHistory" />

      <!-- Divider -->
      <div class="my-8">
        <hr class="border-t-2 border-red-200">
        <div class="flex items-center justify-center my-4">
          <span class="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold">EXPLORACIÓN FÍSICA</span>
        </div>
        <hr class="border-t-2 border-red-200">
      </div>

      <PatientPhysicalExam :medical-history="medicalHistory" />
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'
import PatientBasicInfo from '~/components/Patients/PatientBasicInfo.vue'
import PatientMedicalHistory from '~/components/Patients/PatientMedicalHistory.vue'
import PatientPhysicalExam from '~/components/Patients/PatientPhysicalExam.vue'

// Mock medical history data - in a real app, this would come from an API
const goBack = () => {
  navigateTo('/patient')
}

const medicalHistory = ref({
  // Basic Information
  fecha: '10/11/2024',
  nombre: 'Juan Pérez García',
  numeroAfiliacion: '12345678901',
  fechaNacimiento: '15/05/1990',
  edad: '34',
  genero: 'M',
  informanteParentesco: 'Padre',
  informanteEdad: '65',
  escolaridad: 'Licenciatura',

  // PADECIMIENTO ACTUAL
  sintomas: 'Dolor de cabeza intenso desde hace 3 días, acompañado de náuseas y mareos. El dolor se intensifica por las mañanas.',
  diagnosticosPrevios: 'Hipertensión arterial diagnosticada en 2022',
  examenesPrevios: 'Tomografía computarizada craneal (2023), análisis de sangre completos (2024)',
  terapeuticaPrevia: 'Enalapril 10mg diarios, Ibuprofeno 400mg cada 8 horas prn',

  // ANTECEDENTES FAMILIARES - Madre
  madreVive: true,
  madreEdad: 62,
  madreEscolaridad: 'Secundaria',
  madreOcupacion: 'Ama de casa',
  madreGesta: 3,
  madreParto: 2,
  madreAbortos: 1,
  madreCesareas: 1,
  madreToxicomanias: false,
  madreToxicomaniasEspecificar: '',

  // Padre
  padreVive: true,
  padreEdad: 65,
  padreEscolaridad: 'Preparatoria',
  padreOcupacion: 'Empleado administrativo',
  padreToxicomanias: false,
  padreToxicomaniasEspecificar: '',

  // Hermanos
  hermanosNumero: 2,
  hermanosVivos: 2,
  hermanosEdades: '28, 32',
  hermanosMuertos: 0,
  hermanosCausas: '',

  // Padecimientos heredofamiliares
  diabeticos: true,
  cardiologicos: false,
  nefropatas: false,
  hipertension: true,
  hematologicos: false,
  oncologicos: false,
  neurologicos: false,
  malformaciones: false,
  alergicos: true,
  especificarPadecimientos: 'Diabetes tipo 2 en abuela materna, hipertensión en padre',
  contactoEnfermedades: false,
  contactoEnfermedadesEspecificar: '',

  // ANTECEDENTES PERSONALES - Perinatales
  embarazoNum: 1,
  cursoNormal: true,
  cursoNormalCausa: '',
  gestacion: 39,
  sitioAtencionParto: 'Hospital General IMSS',
  partoEutocico: true,
  partoEutocicoCausa: '',
  peso: 3.2,
  talla: 50,
  rupturaPretMembrana: 0,
  anestesia: false,
  anestesiaTipo: '',
  apneaNeonatal: false,
  convulsiones: false,
  hemorragias: false,
  ictericia: false,
  cianosis: false,
  otrosPerinatales: '',
  informacionAdicional: 'Nació a término sin complicaciones',

  // Personales no patológicos
  alimentacion: 'Alimentación balanceada, 3 comidas principales y 2 colaciones',
  pechoMaterno: true,
  pechoMaternoDuracion: 6,
  ablactacion: 6,
  destete: 12,
  carne: 5,
  leche: 7,
  huevo: 3,
  frutas: 7,
  cereales: 7,
  verduras: 6,
  leguminosas: 4,

  // INMUNIZACIONES
  bcgNacer: true,
  sabinNacer: true,
  sabin2m: true,
  sabin4m: true,
  sabin6m: true,
  sabinAdicionales: false,
  hepatitisBNacer: true,
  hepatitisB2m: true,
  hepatitisB6m: true,
  hepatitisBRefuerzos: false,
  pentavalente2m: true,
  pentavalente4m: true,
  pentavalente6m: true,
  pentavalente18m: true,
  rotavirus2m: true,
  rotavirus4m: true,
  antineumococica2m: true,
  antineumococica4m: true,
  antineumococica12m: true,
  pentavalentePrevio2m: false,
  pentavalentePrevio4m: false,
  pentavalentePrevio6m: false,
  pentavalentePrevio18m: false,
  influenza6m: true,
  influenza7m: true,
  influenzaAnual: true,
  influenzaUltimaAplicacion: '15/10/2024',
  dptRefuerzo4a: true,
  sarampion1a: true,
  sarampion6a: true,
  vacunasAdicionales: 'Vacuna COVID-19: 2 dosis completas',

  // Desarrollo psicomotor
  siguioObjetos: 2,
  sonrio: 1,
  sostuvoCabeza: 3,
  seSento: 6,
  camino: 12,
  controlEsfinteresVesical: 24,
  controlEsfinteresAnal: 30,
  escolaridadActual: 16,
  anosReprobados: 0,
  datosAnormalesDesarrollo: 'Desarrollo psicomotor normal',

  // Desarrollo puberal
  telarca: '12 años',
  pubarca: '13 años',
  adrenarca: '11 años',
  espermaquia: '14 años',
  ciclosMenstrualesFrecuencia: '28 días',
  ciclosMenstrualesDuracion: '5 días',
  ciclosMenstrualesCantidad: '3',
  dismenorrea: false,

  // Habitación
  eliminacionExcretas: 'Baño familiar',
  aguaIntradomiciliaria: true,
  bano: 'Familiar',
  convivenciaAnimales: false,
  animalesEspecificar: '',
  pisoCasa: 'Cemento',
  numeroCuartos: 4,
  numeroPersonasDuermen: 4,
  refrigerador: true,
  telefono: true,
  automovil: true,
  exposicionToxicas: false,
  toxicasEspecificar: '',

  // Personales patológicos
  enfermedadesPadecidas: 'Varicela (5 años), paperas (8 años), hipertensión arterial (2022)',

  // EXPLORACION FISICA
  pesoActual: 75,
  tallaActual: 175,
  perimetroCefalico: 58,
  perimetroBrazo: 28,
  perimetroPierna: 42,
  segunSuperior: 85,
  segunInferior: 90,
  frecuenciaCardiaca: 72,
  frecuenciaRespiratoria: 16,
  temperatura: 36.5,
  tensionArterial: '120/80',

  aspectoGeneral: 'Paciente en buen estado general, consciente, orientado en tiempo, espacio y persona',
  pielFaneras: 'Piel normocoloreada, hidratada, sin lesiones. Faneras conservadas.',
  cabeza: 'Normocefálica, sin dolor a la palpación',
  ojos: 'Pupilas isocóricas, normorreactivas a la luz y acomodación. Conjuntivas rosadas.',
  oidos: 'Pabellones auriculares simétricos, conductos auditivos permeables.',
  bocaFaringe: 'Mucosas húmedas, dentadura completa, faringe sin alteraciones.',
  cuello: 'Móvil, sin adenopatías, tiroides no palpable.',
  torax: 'Simétrico, expansión torácica normal.',
  toraxRespiratorio: 'Murmullo vesicular presente bilateralmente, sin ruidos agregados.',
  toraxCardiaco: 'Ritmo regular, sin soplos, R1 y R2 audibles.',
  abdomen: 'Blando, depresible, sin masas palpables, peristalsis presente.',
  extremidades: 'Móviles, sin edemas, pulsos periféricos presentes.',
  genitales: 'Sin alteraciones aparentes.',
  anoRecto: 'Sin alteraciones aparentes.',
  neurologico: 'Funciones superiores conservadas, fuerza y sensibilidad normales.',
  columnaVertebral: 'Sin desviaciones, movilidad conservada.',

  // Signatures
  medicoRealizo: 'Dr. María López',
  medicoReviso: 'Dr. Carlos Rodríguez'
})
</script>

<style scoped>
/* Additional styles if needed */
</style>