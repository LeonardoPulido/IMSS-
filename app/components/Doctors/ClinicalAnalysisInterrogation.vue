<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">INTERROGATORIO</h2>

    <div class="grid md:grid-cols-2 gap-8">
      <!-- Left Column -->
      <div class="space-y-6">
        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">QUÍMICA SANGUÍNEA</h3>
          <textarea v-model="analysisData.quimicaSanguinea" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">CATASTRO TORÁXICO</h3>
          <textarea v-model="analysisData.catastroToraxico" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">ANTECEDENTES HEREDITARIOS Y FAMILIARES</h3>
          <textarea v-model="analysisData.antecedentesHereditarios" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">GENERAL DE ORINA</h3>
          <textarea v-model="analysisData.generalOrina" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
        </div>
      </div>

      <!-- Right Column -->
      <div class="space-y-6">
        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">RESPIRATORIO</h3>
          <textarea v-model="analysisData.respiratorio" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">CARDIO VASCULAR</h3>
          <textarea v-model="analysisData.cardioVascular" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">UNITARIO</h3>
          <textarea v-model="analysisData.unitario" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">GENITAL</h3>
          <textarea v-model="analysisData.genital" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">ENDOCRINO</h3>
          <textarea v-model="analysisData.endocrino" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">PADECIMIENTO ACTUAL</h3>
          <textarea v-model="analysisData.padecimientoActual" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>

        <div>
          <h3 class="text-lg font-semibold text-gray-800 mb-4">DIGESTIVO Y ANEXOS</h3>
          <textarea v-model="analysisData.digestivoAnexos" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
        </div>
      </div>
    </div>

    <!-- INTERROGATORIO POR APARATOS -->
    <div class="mt-8">
      <h3 class="text-xl font-semibold text-red-900 mb-6">INTERROGATORIO POR APARATOS</h3>

      <div class="grid md:grid-cols-2 gap-6">
        <div>
          <h4 class="text-lg font-semibold text-gray-800 mb-4">ANTECEDENTES PERSONALES NO PATOLÓGICOS Y HABITOS</h4>
          <textarea v-model="analysisData.antecedentesNoPatologicos" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
        </div>

        <div>
          <h4 class="text-lg font-semibold text-gray-800 mb-4">ANTECEDENTES PERSONALES PATOLÓGICOS Y TRAUMATICOS</h4>
          <textarea v-model="analysisData.antecedentesPatologicos" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  analysisData: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
/* Additional styles if needed */
</style>