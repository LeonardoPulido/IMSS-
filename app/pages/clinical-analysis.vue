<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-red-900">Análisis Clínicos</h1>
        <button @click="goBack" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
          ← Regresar
        </button>
      </div>

      <ClinicalAnalysisBasic :analysis-data="analysisData" />

      <!-- Divider -->
      <div class="my-8">
        <hr class="border-t-2 border-red-200">
        <div class="flex items-center justify-center my-4">
          <span class="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold">INTERROGATORIO</span>
        </div>
        <hr class="border-t-2 border-red-200">
      </div>

      <ClinicalAnalysisInterrogation :analysis-data="analysisData" />

      <!-- Divider -->
      <div class="my-8">
        <hr class="border-t-2 border-red-200">
        <div class="flex items-center justify-center my-4">
          <span class="bg-red-100 text-red-800 px-4 py-2 rounded-full text-sm font-semibold">EXPLORACIÓN FÍSICA</span>
        </div>
        <hr class="border-t-2 border-red-200">
      </div>

      <ClinicalAnalysisPhysical :analysis-data="analysisData" />
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'
import ClinicalAnalysisBasic from '~/components/Doctors/ClinicalAnalysisBasic.vue'
import ClinicalAnalysisInterrogation from '~/components/Doctors/ClinicalAnalysisInterrogation.vue'
import ClinicalAnalysisPhysical from '~/components/Doctors/ClinicalAnalysisPhysical.vue'

const goBack = () => {
  navigateTo('/patient')
}

const analysisData = ref({
  // Basic Information
  nombre: 'Juan Pérez García',
  edad: '34',
  sexo: 'Masculino',
  estadoCivil: 'Casado',
  ocupacion: 'Empleado administrativo',
  escolaridad: 'Licenciatura',
  radica: 'Ciudad de México, México',
  direccion1: 'Calle Principal 123',
  direccion2: 'Colonia Centro',
  direccion3: 'Delegación Cuauhtémoc',
  direccion4: 'Código Postal 06000',
  direccion5: '',
  direccion6: '',
  direccion7: '',
  direccion8: '',
  direccion9: '',
  direccion10: '',

  // Interrogation
  quimicaSanguinea: 'Glucosa: 95 mg/dL, Colesterol total: 180 mg/dL, Triglicéridos: 120 mg/dL, HDL: 45 mg/dL, LDL: 110 mg/dL',
  catastroToraxico: 'Radiografía de tórax normal. No se observan infiltrados, derrames pleurales ni lesiones focales.',
  antecedentesHereditarios: 'Padre: Hipertensión arterial. Madre: Diabetes tipo 2. Abuela materna: Cáncer de mama.',
  generalOrina: 'Aspecto: Claro, Color: Amarillo, Densidad: 1.015, pH: 6.0, Proteínas: Negativo, Glucosa: Negativo, Cetonas: Negativo',
  respiratorio: 'Paciente refiere tos ocasional sin expectoración. No disnea ni dolor torácico.',
  cardioVascular: 'No palpitaciones, dolor precordial ni claudicación intermitente. Presión arterial normal.',
  unitario: 'Micción normal, sin disuria, polaquiuria ni hematuria.',
  genital: 'Sin alteraciones en el aparato genital.',
  endocrino: 'Sin síntomas de hipotiroidismo o hipertiroidismo.',
  padecimientoActual: 'Dolor de cabeza intenso desde hace 3 días, acompañado de náuseas.',
  digestivoAnexos: 'Apetito conservado, digestión normal, no dolor abdominal.',
  antecedentesNoPatologicos: 'No fumador, consumo ocasional de alcohol, actividad física regular.',
  antecedentesPatologicos: 'Hipertensión arterial diagnosticada en 2022, en tratamiento con enalapril.',

  // Physical Exam
  tratamientoMedicos: 'Enalapril 10mg diarios, Ibuprofeno 400mg cada 8 horas prn',
  organoSentidos: 'Vista, oído, olfato, gusto y tacto conservados.',
  neurosPsiquicos: 'Paciente orientado en tiempo, espacio y persona. Memoria y atención conservadas.',
  sintomasGenerales: 'Peso estable, sin fiebre, sin astenia.',
  terapeuticaEmpleada: 'Tratamiento sintomático con analgésicos y antihipertensivos.',
  extraIntrahospitalarios: 'Consulta externa en Hospital General IMSS.',
  declaraciones1: 'Declaro que la información proporcionada es veraz.',
  declaraciones2: '',
  declaraciones3: '',
  declaraciones4: '',
  declaraciones5: '',
  declaraciones6: '',
  declaraciones7: '',
  declaraciones8: '',
  declaraciones9: '',
  declaraciones10: '',
  declaraciones11: '',
  declaraciones12: '',
  declaraciones13: '',
  declaraciones14: '',
  declaraciones15: '',
  declaraciones16: '',
  conclusionDiagnostica: 'Cefalea tensional. Hipertensión arterial esencial grado 1.',
  estatura: '175 cm',
  peso: '75 kg',
  pulso: '72 lpm',
  ta: '120/80 mmHg',
  numeroRespiraciones: '16 rpm',
  temperatura: '36.5°C',
  craneoCara: 'Normocefálico, simétrico, sin dolor a la palpación.',
  cuello: 'Móvil, sin adenopatías, tiroides no palpable.',
  inspeccionGeneral: 'Paciente en buen estado general, normonutrido.',
  toraxGlandulasMamarias: 'Tórax simétrico, sin deformidades. Glandulas mamarias sin alteraciones.',
  extremidades: 'Móviles, sin edemas, pulsos periféricos presentes.'
})
</script>

<style scoped>
/* Additional styles if needed */
</style>