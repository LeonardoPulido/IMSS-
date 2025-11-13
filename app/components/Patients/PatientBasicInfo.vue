<template>
  <div class="bg-white rounded-lg shadow-md p-6 mb-8">
    <h2 class="text-2xl font-semibold text-red-900 mb-6">Información Básica del Paciente</h2>
    <div class="grid md:grid-cols-4 gap-4 mb-6">
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Fecha</label>
        <p class="text-gray-900">{{ medicalHistory.fecha }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Nombre</label>
        <p class="text-gray-900">{{ medicalHistory.nombre }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">No. Afiliación</label>
        <p class="text-gray-900">{{ medicalHistory.numeroAfiliacion }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Fecha de nacimiento</label>
        <p class="text-gray-900">{{ medicalHistory.fechaNacimiento }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Edad</label>
        <p class="text-gray-900">{{ medicalHistory.edad }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Género</label>
        <div class="flex space-x-4">
          <label class="flex items-center">
            <input type="radio" :checked="medicalHistory.genero === 'M'" disabled class="mr-2">
            M
          </label>
          <label class="flex items-center">
            <input type="radio" :checked="medicalHistory.genero === 'F'" disabled class="mr-2">
            F
          </label>
        </div>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Informante (parentesco)</label>
        <p class="text-gray-900">{{ medicalHistory.informanteParentesco }}</p>
      </div>
      <div>
        <label class="block text-gray-700 text-sm font-bold mb-2">Edad</label>
        <p class="text-gray-900">{{ medicalHistory.informanteEdad }} años</p>
      </div>
      <div class="md:col-span-2">
        <label class="block text-gray-700 text-sm font-bold mb-2">Escolaridad</label>
        <p class="text-gray-900">{{ medicalHistory.escolaridad }}</p>
      </div>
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