<template>
  <!-- PADECIMIENTO ACTUAL -->
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">PADECIMIENTO ACTUAL</h2>

    <div class="mb-6">
      <label class="block text-gray-700 text-sm font-bold mb-2">Síntomas en orden cronológico y tiempo de evolución</label>
      <p class="text-gray-700 bg-gray-50 p-4 rounded">{{ medicalHistory.sintomas }}</p>
    </div>

    <div class="mb-6">
      <label class="block text-gray-700 text-sm font-bold mb-2">Diagnósticos previos</label>
      <p class="text-gray-700 bg-gray-50 p-4 rounded">{{ medicalHistory.diagnosticosPrevios }}</p>
    </div>

    <div class="mb-6">
      <label class="block text-gray-700 text-sm font-bold mb-2">Exámenes de laboratorio y gabinetes previos</label>
      <p class="text-gray-700 bg-gray-50 p-4 rounded">{{ medicalHistory.examenesPrevios }}</p>
    </div>

    <div class="mb-6">
      <label class="block text-gray-700 text-sm font-bold mb-2">Terapéutica previa</label>
      <p class="text-gray-700 bg-gray-50 p-4 rounded">{{ medicalHistory.terapeuticaPrevia }}</p>
    </div>
  </div>

  <!-- ANTECEDENTES FAMILIARES -->
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">ANTECEDENTES FAMILIARES</h2>

    <!-- Madre -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Madre</h3>
      <div class="grid md:grid-cols-4 gap-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Vive</label>
          <p class="text-gray-900">{{ medicalHistory.madreVive ? 'Sí' : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Edad</label>
          <p class="text-gray-900">{{ medicalHistory.madreEdad }} años</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Escolaridad</label>
          <p class="text-gray-900">{{ medicalHistory.madreEscolaridad }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Ocupación</label>
          <p class="text-gray-900">{{ medicalHistory.madreOcupacion }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Gesta</label>
          <p class="text-gray-900">{{ medicalHistory.madreGesta }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Parto</label>
          <p class="text-gray-900">{{ medicalHistory.madreParto }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Abortos</label>
          <p class="text-gray-900">{{ medicalHistory.madreAbortos }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Cesáreas</label>
          <p class="text-gray-900">{{ medicalHistory.madreCesareas }}</p>
        </div>
        <div class="md:col-span-2">
          <label class="block text-gray-700 text-sm font-bold mb-2">Toxicomanías</label>
          <p class="text-gray-900">{{ medicalHistory.madreToxicomanias ? medicalHistory.madreToxicomaniasEspecificar : 'No' }}</p>
        </div>
      </div>
    </div>

    <!-- Padre -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Padre</h3>
      <div class="grid md:grid-cols-4 gap-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Vive</label>
          <p class="text-gray-900">{{ medicalHistory.padreVive ? 'Sí' : 'No' }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Edad</label>
          <p class="text-gray-900">{{ medicalHistory.padreEdad }} años</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Escolaridad</label>
          <p class="text-gray-900">{{ medicalHistory.padreEscolaridad }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Ocupación</label>
          <p class="text-gray-900">{{ medicalHistory.padreOcupacion }}</p>
        </div>
        <div class="md:col-span-2">
          <label class="block text-gray-700 text-sm font-bold mb-2">Toxicomanías</label>
          <p class="text-gray-900">{{ medicalHistory.padreToxicomanias ? medicalHistory.padreToxicomaniasEspecificar : 'No' }}</p>
        </div>
      </div>
    </div>

    <!-- Hermanos -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Hermanos</h3>
      <div class="grid md:grid-cols-3 gap-4">
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Número</label>
          <p class="text-gray-900">{{ medicalHistory.hermanosNumero }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Vivos</label>
          <p class="text-gray-900">{{ medicalHistory.hermanosVivos }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Edades</label>
          <p class="text-gray-900">{{ medicalHistory.hermanosEdades }}</p>
        </div>
        <div>
          <label class="block text-gray-700 text-sm font-bold mb-2">Muertos</label>
          <p class="text-gray-900">{{ medicalHistory.hermanosMuertos }}</p>
        </div>
        <div class="md:col-span-2">
          <label class="block text-gray-700 text-sm font-bold mb-2">Causa(s)</label>
          <p class="text-gray-900">{{ medicalHistory.hermanosCausas }}</p>
        </div>
      </div>
    </div>

    <!-- Padecimientos heredofamiliares -->
    <div class="mb-6">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">Padecimientos heredofamiliares</h3>
      <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.diabeticos" disabled class="mr-2">
          <label class="text-gray-700">Diabéticos</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.cardiologicos" disabled class="mr-2">
          <label class="text-gray-700">Cardiópatas</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.nefropatas" disabled class="mr-2">
          <label class="text-gray-700">Nefrópatas</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.hipertension" disabled class="mr-2">
          <label class="text-gray-700">Hipertensión</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.hematologicos" disabled class="mr-2">
          <label class="text-gray-700">Hematológicos</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.oncologicos" disabled class="mr-2">
          <label class="text-gray-700">Oncológicos</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.neurologicos" disabled class="mr-2">
          <label class="text-gray-700">Neurológicos</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.malformaciones" disabled class="mr-2">
          <label class="text-gray-700">Malf. Congénitas</label>
        </div>
        <div class="flex items-center">
          <input type="checkbox" :checked="medicalHistory.alergicos" disabled class="mr-2">
          <label class="text-gray-700">Alérgicos</label>
        </div>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Especificar</label>
        <p class="text-gray-900 bg-gray-50 p-4 rounded">{{ medicalHistory.especificarPadecimientos }}</p>
      </div>
    </div>

    <div>
      <label class="block text-gray-700 text-sm font-bold mb-2">Contacto con enfermedades infecciosas</label>
      <p class="text-gray-900">{{ medicalHistory.contactoEnfermedades ? medicalHistory.contactoEnfermedadesEspecificar : 'No' }}</p>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  medicalHistory: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
/* Additional styles if needed */
</style>