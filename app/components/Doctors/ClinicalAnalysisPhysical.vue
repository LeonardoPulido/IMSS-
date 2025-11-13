<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <!-- Header -->
    <div class="text-center mb-8">
      <h2 class="text-xl font-bold text-red-900 mb-2">SERVICIOS DE SALUD DE IMSS</h2>
      <p class="text-sm text-gray-700">SUBDIRECCIÓN GENERAL DE ADMINISTRACIÓN Y FINANZAS</p>
      <p class="text-sm text-gray-700">DIRECCIÓN DE ADMINISTRACIÓN</p>
      <p class="text-sm text-gray-700">UNIDAD DE SERVICIOS DE PERSONAL</p>
      <p class="text-sm text-gray-700">DEPARTAMENTO DE RECURSOS HUMANOS</p>
      <h3 class="text-lg font-bold text-red-900 mt-4">ANÁLISIS CLÍNICOS</h3>
    </div>

    <!-- Certification Text -->
    <div class="bg-gray-50 p-4 rounded-lg mb-8">
      <p class="text-sm text-gray-700 text-center">
        CERTIFICO QUE LO ANTERIOR ES EXACTO Y VERIFICO SIN OMITIR OTROS TRANSTORNOS FUNCIONALES,
        RELEVO AL MEDICO EXAMINADOR DEL SECRETO PROFESIONAL PARA USOS CONVENIENTES DE LA SECRETARIA
      </p>
    </div>

    <!-- Treatment and Physical Exam -->
    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <div>
        <h3 class="text-lg font-semibold text-gray-800 mb-4">TRATAMIENTO MEDICOS RECIBIDOS</h3>
        <textarea v-model="analysisData.tratamientoMedicos" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-32 resize-none" readonly></textarea>
      </div>

      <div>
        <h3 class="text-lg font-semibold text-gray-800 mb-4">EXPLORACION FISICA</h3>
        <div class="space-y-4">
          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">ORGANO DE LOS SENTIDOS</label>
            <textarea v-model="analysisData.organoSentidos" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-20 resize-none" readonly></textarea>
          </div>

          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">NEUROS PSÍQUICOS</label>
            <textarea v-model="analysisData.neurosPsiquicos" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-20 resize-none" readonly></textarea>
          </div>

          <div>
            <label class="block text-gray-700 text-sm font-bold mb-2">SÍNTOMAS GENERALES</label>
            <textarea v-model="analysisData.sintomasGenerales" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-20 resize-none" readonly></textarea>
          </div>
        </div>
      </div>
    </div>

    <!-- Therapeutic Treatment -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">TERAPEUTICA EMPLEADA</h3>
      <textarea v-model="analysisData.terapeuticaEmpleada" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
    </div>

    <!-- Hospital Services -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">EXTRA O INTRAHOSPITALARIOS</h3>
      <textarea v-model="analysisData.extraIntrahospitalarios" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
    </div>

    <!-- Applicant Declarations -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">DECLARACIONES DEL SOLICITANTE</h3>
      <div class="space-y-2">
        <textarea v-model="analysisData.declaraciones1" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones2" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones3" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones4" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones5" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones6" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones7" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones8" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones9" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones10" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones11" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones12" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones13" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones14" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones15" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
        <textarea v-model="analysisData.declaraciones16" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" readonly></textarea>
      </div>
    </div>

    <!-- Diagnostic Conclusion -->
    <div class="mb-8">
      <h3 class="text-lg font-semibold text-gray-800 mb-4">CONCLUSION DIAGNOSTICA</h3>
      <textarea v-model="analysisData.conclusionDiagnostica" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
    </div>

    <!-- Physical Measurements -->
    <div class="grid md:grid-cols-4 gap-4 mb-8">
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">ESTATURA</label>
        <input v-model="analysisData.estatura" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">PESO</label>
        <input v-model="analysisData.peso" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">PULSO</label>
        <input v-model="analysisData.pulso" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">T.A.</label>
        <input v-model="analysisData.ta" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div class="md:col-span-2">
        <label class="block text-gray-700 text-sm font-bold mb-2">NÚMERO DE RESPIRACIONES</label>
        <input v-model="analysisData.numeroRespiraciones" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div class="md:col-span-2">
        <label class="block text-gray-700 text-sm font-bold mb-2">TEMPERATURA</label>
        <input v-model="analysisData.temperatura" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
    </div>

    <!-- Physical Examination Sections -->
    <div class="grid md:grid-cols-2 gap-8 mb-8">
      <div>
        <h3 class="text-lg font-semibold text-gray-800 mb-4">CRANEO Y CARA</h3>
        <textarea v-model="analysisData.craneoCara" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
      </div>

      <div>
        <h3 class="text-lg font-semibold text-gray-800 mb-4">CUELLO</h3>
        <textarea v-model="analysisData.cuello" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
      </div>

      <div>
        <h3 class="text-lg font-semibold text-gray-800 mb-4">INSPECCION GENERAL</h3>
        <textarea v-model="analysisData.inspeccionGeneral" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
      </div>

      <div>
        <h3 class="text-lg font-semibold text-gray-800 mb-4">TORAX Y GLANDULAS MAMARIAS</h3>
        <textarea v-model="analysisData.toraxGlandulasMamarias" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
      </div>

      <div class="md:col-span-2">
        <h3 class="text-lg font-semibold text-gray-800 mb-4">EXTREMIDADES</h3>
        <textarea v-model="analysisData.extremidades" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 h-24 resize-none" readonly></textarea>
      </div>
    </div>

    <!-- Signature Section -->
    <div class="border-t border-gray-300 pt-6">
      <div class="grid md:grid-cols-3 gap-4">
        <div></div>
        <div class="text-center">
          <p class="text-sm text-gray-700 mb-2">LUGAR Y FECHA</p>
          <div class="border-b border-gray-400 w-full h-8"></div>
        </div>
        <div class="text-center">
          <p class="text-sm text-gray-700 mb-2">NOMBRE Y FIRMA DEL MEDICO SELLO</p>
          <div class="border-b border-gray-400 w-full h-8"></div>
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