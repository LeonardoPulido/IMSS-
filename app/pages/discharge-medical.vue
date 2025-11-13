<template>
  <div class="min-h-screen bg-gray-50">
    <ImssHeader />
    <div class="container mx-auto px-4 py-8">
      <div class="flex justify-between items-center mb-8">
        <h1 class="text-3xl font-bold text-red-900">Alta Médica</h1>
        <button @click="goBack" class="bg-red-800 text-white px-6 py-2 rounded-lg hover:bg-red-900 transition">
          ← Regresar
        </button>
      </div>

      <DischargeMedicalComponent />
    </div>
    <ImssFooter />
  </div>
</template>

<script setup>
import ImssHeader from '~/components/ImssHeader.vue'
import ImssFooter from '~/components/ImssFooter.vue'
import DischargeMedicalComponent from '~/components/Doctors/DischargeMedicalComponent.vue'

const goBack = () => {
  navigateTo('/patient')
}
</script>

<style scoped>
/* Additional styles if needed */
</style>