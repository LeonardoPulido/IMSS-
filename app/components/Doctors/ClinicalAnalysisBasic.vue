<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Información Básica del Paciente</h2>

    <div class="grid md:grid-cols-2 gap-6 mb-6">
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">NOMBRE</label>
        <input v-model="analysisData.nombre" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">EDAD</label>
        <input v-model="analysisData.edad" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">SEXO</label>
        <input v-model="analysisData.sexo" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">EDO. CIVIL</label>
        <input v-model="analysisData.estadoCivil" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">OCUPACIÓN</label>
        <input v-model="analysisData.ocupacion" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">ESCOLARIDAD</label>
        <input v-model="analysisData.escolaridad" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
      <div class="md:col-span-2">
        <label class="block text-gray-700 text-sm font-bold mb-2">RADICA</label>
        <input v-model="analysisData.radica" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      </div>
    </div>

    <!-- Address lines -->
    <div class="space-y-2 mb-6">
      <input v-model="analysisData.direccion1" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion2" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion3" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion4" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion5" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion6" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion7" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion8" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion9" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
      <input v-model="analysisData.direccion10" type="text" class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500" readonly>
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